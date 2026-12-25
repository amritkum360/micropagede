'use client';

import React from 'react';
import useJellyTheme from '@/hooks/useJellyTheme';
import JellyShell from '@/components/ui/JellyShell';

const LoadingIndicator = ({ text = 'Loading...' }) => {
  const { theme } = useJellyTheme();

  return (
    <JellyShell theme={theme} className="flex items-center justify-center p-4">
      <div className="jc-soft-pill-card px-8 py-6 flex items-center gap-4">
        <div
          className="jc-orb-gloss w-14 h-12 flex-shrink-0 animate-bounce"
          style={{ background: theme.jellyGrad, borderRadius: theme.radius }}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
        </div>
        <div>
          <p className="jc-display jc-ink text-lg font-bold leading-tight">{text}</p>
          <p className="jc-muted text-xs font-medium mt-0.5">Just a squishy moment...</p>
        </div>
      </div>
    </JellyShell>
  );
};

export default LoadingIndicator;
