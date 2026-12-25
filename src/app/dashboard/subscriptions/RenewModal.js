'use client';
import { useState } from 'react';
import { createOrder, initializePayment, completePayment } from '@/services/razorpayService';
import { getPlanDetails, getCustomPlanDetails } from '@/config/subscriptionPlans';
import useNotification from '@/hooks/useNotification';
import NotificationContainer from '@/components/ui/NotificationContainer';
import { RefreshCw, X, Clock, Calendar, AlertCircle, Sparkles, ShieldCheck } from 'lucide-react';

export default function RenewModal({
  isOpen,
  onClose,
  onRenewSubscription,
  subscription,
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

      const orderData = {
        amount: planData.price * 100,
        currency: 'INR',
        receipt: `renew_${duration}_${Date.now()}`,
        notes: {
          userId: user?._id || user?.id || subscription?.userId || 'anonymous',
          plan: duration,
          description: `Renewal: ${planData.name}`,
          userEmail: user?.email || subscription?.userEmail || '',
          userName: user?.fullName || user?.name || subscription?.userName || '',
          days: planData.days,
          type: 'renewal'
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
        description: `Renewal: ${planData.name} - ${planData.days} days`,
        customer_name: user?.fullName || user?.name || subscription?.userName || '',
        customer_email: user?.email || subscription?.userEmail || '',
        customer_phone: user?.phone || subscription?.userPhone || '',
      });

      const finalResult = await completePayment(paymentResult, orderData);
      if (onRenewSubscription) {
        onRenewSubscription(duration, finalResult);
      }

      onClose();
      showSuccess(`Subscription renewed! Added ${planData.days} days.`);
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (err) {
      console.error('❌ Subscription renewal error:', err);
      if (err.message === 'Payment cancelled by user') {
        setError('Payment was cancelled. Please try again.');
      } else {
        setError(`Subscription renewal failed: ${err.message}`);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedPlanData = selectedPlan === 'custom'
    ? getCustomPlanDetails(customMonths)
    : (subscriptionPlans?.[selectedPlan] || getPlanDetails(selectedPlan));

  if (!isOpen || !subscription || !subscriptionPlans) return null;

  return (
    <>
      <NotificationContainer notifications={notifications} onRemove={removeNotification} />
      <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
        <div className="jc-modal w-full max-w-md p-6 sm:p-7 relative max-h-[92vh] overflow-y-auto">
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
              className="jc-orb-gloss lp-shape-blob w-14 h-13 flex-shrink-0 text-white"
              style={{ background: 'radial-gradient(circle at 30% 25%, #EDFFF8, #34D399 55%, #047857)' }}
            >
              <RefreshCw className="w-6 h-6 relative z-10" />
            </div>
            <div>
              <h2 className="jc-display jc-ink text-2xl font-bold">Extend Publishing Plan</h2>
              <p className="jc-muted text-xs font-medium">Keep your site live without interruption</p>
            </div>
          </div>

          <div className="jc-subpill rounded-2xl p-4 mb-5 space-y-1.5 text-sm">
            <div className="flex items-center gap-1.5 jc-display jc-ink font-bold mb-1">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Current Subscription</span>
            </div>
            <div className="flex justify-between jc-muted font-medium">
              <span>Status</span>
              <span className="text-emerald-800 font-bold">Active</span>
            </div>
            <div className="flex justify-between jc-muted font-medium">
              <span>Expires</span>
              <span className="jc-ink font-bold">{new Date(subscription.expiresAt).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between jc-muted font-medium">
              <span>Plan</span>
              <span className="jc-ink font-bold">{subscription.plan}</span>
            </div>
            <div className="flex justify-between jc-muted font-medium">
              <span>Price</span>
              <span className="jc-ink font-bold">₹{subscription.price}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="jc-ink flex items-center gap-1.5 text-sm font-bold mb-2">
                <Clock className="w-4 h-4" />
                <span>Additional Time</span>
              </label>
              <select
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                className="jc-input px-4 py-3 text-sm font-semibold"
              >
                <option value="1month">1 Month</option>
                <option value="3month">3 Months</option>
                <option value="6month">6 Months</option>
                <option value="12month">1 Year</option>
                <option value="24month">2 Years</option>
                <option value="custom">Custom</option>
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
                  <span>Extension Summary</span>
                </div>
                <div className="flex justify-between jc-muted font-medium">
                  <span>Extension</span>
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
                  <span>Additional Days</span>
                  <span className="jc-ink font-bold">{selectedPlanData.days} days</span>
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-2xl bg-rose-500/20 border-2 border-rose-500/40 flex items-center gap-2 text-rose-950">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-700" />
                <p className="text-xs sm:text-sm font-semibold">{error}</p>
              </div>
            )}

            <div className="flex gap-3 pt-1">
              <button type="button" onClick={onClose} className="jc-btn-soft flex-1 py-3 text-sm">
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading || isProcessing}
                className="jc-btn-primary flex-1 py-3 text-sm gap-2 disabled:opacity-60"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <RefreshCw className="w-4 h-4" />
                  <span>{isProcessing ? 'Processing...' : isLoading ? 'Loading...' : 'Extend Now'}</span>
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
