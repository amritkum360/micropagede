/**
 * Razorpay Payment Service
 * Handles Razorpay Test/Live Checkout (or local mock mode when NEXT_PUBLIC_MOCK_PAYMENTS=true)
 */

import { RAZORPAY_CONFIG, getRazorpayKey, getBackendUrl, getPlanDetails } from '@/config/razorpay';

const RAZORPAY_BACKEND_URL = getBackendUrl();
const RAZORPAY_KEY_ID = getRazorpayKey();

const getAuthHeaders = () => {
  const headers = { 'Content-Type': 'application/json' };
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const loadRazorpayScript = () => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      return reject(new Error('Razorpay checkout can only run in the browser'));
    }
    if (window.Razorpay) {
      return resolve(true);
    }

    const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(true), { once: true });
      existing.addEventListener('error', () => reject(new Error('Failed to load Razorpay script')), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error('Failed to load Razorpay script'));
    document.body.appendChild(script);
  });
};

/**
 * Create a new payment order
 * @param {Object} orderData - Order details
 * @returns {Promise<Object>} Razorpay order response (with optional key_id)
 */
export const createOrder = async (orderData) => {
  try {
    const response = await fetch(`${RAZORPAY_BACKEND_URL}/order`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(orderData),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || result.message || `Order creation failed: ${response.status}`);
    }

    // Attach key_id returned by backend so Checkout always matches backend key
    return {
      ...result.order,
      key_id: result.keyId || RAZORPAY_KEY_ID,
      mock: Boolean(result.mock),
    };
  } catch (error) {
    console.error('Order creation error:', error);
    throw error;
  }
};

/**
 * Validate payment signature on backend
 * @param {Object} paymentData - Payment response data
 * @returns {Promise<Object>} Validation result
 */
export const validatePayment = async (paymentData) => {
  try {
    const response = await fetch(`${RAZORPAY_BACKEND_URL}/validate`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(paymentData),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || result.message || `Payment validation failed: ${response.status}`);
    }

    return result;
  } catch (error) {
    console.error('Payment validation error:', error);
    throw error;
  }
};

/**
 * Initialize Razorpay Checkout popup
 * @param {Object} options - Payment options
 * @returns {Promise<Object>} Payment result
 */
export const initializePayment = async (options) => {
  // Local mock mode (only when NEXT_PUBLIC_MOCK_PAYMENTS=true)
  if (RAZORPAY_CONFIG.MOCK_MODE || options.mock) {
    const approved = window.confirm(
      `[LOCAL MOCK PAYMENT]\n\n${options.description || 'Website Subscription'}\nAmount: ₹${((options.amount || 0) / 100).toFixed(2)}\n\nClick OK to simulate a successful payment, or Cancel to abort.`
    );
    if (!approved) {
      throw new Error('Payment cancelled by user');
    }
    return {
      razorpay_order_id: options.order_id,
      razorpay_payment_id: `pay_mock_${Date.now()}`,
      razorpay_signature: 'mock_signature',
    };
  }

  const key = options.key || RAZORPAY_KEY_ID;
  if (!key) {
    throw new Error('Razorpay key ID is missing. Set NEXT_PUBLIC_RAZORPAY_KEY_ID in .env.local');
  }

  await loadRazorpayScript();

  return new Promise((resolve, reject) => {
    let settled = false;

    const rzp = new window.Razorpay({
      key,
      amount: options.amount,
      currency: options.currency || 'INR',
      name: options.name || 'AboutWebsite',
      description: options.description || 'Website Subscription',
      order_id: options.order_id,
      prefill: {
        name: options.customer_name || '',
        email: options.customer_email || '',
        contact: options.customer_phone || '',
      },
      theme: {
        color: '#3B82F6',
      },
      handler: function (response) {
        if (settled) return;
        settled = true;
        resolve(response);
      },
      modal: {
        ondismiss: function () {
          if (settled) return;
          settled = true;
          reject(new Error('Payment cancelled by user'));
        },
      },
    });

    rzp.on('payment.failed', function (response) {
      if (settled) return;
      settled = true;
      const description =
        response?.error?.description ||
        response?.error?.reason ||
        'Payment failed. Please try again.';
      reject(new Error(description));
    });

    rzp.open();
  });
};

/**
 * Complete payment process (verify signature on backend)
 */
export const completePayment = async (paymentData, orderData) => {
  try {
    const validationResult = await validatePayment(paymentData);

    if (validationResult.success) {
      return {
        success: true,
        orderId: validationResult.orderId,
        paymentId: validationResult.paymentId,
        subscription: validationResult.subscription || null,
        amount: orderData.amount,
        currency: orderData.currency,
        timestamp: new Date().toISOString(),
      };
    }

    throw new Error('Payment validation failed');
  } catch (error) {
    console.error('Payment completion error:', error);
    throw error;
  }
};

/**
 * Create subscription order payload for specific plan
 */
export const createSubscriptionOrder = async (planType, userData) => {
  const plan = getPlanDetails(planType);

  return {
    amount: plan.amount,
    currency: plan.currency,
    receipt: `${planType.toLowerCase()}_${Date.now()}`,
    notes: {
      userId: userData?._id || userData?.id || 'anonymous',
      plan: planType.toLowerCase(),
      description: plan.name,
      userEmail: userData?.email || '',
      userName: userData?.fullName || userData?.name || '',
    },
  };
};

/**
 * Get payment status for an order
 */
export const getPaymentStatus = async (orderId) => {
  const response = await fetch(`${RAZORPAY_BACKEND_URL}/payment/${orderId}`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    throw new Error(`Failed to get payment status: ${response.status}`);
  }
  const result = await response.json();
  return result.payment;
};

/**
 * Get all payments for a user
 */
export const getUserPayments = async (userId) => {
  const response = await fetch(`${RAZORPAY_BACKEND_URL}/payments?userId=${userId}`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    throw new Error(`Failed to get user payments: ${response.status}`);
  }
  const result = await response.json();
  return result.payments;
};
