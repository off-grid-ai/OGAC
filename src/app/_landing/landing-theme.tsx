'use client';

import { useTheme } from 'next-themes';
import { useEffect } from 'react';

// The owner pages open light (25 Dec 2026): the line drawings are made on the light ground, and the
// automation pages buyers compare us with are light. The earlier landing set dark on the first visit and
// next-themes saved that, so a stored "dark" may be ours rather than the visitor's. LANDING_THEME_MARK
// records that this version has set its default once; after that, the visitor's own toggle wins.
export const LANDING_THEME_MARK = 'og-landing-theme-v2';

export function LandingThemeDefault() {
  const { setTheme } = useTheme();
  useEffect(() => {
    try {
      if (window.localStorage.getItem(LANDING_THEME_MARK)) return;
      window.localStorage.setItem(LANDING_THEME_MARK, '1');
    } catch {
      return;
    }
    setTheme('light');
  }, [setTheme]);
  return null;
}
