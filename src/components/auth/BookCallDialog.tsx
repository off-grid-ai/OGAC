'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  type BookCallButton,
  type Capturer,
  isBookingConfirmed,
  isCalOrigin,
  trackBookCallClicked,
  trackCallBooked,
  withUtm,
} from '@/lib/landing-events';

// "Book a call" → opens the cal.com booking widget inline in a modal. Uses cal.com's iframe embed
// (?embed=true) rather than their JS snippet, so no third-party script loads — the auth-page CSP
// only needs frame-src for cal.com (see next.config.mjs), script-src stays 'self'. The iframe is
// mounted only once the dialog opens, so a sign-in visitor pays nothing until they ask to book.
// The DISCOVERY-OGAC event type, not the generic booking page: a visitor who clicks "Book a call" from
// the console lands on the call that is actually about this product, with its own duration and
// questions, rather than on a general calendar they then have to choose from.
const CAL_EMBED =
  'https://cal.com/mohammed-ali-chherawalla-jlvdhw/discovery-ogac?embed=true&theme=auto';

// Reused on the signin page (default "Book a call", outline) AND the marketing landing (label
// "Book a demo", primary emerald CTA) — one booking dialog, no duplication. The trigger's label +
// styling are props; the cal.com embed is identical.
export function BookCallDialog({
  label = 'Book a call',
  variant = 'outline',
  size = 'sm',
  className = 'w-full',
  autoOpenParam,
  track,
}: {
  label?: string;
  variant?: 'outline' | 'default' | 'secondary';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
  // When set, the dialog auto-opens if that URL query param is present (e.g. autoOpenParam="book"
  // opens on `/?book=1`). Lets an external link (the marketing site's "Book a demo") deep-link
  // straight into the booking modal instead of a dead waitlist page.
  autoOpenParam?: string;
  // Which button this is on the page (hero, offer, pricing, faq, footer, nav, start). When set, a click sends
  // book_call_clicked to PostHog with it, so we can see which button starts bookings.
  track?: BookCallButton;
} = {}) {
  const [open, setOpen] = useState(false);
  // The calendar URL carries the visit's utm_* parameters (set on open, since the server has no window).
  const [calSrc, setCalSrc] = useState(CAL_EMBED);
  const booked = useRef(false);
  const openCalendar = useCallback(() => {
    setCalSrc(withUtm(CAL_EMBED, window.location.search));
    setOpen(true);
  }, []);

  // call_booked: while the calendar is open, the cal.com embed posts a message when a booking goes
  // through. Count it once per booking (the embed sends both bookingSuccessful and bookingSuccessfulV2).
  useEffect(() => {
    if (!open) return;
    booked.current = false;
    const onMessage = (e: MessageEvent) => {
      if (booked.current || !isCalOrigin(e.origin) || !isBookingConfirmed(e.data)) return;
      booked.current = true;
      const ph = (window as unknown as { posthog?: Capturer }).posthog;
      trackCallBooked(ph, window.location.pathname, window.location.search, track ?? 'unknown');
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [open, track]);

  useEffect(() => {
    if (!autoOpenParam) return;
    try {
      if (new URLSearchParams(window.location.search).get(autoOpenParam) !== null) openCalendar();
    } catch {
      /* SSR / no window — ignore */
    }
  }, [autoOpenParam, openCalendar]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Opens the controlled dialog directly rather than through DialogTrigger asChild: the trigger
          renames the button's data-slot to "dialog-trigger", and the alive layer keys the primary
          button's emerald halo and lift on data-slot="button". Radix still returns focus here on close. */}
      <Button
        variant={variant}
        size={size}
        className={className}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          openCalendar();
          if (track) {
            const ph = (window as unknown as { posthog?: Capturer }).posthog;
            trackBookCallClicked(ph, window.location.pathname, track);
          }
        }}
      >
        {label}
      </Button>
      <DialogContent className="max-w-3xl p-0">
        <DialogHeader className="border-b border-border px-4 py-3">
          <DialogTitle className="text-sm">Book a call with Off Grid AI</DialogTitle>
        </DialogHeader>
        {open ? (
          <iframe
            title="Book a call"
            src={calSrc}
            className="h-[70vh] w-full rounded-b-lg"
            loading="lazy"
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
