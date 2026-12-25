// ─── Home page tracking — the two site events from the tracking plan (Alfred Maxxed, 24 Dec 2026) ───
//
// offer_viewed      the 14-day offer scrolls into view.   props: page, position (hero | lower)
// book_call_clicked someone clicks Book a call.            props: page, button (hero | offer | pricing | faq | footer | nav)
//
// Pure: no window, no React. The client components pass in whatever PostHog object the page has, so the
// rule (names, allowed values, never throwing into the booking flow) lives here and is unit-tested.

export const LANDING_EVENTS = {
  offerViewed: 'offer_viewed',
  bookCallClicked: 'book_call_clicked',
} as const;

export const OFFER_POSITIONS = ['hero', 'lower'] as const;
export type OfferPosition = (typeof OFFER_POSITIONS)[number];

export const BOOK_CALL_BUTTONS = ['hero', 'offer', 'pricing', 'faq', 'footer', 'nav'] as const;
export type BookCallButton = (typeof BOOK_CALL_BUTTONS)[number];

/** The bit of PostHog we use. `window.posthog` matches it once the snippet has loaded. */
export type Capturer = { capture: (event: string, props: Record<string, string>) => void };

/** The page a visitor is on, as the tracking plan names it: the path, "/" for home. */
export function pageOf(pathname: string | undefined | null): string {
  const p = (pathname ?? '').split(/[?#]/)[0];
  return p.length > 0 ? p : '/';
}

/** Send one event. Analytics never breaks the page: a missing or failing PostHog is ignored. Returns whether it was sent. */
export function sendEvent(ph: Capturer | undefined | null, event: string, props: Record<string, string>): boolean {
  if (!ph || typeof ph.capture !== 'function') return false;
  try {
    ph.capture(event, props);
    return true;
  } catch {
    return false;
  }
}

export function trackOfferViewed(ph: Capturer | undefined | null, page: string, position: OfferPosition): boolean {
  return sendEvent(ph, LANDING_EVENTS.offerViewed, { page: pageOf(page), position });
}

export function trackBookCallClicked(ph: Capturer | undefined | null, page: string, button: BookCallButton): boolean {
  return sendEvent(ph, LANDING_EVENTS.bookCallClicked, { page: pageOf(page), button });
}
