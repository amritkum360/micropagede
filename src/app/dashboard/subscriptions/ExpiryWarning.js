'use client';

import { AlertTriangle, RefreshCw, X } from 'lucide-react';

export default function ExpiryWarning({ daysUntilExpiry, onDismiss, onRenew }) {
  return (
    <div className="mb-6 jc-soft-pill-card p-4 sm:p-5 border-2 border-amber-400/70">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-start lg:items-center gap-3.5">
          <div
            className="jc-orb-gloss lp-shape-squircle w-12 h-12 flex-shrink-0 text-white"
            style={{ background: 'radial-gradient(circle at 30% 25%, #FFFDF2, #FFD644 55%, #B45309)' }}
          >
            <AlertTriangle className="w-5 h-5 relative z-10" />
          </div>
          <div>
            <h3 className="jc-display jc-ink text-base font-bold">Subscription Expiring Soon</h3>
            <p className="jc-muted text-xs sm:text-sm font-medium mt-0.5">
              Expires in <strong className="jc-ink">{daysUntilExpiry} day{daysUntilExpiry > 1 ? 's' : ''}</strong>. Renew now to stay live!
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-shrink-0">
          <button type="button" onClick={onDismiss} className="jc-btn-soft px-4 py-2 text-xs sm:text-sm gap-1.5">
            <X className="w-3.5 h-3.5" />
            <span>Dismiss</span>
          </button>
          <button type="button" onClick={onRenew} className="jc-btn-primary px-5 py-2 text-xs sm:text-sm gap-1.5">
            <RefreshCw className="w-3.5 h-3.5 relative z-10" />
            <span className="relative z-10">Renew Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}
