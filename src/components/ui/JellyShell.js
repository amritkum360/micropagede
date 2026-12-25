'use client';

import React from 'react';
import { RefreshCw } from 'lucide-react';
import { getJellyThemeVars } from '@/config/jellyThemes';

export function JellyPaletteButton({ theme, onSwap, className = '' }) {
  return (
    <button
      type="button"
      onClick={onSwap}
      title={`Swap vibe (${theme.colorName})`}
      aria-label={`Swap pastel theme, current ${theme.colorName}`}
      className={`jc-btn-soft px-3.5 py-2 text-xs sm:text-sm gap-2 ${className}`}
    >
      <span
        className="w-3.5 h-3.5 rounded-full flex-shrink-0 shadow-sm ring-2 ring-white"
        style={{ backgroundColor: theme.dot }}
      />
      <span className="hidden sm:inline">{theme.colorName}</span>
      <RefreshCw className="w-3.5 h-3.5" />
    </button>
  );
}

export default function JellyShell({ theme, children, className = '' }) {
  return (
    <div
      className={`jc-root min-h-screen ${className}`}
      style={getJellyThemeVars(theme)}
    >
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        <div
          className="jc-ambient-blob w-[420px] h-[380px] -top-24 -left-20"
          style={{ background: theme.blobA }}
        />
        <div
          className="jc-ambient-blob w-[460px] h-[400px] top-1/3 -right-28"
          style={{ background: theme.blobB, animationDelay: '-6s' }}
        />
        <div
          className="jc-ambient-blob w-[360px] h-[320px] bottom-10 left-1/4"
          style={{ background: theme.blobA, animationDelay: '-11s' }}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
