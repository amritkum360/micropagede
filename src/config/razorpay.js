/**
 * Razorpay Configuration
 * Uses environment variables; supports local mock mode via NEXT_PUBLIC_MOCK_PAYMENTS=true
 */

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');

export const RAZORPAY_CONFIG = {
  // Mock mode for local testing without live/test Razorpay checkout
  MOCK_MODE: process.env.NEXT_PUBLIC_MOCK_PAYMENTS === 'true',

  // Test Mode Configuration
  TEST_MODE: true,

  // Public Key ID (set in .env.local; secret must stay ONLY on backend)
  TEST_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '',
  PROD_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '',

  // Backend URL derived from NEXT_PUBLIC_API_URL
  BACKEND_URL: `${API_BASE_URL}/razorpay`,

  // Payment Plans
  PLANS: {
    BASIC: {
      name: 'Basic Publishing Plan',
      amount: 99900, // ₹999 in paise
      currency: 'INR',
      duration: '1 Year',
      features: [
        'Website Publishing',
        'Custom Domain',
        'Basic Analytics',
        'Email Support'
      ]
    },
    PREMIUM: {
      name: 'Premium Publishing Plan',
      amount: 199900, // ₹1,999 in paise
      currency: 'INR',
      duration: '1 Year',
      features: [
        'Website Publishing',
        'Custom Domain',
        'Advanced Analytics',
        'Priority Support',
        'SEO Tools',
        'Multiple Pages'
      ]
    }
  },

  // Payment Options
  PAYMENT_OPTIONS: {
    currency: 'INR',
    prefill: {
      method: 'card'
    },
    theme: {
      color: '#3B82F6'
    }
  }
};

export const getRazorpayKey = () => {
  if (RAZORPAY_CONFIG.TEST_MODE) {
    return RAZORPAY_CONFIG.TEST_KEY_ID;
  }
  return RAZORPAY_CONFIG.PROD_KEY_ID;
};

export const getBackendUrl = () => {
  return RAZORPAY_CONFIG.BACKEND_URL;
};

export const getPlanDetails = (planType) => {
  return RAZORPAY_CONFIG.PLANS[planType.toUpperCase()] || RAZORPAY_CONFIG.PLANS.BASIC;
};
