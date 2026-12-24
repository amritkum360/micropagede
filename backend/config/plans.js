const SUBSCRIPTION_PLANS = {
  '1month': {
    name: '1 Month Plan',
    price: 199,
    days: 30,
    savings: 0,
    features: ['Website Publishing', 'Custom Domain', 'Basic Analytics', 'Email Support'],
    popular: false,
  },
  '3month': {
    name: '3 Months Plan',
    price: 499,
    days: 90,
    savings: 98,
    features: ['Website Publishing', 'Custom Domain', 'Basic Analytics', 'Email Support', 'Priority Queue'],
    popular: false,
  },
  '6month': {
    name: '6 Months Plan',
    price: 899,
    days: 180,
    savings: 295,
    features: ['Website Publishing', 'Custom Domain', 'Basic Analytics', 'Email Support', 'Priority Queue', 'Advanced Templates'],
    popular: false,
  },
  '12month': {
    name: '1 Year Plan',
    price: 1599,
    days: 365,
    savings: 789,
    features: ['Website Publishing', 'Custom Domain', 'Advanced Analytics', 'Priority Support', 'SEO Tools', 'Multiple Pages', 'Custom Branding'],
    popular: true,
  },
  '24month': {
    name: '2 Years Plan',
    price: 2999,
    days: 730,
    savings: 1777,
    features: ['Website Publishing', 'Custom Domain', 'Advanced Analytics', 'Priority Support', 'SEO Tools', 'Multiple Pages', 'Custom Branding', 'API Access', 'White Label Option'],
    popular: false,
  },
};

const resolvePlan = (duration = '1month') => {
  if (SUBSCRIPTION_PLANS[duration]) {
    return { key: duration, ...SUBSCRIPTION_PLANS[duration] };
  }
  const match = /^(\d+)month$/.exec(String(duration));
  const months = match ? Math.min(60, Math.max(1, parseInt(match[1], 10))) : 1;
  return {
    key: `${months}month`,
    name: `${months} Months Custom Plan`,
    price: months * 199,
    days: months * 30,
    savings: 0,
    features: ['Website Publishing', 'Custom Domain', 'Basic Analytics', 'Email Support'],
    popular: false,
  };
};

module.exports = { SUBSCRIPTION_PLANS, resolvePlan };
