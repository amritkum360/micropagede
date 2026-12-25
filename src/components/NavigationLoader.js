'use client';

import { useNavigation } from '@/contexts/NavigationContext';
import { useEffect, useState } from 'react';

export default function NavigationLoader() {
  const { isNavigating, navigationTarget } = useNavigation();
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    if (isNavigating) {
      setShowLoader(true);
      setIsPageLoaded(false);

      const timer = setTimeout(() => {
        setIsPageLoaded(true);
        setTimeout(() => {
          setShowLoader(false);
        }, 500);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isNavigating]);

  useEffect(() => {
    const handlePageLoad = () => {
      if (isNavigating) {
        setIsPageLoaded(true);
        setTimeout(() => {
          setShowLoader(false);
        }, 500);
      }
    };

    if (document.readyState === 'complete') {
      handlePageLoad();
    } else {
      window.addEventListener('load', handlePageLoad);
      return () => window.removeEventListener('load', handlePageLoad);
    }
  }, [isNavigating]);

  if (!showLoader) return null;

  const getTargetName = (target) => {
    switch (target) {
      case '/dashboard':
        return 'Dashboard';
      case '/auth':
        return 'Login Page';
      case '/builder':
        return 'Website Builder';
      case '/profile':
        return 'Profile';
      default:
        if (target?.startsWith('/builder/')) {
          return 'Website Editor';
        }
        if (target?.startsWith('/published/')) {
          return 'Published Website';
        }
        return 'Page';
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/25 backdrop-blur-md flex items-center justify-center z-[9999] p-4">
      <div className="jc-nav-pill rounded-full px-6 py-3.5 flex items-center gap-3.5 shadow-2xl">
        <div className="lp-bubble lp-bubble-orange lp-shape-squircle w-10 h-10 flex-shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
        </div>
        <div>
          <p className="jc-display text-slate-900 font-bold text-sm sm:text-base leading-tight">
            Opening {getTargetName(navigationTarget)}
          </p>
          <p className="text-slate-600 text-xs">
            {isPageLoaded ? 'Almost there...' : 'Please wait...'}
          </p>
        </div>
      </div>
    </div>
  );
}
