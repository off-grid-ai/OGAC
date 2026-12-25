// ─── "Pick your first five": the 14-day offer's menu of chores ───────────────────────────────────────
//
// Owners say they don't know where to start (Alfred Maxxed move hmf8z79amy1gwnq8). This page hands them
// real busywork to choose from, grouped by the kinds of business we serve, so they arrive at the call
// with five picked. It answers first, says what happens when you book, then the FAQ (also FAQPage
// JSON-LD built from the same items, src/lib/article-jsonld.ts).
//
// The words live in first-five-copy.json: the page is mostly a long list of chores and questions, and as
// data it reads (and gets edited) as copy, not code. Layout is in src/app/pick-your-first-five/page.tsx.
// test/first-five-copy.test.ts holds every string to the owner copy rules (src/lib/owner-copy-rules.ts).

import raw from './first-five-copy.json' with { type: 'json' };
import { fillPrice } from './price';

// The JSON writes the Managed price as {managedPrice}; it is filled from ./price so the number lives in one place.
const copy = fillPrice(raw);

export const FIRST_FIVE_PATH = '/pick-your-first-five';

export type ChoreGroup = {
  /** Anchor id, so a group can be linked to directly (#lawyers). */
  id: string;
  name: string;
  /** Who this group is, in one line, so an owner knows it's theirs. */
  who: string;
  chores: readonly string[];
};

export const FIRST_FIVE = {
  path: FIRST_FIVE_PATH,
  ...copy,
  menu: { ...copy.menu, groups: copy.menu.groups satisfies ChoreGroup[] },
};

export type FirstFiveCopy = typeof FIRST_FIVE;
