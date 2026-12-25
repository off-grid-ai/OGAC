// ─── Home page tracking — the two site events from the tracking plan (Alfred Maxxed, 24 Dec 2026) ───
//
// offer_viewed      the 14-day offer scrolls into view.   props: page, position (hero | lower)
// book_call_clicked someone clicks Book a call.            props: page, button (hero | offer | pricing | faq | footer | nav | start)
// call_booked       the booking calendar confirms a booking. props: page, utm_source, button
//
// Pure: no window, no React. The client components pass in whatever PostHog object the page has, so the
// rule (names, allowed values, never throwing into the booking flow) lives here and is unit-tested.

export const LANDING_EVENTS = {
  offerViewed: 'offer_viewed',
  bookCallClicked: 'book_call_clicked',
  callBooked: 'call_booked',
} as const;

export const OFFER_POSITIONS = ['hero', 'lower'] as const;
export type OfferPosition = (typeof OFFER_POSITIONS)[number];

export const BOOK_CALL_BUTTONS = ['hero', 'offer', 'pricing', 'faq', 'footer', 'nav', 'start'] as const;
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

/** utm_source from a query string ("?utm_source=x&..."), or "(none)" when the visit carried none. */
export function utmSourceOf(search: string | undefined | null): string {
  try {
    const v = new URLSearchParams(search ?? '').get('utm_source');
    return v && v.trim().length > 0 ? v.trim() : '(none)';
  } catch {
    return '(none)';
  }
}

/** Whether a host may speak for the booking calendar: cal.com or one of its subdomains, over https. */
export function isCalOrigin(origin: string | undefined | null): boolean {
  return /^https:\/\/([a-z0-9-]+\.)*cal\.com$/i.test(origin ?? '');
}

/**
 * Whether a message from the cal.com embed says a booking went through. The embed posts
 * { originator: 'CAL', type: 'CAL:<namespace>:bookingSuccessful' } (or bookingSuccessfulV2) to the page.
 */
export function isBookingConfirmed(data: unknown): boolean {
  if (!data || typeof data !== 'object') return false;
  const d = data as { originator?: unknown; type?: unknown };
  return d.originator === 'CAL' && typeof d.type === 'string' && /(^|:)bookingSuccessful(V2)?$/.test(d.type);
}

export function trackCallBooked(
  ph: Capturer | undefined | null,
  page: string,
  search: string,
  button: BookCallButton | 'unknown',
): boolean {
  return sendEvent(ph, LANDING_EVENTS.callBooked, { page: pageOf(page), utm_source: utmSourceOf(search), button });
}

/**
 * The booking calendar's URL with the visit's utm_* parameters added, so the booking records where the
 * owner came from. Only utm_* keys pass; a parameter the calendar URL already sets is kept as it is.
 * A bad search string leaves the URL unchanged.
 */
export function withUtm(calUrl: string, search: string | undefined | null): string {
  try {
    const url = new URL(calUrl);
    for (const [k, v] of new URLSearchParams(search ?? '')) {
      if (/^utm_[a-z]+$/i.test(k) && v.trim().length > 0 && !url.searchParams.has(k)) url.searchParams.set(k, v.trim());
    }
    return url.toString();
  } catch {
    return calUrl;
  }
}
