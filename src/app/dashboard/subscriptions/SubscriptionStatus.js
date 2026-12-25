'use client';

import { CreditCard, RefreshCw, ShieldCheck, AlertTriangle } from 'lucide-react';

export default function SubscriptionStatus({
  subscription,
  showExpiryWarning,
  daysUntilExpiry,
  onRenew,
  handleShowSubscriptionModal,
}) {
  if (!subscription) {
    return (
      <div className="jc-subpill rounded-[26px] p-4 sm:min-w-[290px]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="jc-orb-gloss lp-shape-blob w-9 h-8 flex-shrink-0 text-white"
              style={{ background: 'radial-gradient(circle at 30% 25%, #FFFDF2, #FFD644 55%, #B45309)' }}
            >
              <AlertTriangle className="w-4 h-4 relative z-10" />
            </span>
            <span className="jc-display jc-ink text-sm font-bold">No Publishing Plan</span>
          </div>
          <button
            type="button"
            onClick={handleShowSubscriptionModal}
            className="jc-btn-primary px-4 py-2 text-xs gap-1.5 w-full sm:w-auto"
          >
            <CreditCard className="w-3.5 h-3.5 relative z-10" />
            <span className="relative z-10">Subscribe</span>
          </button>
        </div>
        <p className="jc-muted text-xs font-medium mt-2">Starting from ₹199/month to publish live</p>
      </div>
    );
  }

  return (
    <div className="jc-subpill rounded-[26px] p-4 sm:min-w-[290px]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className={`jc-orb-gloss ${
              showExpiryWarning ? 'lp-shape-squircle' : 'lp-shape-blob'
            } w-9 h-8 flex-shrink-0 text-white`}
            style={{
              background: showExpiryWarning
                ? 'radial-gradient(circle at 30% 25%, #FFE7D8, #FF7D4E 55%, #D92D20)'
                : 'radial-gradient(circle at 30% 25%, #EDFFF8, #34D399 55%, #047857)',
            }}
          >
            {showExpiryWarning ? (
              <AlertTriangle className="w-4 h-4 relative z-10" />
            ) : (
              <ShieldCheck className="w-4 h-4 relative z-10" />
            )}
          </span>
          <span className="jc-display jc-ink text-sm font-bold">
            {showExpiryWarning ? 'Expiring Soon' : 'Plan Active'}
          </span>
        </div>
        <button
          type="button"
          onClick={onRenew}
          className={`${showExpiryWarning ? 'jc-btn-primary' : 'jc-btn-soft'} px-4 py-2 text-xs gap-1.5 w-full sm:w-auto`}
        >
          <RefreshCw className="w-3.5 h-3.5 relative z-10" />
          <span className="relative z-10">Renew</span>
        </button>
      </div>
      <p className={`text-xs mt-2 font-bold ${showExpiryWarning ? 'text-amber-800' : 'text-emerald-800'}`}>
        Expires: {new Date(subscription.expiresAt).toLocaleDateString()}
        {showExpiryWarning && (
          <span className="ml-1.5">({daysUntilExpiry} day{daysUntilExpiry > 1 ? 's' : ''} left)</span>
        )}
      </p>
    </div>
  );
}
