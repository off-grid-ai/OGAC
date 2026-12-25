'use client';

import { useEffect, useState } from 'react';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { LANDING } from '@/lib/landing-copy';
import { headerCtaEmphasis, PAGE_CTA_CLASS } from '@/lib/one-primary';

// The site-wide Book a call. On tablet and desktop it sits in the header, quiet while a page Book a call
// is on screen and the primary once none is. On phones it is a bar under the thumb that appears only once
// no page one is on screen. Either way every view has one primary action (src/lib/one-primary.ts).
export function NavBookCall() {
  const [inView, setInView] = useState(1);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setInView(seen.size);
    });
    const ctas = document.querySelectorAll(`.${PAGE_CTA_CLASS}`);
    if (ctas.length === 0) setInView(0);
    for (const el of ctas) io.observe(el);
    return () => io.disconnect();
  }, []);
  const emphasis = headerCtaEmphasis(inView);
  return (
    <>
      <span className="hidden md:inline-flex">
        <BookCallDialog
          label={LANDING.cta}
          variant={emphasis}
          size="default"
          className=""
          track="nav"
        />
      </span>
      {/* Phones: the same button, under the thumb, only while no page one is on screen. */}
      <div
        className="o-thumb-bar fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-4 md:hidden"
        data-hidden={emphasis !== 'default'}
        aria-hidden={emphasis !== 'default'}
      >
        <BookCallDialog
          label={LANDING.cta}
          variant="default"
          size="lg"
          className="w-full"
          track="nav"
        />
      </div>
    </>
  );
}
