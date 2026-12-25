'use client';

import { useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  X,
} from 'lucide-react';

const Notification = ({
  type = 'info',
  message,
  onClose,
  autoHide = true,
  duration = 5000,
  position = 'top-center',
}) => {
  useEffect(() => {
    if (autoHide && message) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [message, autoHide, duration, onClose]);

  if (!message) return null;

  const notificationStyles = {
    success: {
      shell: 'border-emerald-300/80 text-emerald-950 bg-emerald-50/90',
      bubble: 'lp-bubble-emerald lp-shape-blob',
      iconComponent: CheckCircle2,
      closeButton: 'text-emerald-700/70 hover:text-emerald-900 hover:bg-emerald-200/60',
    },
    error: {
      shell: 'border-rose-300/80 text-rose-950 bg-rose-50/90',
      bubble: 'lp-bubble-coral lp-shape-squircle',
      iconComponent: XCircle,
      closeButton: 'text-rose-700/70 hover:text-rose-900 hover:bg-rose-200/60',
    },
    warning: {
      shell: 'border-amber-300/80 text-amber-950 bg-amber-50/90',
      bubble: 'lp-bubble-amber lp-shape-drop',
      iconComponent: AlertTriangle,
      closeButton: 'text-amber-700/70 hover:text-amber-900 hover:bg-amber-200/60',
    },
    info: {
      shell: 'border-sky-300/80 text-sky-950 bg-sky-50/90',
      bubble: 'lp-bubble-sky lp-shape-bean',
      iconComponent: Info,
      closeButton: 'text-sky-700/70 hover:text-sky-900 hover:bg-sky-200/60',
    },
  };

  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
    'bottom-right': 'bottom-4 right-4',
  };

  const styles = notificationStyles[type] || notificationStyles.info;
  const IconComponent = styles.iconComponent;

  return (
    <div className={`fixed ${positionClasses[position]} z-[9999] max-w-md w-[calc(100%-2rem)] sm:w-auto`}>
      <div
        className={`${styles.shell} jc-toast-pop rounded-full border-2 backdrop-blur-xl px-3.5 py-2.5 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.3)] flex items-center gap-3`}
      >
        <div className={`lp-bubble ${styles.bubble} w-9 h-9 flex-shrink-0`}>
          <IconComponent className="w-4 h-4" />
        </div>
        <p className="text-xs sm:text-sm font-semibold leading-snug flex-1">{message}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${styles.closeButton}`}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Notification;
