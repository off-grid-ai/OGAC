// ─── /start copy: the one-screen page where an owner books their 14 days ────────────────────────────
//
// From the settled positioning (Alfred Maxxed, 24 Dec 2026): the headline, the 14-day offer, Managed at
// the one price in price.ts, private AI on Boost, and one ask. The AI runs on Boost, which is paid in
// credits, so this page never says "no credits" or "flat". test/start-copy.test.ts holds it to the
// owner copy rules.

import { MANAGED_PER, MANAGED_PRICE } from './price';

export const START_PATH = '/start';

export const START = {
  path: START_PATH,
  meta: {
    title: 'Book your 14 days with OGAC',
    description: `Book a call and we build your first five automations in 14 days, at no cost. Then Managed is ${MANAGED_PRICE} ${MANAGED_PER}, with private AI on Boost.`,
  },
  forWho: 'For owners with a team under 10',
  headline: "Describe your busywork. It's built and running by tomorrow.",
  offer: `We build your first five automations in 14 days, at no cost. After that, Managed is ${MANAGED_PRICE} ${MANAGED_PER} to build, host and keep them running.`,
  privacy: "The AI runs privately on Boost, with zero data retention, so your clients' data stays yours.",
  cta: 'Book a call',
  next: 'On the call, you name the five chores. We build them.',
} as const;
