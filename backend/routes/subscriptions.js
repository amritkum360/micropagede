const express = require('express');
const Subscription = require('../models/Subscription');
const { authMiddleware } = require('../middleware/auth');
const { SUBSCRIPTION_PLANS, resolvePlan } = require('../config/plans');

const router = express.Router();

// GET /api/subscriptions/plans
router.get('/plans', (_req, res) => {
  return res.json({ plans: SUBSCRIPTION_PLANS });
});

// GET /api/subscriptions
router.get('/', authMiddleware, async (req, res) => {
  try {
    const subscription = await Subscription.findOne({ userId: req.userId });
    if (subscription && subscription.status === 'active' && new Date(subscription.expiresAt) <= new Date()) {
      subscription.status = 'expired';
      await subscription.save();
    }
    return res.json({ subscription: subscription || null });
  } catch (err) {
    console.error('Get subscription error:', err);
    return res.status(500).json({ message: 'Failed to get subscription' });
  }
});

// POST /api/subscriptions
router.post('/', authMiddleware, async (req, res) => {
  try {
    const plan = resolvePlan(req.body.duration);
    const existing = await Subscription.findOne({ userId: req.userId });

    const baseDate =
      existing && existing.status === 'active' && new Date(existing.expiresAt) > new Date()
        ? new Date(existing.expiresAt)
        : new Date();

    const expiresAt = new Date(baseDate.getTime() + plan.days * 24 * 60 * 60 * 1000);

    const subscription = await Subscription.findOneAndUpdate(
      { userId: req.userId },
      {
        userId: req.userId,
        plan: plan.key,
        price: plan.price,
        days: plan.days,
        status: 'active',
        startedAt: existing?.startedAt || new Date(),
        expiresAt,
      },
      { upsert: true, new: true }
    );

    return res.json({ message: 'Subscription activated', subscription });
  } catch (err) {
    console.error('Create subscription error:', err);
    return res.status(500).json({ message: 'Failed to create subscription' });
  }
});

// DELETE /api/subscriptions
router.delete('/', authMiddleware, async (req, res) => {
  try {
    const subscription = await Subscription.findOneAndUpdate(
      { userId: req.userId },
      { status: 'cancelled' },
      { new: true }
    );
    return res.json({ message: 'Subscription cancelled', subscription });
  } catch (err) {
    console.error('Cancel subscription error:', err);
    return res.status(500).json({ message: 'Failed to cancel subscription' });
  }
});

module.exports = router;
