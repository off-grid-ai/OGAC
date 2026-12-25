'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { type Capturer, type OfferPosition, trackOfferViewed } from '@/lib/landing-events';

// Wraps a place the 14-day offer shows. The first time at least half of it is on screen, it sends
// offer_viewed with its position (hero or lower) once per page view. The rule lives in landing-events.
export function OfferViewed({
  position,
  className,
  children,
}: Readonly<{ position: OfferPosition; className?: string; children: ReactNode }>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        const ph = (window as unknown as { posthog?: Capturer }).posthog;
        trackOfferViewed(ph, window.location.pathname, position);
        io.disconnect();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [position]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
