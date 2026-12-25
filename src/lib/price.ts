// ─── The price, in one place ──────────────────────────────────────────────────────────────────────────
//
// Every public page states the Managed price and the self-install limit from HERE (landing-copy.ts,
// flat-price-copy.ts, first-five-copy.json via its {managedPrice} token). When the price changes, change
// it here and nowhere else; test/price.test.ts fails if a copy file writes the number out by hand.

/** Managed: one monthly fee for building, hosting and keeping your automations running. The AI runs
 *  privately on Boost, which is paid for in Boost credits. */
export const MANAGED_PRICE = '$149.50';
export const MANAGED_PER = 'a month';

/** Self-install is free up to this many people. */
export const SELF_INSTALL_FREE_UP_TO = 25;

/** Fill the {managedPrice} token in copy that lives as JSON (it can't import the constant). */
export function fillPrice<T>(copy: T): T {
  return JSON.parse(JSON.stringify(copy).replaceAll('{managedPrice}', MANAGED_PRICE)) as T;
}
