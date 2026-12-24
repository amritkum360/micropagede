const express = require('express');
const crypto = require('crypto');
const mongoose = require('mongoose');
const Razorpay = require('razorpay');
const Payment = require('../models/Payment');
const Subscription = require('../models/Subscription');
const { optionalAuth } = require('../middleware/auth');
const { resolvePlan } = require('../config/plans');

const router = express.Router();

const isMockMode = () => process.env.MOCK_PAYMENTS === 'true';

const getRazorpayConfig = () => ({
  keyId: (process.env.RAZORPAY_KEY_ID || '').trim(),
  keySecret: (process.env.RAZORPAY_KEY_SECRET || '').trim(),
});

const getRazorpayClient = () => {
  const { keyId, keySecret } = getRazorpayConfig();
  if (!keyId || !keySecret) {
    throw new Error('RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET is not configured in backend/.env');
  }
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
};

const verifySignature = (orderId, paymentId, signature, keySecret) => {
  if (!orderId || !paymentId || !signature || !keySecret) return false;
  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(String(signature), 'utf8');
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
};

const activateSubscription = async (userId, payment) => {
  if (!userId) return null;
  const plan = resolvePlan(payment.notes?.plan || '1month');
  const days = Number(payment.notes?.days) || plan.days;
  const existing = await Subscription.findOne({ userId });
  const baseDate =
    existing && existing.status === 'active' && new Date(existing.expiresAt) > new Date()
      ? new Date(existing.expiresAt)
      : new Date();
  const expiresAt = new Date(baseDate.getTime() + days * 24 * 60 * 60 * 1000);

  return Subscription.findOneAndUpdate(
    { userId },
    {
      userId,
      plan: plan.key,
      price: Math.round(payment.amount / 100) || plan.price,
      days,
      status: 'active',
      startedAt: existing?.startedAt || new Date(),
      expiresAt,
    },
    { upsert: true, new: true }
  );
};

// POST /api/razorpay/order
router.post('/order', optionalAuth, async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt = '', notes = {} } = req.body;

    // Derive authoritative amount from plan when notes.plan is provided
    let finalAmount = Number(amount);
    let finalNotes = { ...notes };
    if (notes && notes.plan) {
      const plan = resolvePlan(notes.plan);
      finalAmount = plan.price * 100; // paise
      finalNotes = {
        ...notes,
        plan: plan.key,
        days: String(plan.days),
        description: notes.description || plan.name,
      };
    }

    if (!finalAmount || finalAmount <= 0 || !Number.isFinite(finalAmount)) {
      return res.status(400).json({ error: 'Valid amount is required' });
    }

    finalAmount = Math.round(finalAmount);
    const safeReceipt = String(receipt || `rcpt_${Date.now()}`).slice(0, 40);
    const candidateUserId =
      req.userId ||
      (finalNotes.userId && mongoose.isValidObjectId(finalNotes.userId)
        ? finalNotes.userId
        : null);

    // Local mock mode (when MOCK_PAYMENTS=true)
    if (isMockMode()) {
      const orderId = `order_mock_${crypto.randomBytes(6).toString('hex')}`;
      await Payment.create({
        userId: candidateUserId,
        orderId,
        razorpayOrderId: orderId,
        amount: finalAmount,
        currency,
        receipt: safeReceipt,
        description: finalNotes.description || 'Website Publishing Subscription',
        status: 'pending',
        notes: finalNotes,
      });

      console.log(`[LOCAL MOCK RAZORPAY] Created order ${orderId} for ₹${(finalAmount / 100).toFixed(2)}`);
      return res.json({
        success: true,
        mock: true,
        order: {
          id: orderId,
          amount: finalAmount,
          currency,
          receipt: safeReceipt,
          status: 'created',
          notes: finalNotes,
        },
      });
    }

    // Real Razorpay order (Test or Live based on key prefix)
    const { keyId } = getRazorpayConfig();
    const razorpay = getRazorpayClient();

    // Razorpay notes values must be strings
    const stringNotes = Object.fromEntries(
      Object.entries(finalNotes).map(([k, v]) => [k, String(v ?? '')])
    );

    const order = await razorpay.orders.create({
      amount: finalAmount,
      currency,
      receipt: safeReceipt,
      notes: stringNotes,
    });

    await Payment.create({
      userId: candidateUserId,
      orderId: order.id,
      razorpayOrderId: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt || safeReceipt,
      description: finalNotes.description || 'Website Publishing Subscription',
      status: 'pending',
      notes: finalNotes,
    });

    console.log(`[RAZORPAY] Created order ${order.id} for ₹${(order.amount / 100).toFixed(2)}`);

    return res.json({
      success: true,
      mock: false,
      keyId,
      order,
    });
  } catch (err) {
    const msg =
      err?.error?.description ||
      err?.message ||
      'Failed to create payment order';
    console.error('Order creation error:', err?.error || err);
    return res.status(err?.statusCode || 500).json({ error: msg });
  }
});

// POST /api/razorpay/validate
router.post('/validate', optionalAuth, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    if (!razorpay_order_id) {
      return res.status(400).json({ error: 'Order ID is required' });
    }

    const payment = await Payment.findOne({ orderId: razorpay_order_id });
    if (!payment) {
      return res.status(404).json({ error: 'Payment order not found' });
    }

    // Idempotency: if already completed, return success without extending twice
    if (payment.status === 'completed') {
      const targetUserId = payment.userId || req.userId;
      const existingSub = targetUserId
        ? await Subscription.findOne({ userId: targetUserId })
        : null;
      return res.json({
        success: true,
        alreadyProcessed: true,
        orderId: payment.orderId,
        paymentId: payment.paymentId,
        subscription: existingSub,
      });
    }

    if (isMockMode()) {
      const paymentId = razorpay_payment_id || `pay_mock_${crypto.randomBytes(6).toString('hex')}`;
      payment.paymentId = paymentId;
      payment.razorpayPaymentId = paymentId;
      payment.status = 'completed';
      payment.completedAt = new Date();
      await payment.save();

      const subscription = await activateSubscription(payment.userId || req.userId, payment);
      console.log(`[LOCAL MOCK RAZORPAY] Activated subscription for order ${payment.orderId}`);

      return res.json({
        success: true,
        mock: true,
        orderId: payment.orderId,
        paymentId,
        subscription,
      });
    }

    // Real Razorpay HMAC-SHA256 signature verification
    if (!razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: 'Missing payment ID or signature' });
    }

    const { keySecret } = getRazorpayConfig();
    if (!keySecret) {
      return res.status(500).json({ error: 'RAZORPAY_KEY_SECRET not configured on backend' });
    }

    const isValid = verifySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      keySecret
    );

    if (!isValid) {
      payment.status = 'failed';
      payment.paymentId = razorpay_payment_id;
      payment.razorpayPaymentId = razorpay_payment_id;
      await payment.save();
      console.warn(`[RAZORPAY] Invalid signature for order ${razorpay_order_id}`);
      return res.status(400).json({ error: 'Invalid payment signature' });
    }

    payment.paymentId = razorpay_payment_id;
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.status = 'completed';
    payment.completedAt = new Date();
    await payment.save();

    const targetUserId = payment.userId || req.userId;
    const subscription = await activateSubscription(targetUserId, payment);
    console.log(
      `[RAZORPAY] Verified payment ${razorpay_payment_id} for order ${razorpay_order_id}`
    );

    return res.json({
      success: true,
      mock: false,
      orderId: payment.orderId,
      paymentId: razorpay_payment_id,
      subscription,
    });
  } catch (err) {
    console.error('Payment validation error:', err);
    return res.status(500).json({ error: 'Failed to validate payment' });
  }
});

// GET /api/razorpay/payment/:orderId
router.get('/payment/:orderId', optionalAuth, async (req, res) => {
  try {
    const payment = await Payment.findOne({ orderId: req.params.orderId });
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    if (req.userId && payment.userId && payment.userId.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    return res.json({ payment });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch payment' });
  }
});

// GET /api/razorpay/payments?userId=...
router.get('/payments', optionalAuth, async (req, res) => {
  try {
    const queryUserId =
      req.userId ||
      (req.query.userId && mongoose.isValidObjectId(req.query.userId)
        ? req.query.userId
        : null);
    if (!queryUserId) {
      return res.json({ payments: [] });
    }
    const payments = await Payment.find({ userId: queryUserId }).sort({ createdAt: -1 });
    return res.json({
      payments: payments.map((p) => {
        const obj = p.toObject();
        return { ...obj, id: obj._id.toString() };
      }),
    });
  } catch (err) {
    console.error('Fetch payments error:', err);
    return res.status(500).json({ message: 'Failed to fetch payments' });
  }
});

module.exports = router;
