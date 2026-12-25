// ─── One primary action per view (ui-balance §6) ────────────────────────────────────────────────────
//
// Every Book a call on an owner page is the same action. The one in the header must not compete with
// the one in the page: while a page button is on screen the header's is quiet (neutral), and once none
// is, the header's becomes the primary. Pure, so the rule is unit-tested; the header wires it to an
// IntersectionObserver (app/_landing/nav-book-call.tsx).

export type CtaEmphasis = 'default' | 'secondary';

/** The header button's look, given how many page buttons are on screen now. */
export function headerCtaEmphasis(pageCtasInView: number): CtaEmphasis {
  return pageCtasInView > 0 ? 'secondary' : 'default';
}

/** The marker class every in-page Book a call carries, so the header can see them. */
export const PAGE_CTA_CLASS = 'og-page-cta';
