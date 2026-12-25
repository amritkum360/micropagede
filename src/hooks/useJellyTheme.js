'use client';

import { useCallback, useEffect, useState } from 'react';
import { JELLY_THEMES, getJellyThemeVars } from '@/config/jellyThemes';

const STORAGE_KEY = 'jc_theme_idx';

export default function useJellyTheme() {
  const [themeIdx, setThemeIdx] = useState(0);

  useEffect(() => {
    try {
      const saved = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);
      if (!Number.isNaN(saved) && saved >= 0 && saved < JELLY_THEMES.length) {
        setThemeIdx(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const selectTheme = useCallback((idx) => {
    const safeIdx = ((idx % JELLY_THEMES.length) + JELLY_THEMES.length) % JELLY_THEMES.length;
    setThemeIdx(safeIdx);
    try {
      localStorage.setItem(STORAGE_KEY, String(safeIdx));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const nextTheme = useCallback(() => {
    setThemeIdx((prev) => {
      const next = (prev + 1) % JELLY_THEMES.length;
      try {
        localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const theme = JELLY_THEMES[themeIdx] || JELLY_THEMES[0];
  const themeVars = getJellyThemeVars(theme);

  return {
    themeIdx,
    theme,
    themeVars,
    themes: JELLY_THEMES,
    selectTheme,
    nextTheme,
  };
}
