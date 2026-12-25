'use client';
import { useState } from 'react';
import { createOrder, initializePayment, completePayment } from '@/services/razorpayService';
import { getPlanDetails, getCustomPlanDetails } from '@/config/subscriptionPlans';
import useNotification from '@/hooks/useNotification';
import NotificationContainer from '@/components/ui/NotificationContainer';
import { CreditCard, X, Clock, Calendar, AlertCircle, Sparkles } from 'lucide-react';

export default function SubscriptionModal({
  isOpen,
  onClose,
  onCreateSubscription,
  subscriptionPlans,
  isLoading,
  user
}) {
  const [selectedPlan, setSelectedPlan] = useState('1month');
  const [customMonths, setCustomMonths] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const { showSuccess, notifications, removeNotification } = useNotification();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsProcessing(true);

    try {
      const duration = selectedPlan === 'custom' ? `${customMonths}month` : selectedPlan;
      const planData = selectedPlan === 'custom'
        ? getCustomPlanDetails(customMonths)
        : getPlanDetails(selectedPlan);

      const userId = user?._id || user?.id || user?.userId;
      if (!userId || userId === 'anonymous') {
        throw new Error('User ID not found. Please log in again.');
      }

      const orderData = {
        amount: planData.price * 100,
        currency: 'INR',
        receipt: `${duration}_${Date.now()}`,
        notes: {
          userId,
          plan: duration,
          description: planData.name,
          userEmail: user?.email || '',
          userName: user?.fullName || user?.name || '',
          days: planData.days
        }
      };

      const order = await createOrder(orderData);

      const paymentResult = await initializePayment({
        key: order.key_id,
        mock: order.mock,
        amount: order.amount || orderData.amount,
        currency: order.currency || orderData.currency,
        order_id: order.id,
        name: 'AboutWebsite',
        description: `${planData.name} - ${planData.days} days`,
        customer_name: user?.fullName || user?.name || '',
        customer_email: user?.email || '',
        customer_phone: user?.phone || '',
      });

      const finalResult = await completePayment(paymentResult, orderData);
      if (onCreateSubscription) {
        await onCreateSubscription(duration, finalResult);
      }

      onClose();
      showSuccess(`Subscription successful! Your website is now published for ${planData.days} days.`);
    } catch (err) {
      console.error('❌ Subscription error:', err);
      if (err.message === 'Payment cancelled by user') {
        setError('Payment was cancelled. Please try again.');
      } else {
        setError(`Subscription failed: ${err.message}`);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedPlanData = selectedPlan === 'custom'
    ? getCustomPlanDetails(customMonths)
    : getPlanDetails(selectedPlan);

  if (!isOpen) return null;

  return (
    <>
      <NotificationContainer notifications={notifications} onRemove={removeNotification} />
      <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
        <div className="jc-modal w-full max-w-md p-6 sm:p-7 relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="jc-btn-soft w-9 h-9 p-0 absolute top-4 right-4"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3.5 mb-5 pr-10">
            <div
              className="jc-orb-gloss lp-shape-squircle w-14 h-13 flex-shrink-0 text-white"
              style={{ background: 'var(--jc-jelly-grad)' }}
            >
              <CreditCard className="w-6 h-6 relative z-10" />
            </div>
            <div>
              <h2 className="jc-display jc-ink text-2xl font-bold">Subscribe to Publish</h2>
              <p className="jc-muted text-xs font-medium">Go live on your subdomain &amp; custom domain</p>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-2xl bg-rose-500/20 border-2 border-rose-500/40 flex items-center gap-2 text-rose-950">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-700" />
              <p className="text-xs sm:text-sm font-semibold">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="jc-ink flex items-center gap-1.5 text-sm font-bold mb-2">
                <Clock className="w-4 h-4" />
                <span>Choose Duration</span>
              </label>
              <select
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                className="jc-input px-4 py-3 text-sm font-semibold"
              >
                <option value="1month">1 Month - ₹199</option>
                <option value="3month">3 Months - ₹499</option>
                <option value="6month">6 Months - ₹899</option>
                <option value="12month">1 Year - ₹1599 (Save ₹789)</option>
                <option value="24month">2 Years - ₹2999 (Save ₹1777)</option>
                <option value="custom">Custom Duration</option>
              </select>
            </div>

            {selectedPlan === 'custom' && (
              <div>
                <label className="jc-ink flex items-center gap-1.5 text-sm font-bold mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>Number of Months (1-60)</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={customMonths}
                  onChange={(e) => setCustomMonths(Math.min(60, Math.max(1, parseInt(e.target.value) || 1)))}
                  className="jc-input px-4 py-3 text-sm font-semibold"
                />
              </div>
            )}

            {selectedPlanData && (
              <div className="jc-subpill rounded-2xl p-4 space-y-2 text-sm">
                <div className="flex items-center gap-1.5 jc-display jc-ink font-bold mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>Plan Summary</span>
                </div>
                <div className="flex justify-between jc-muted font-medium">
                  <span>Plan</span>
                  <span className="jc-ink font-bold">{selectedPlanData.name}</span>
                </div>
                <div className="flex justify-between jc-muted font-medium">
                  <span>Price</span>
                  <span className="jc-display jc-ink font-bold text-lg">₹{selectedPlanData.price}</span>
                </div>
                {selectedPlanData.savings > 0 && (
                  <div className="flex justify-between text-emerald-800 font-bold">
                    <span>You Save</span>
                    <span>₹{selectedPlanData.savings}</span>
                  </div>
                )}
                <div className="flex justify-between jc-muted font-medium">
                  <span>Duration</span>
                  <span className="jc-ink font-bold">{selectedPlanData.days} days</span>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                disabled={isProcessing}
                className="jc-btn-soft flex-1 py-3 text-sm disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading || isProcessing}
                className="jc-btn-primary flex-1 py-3 text-sm gap-2 disabled:opacity-60"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4" />
                  <span>{isProcessing ? 'Processing...' : isLoading ? 'Creating...' : 'Subscribe Now'}</span>
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
