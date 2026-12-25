import { LANDING } from '@/lib/landing-copy';

// ─── The drawings beside each claim (landing-page-laws: copy is the argument, visuals the proof) ───────
//
// One line drawing per reason and per offer step, in the copy's order, so a claim never shows without
// its picture or with someone else's. Fine ink line art with flat mint fills on the light ground, one
// emerald accent, one subject each (the house style of the Mentora and Alfred Partner decks). Files live
// in public/owner/. Pure data plus a lookup; test/landing-visuals.test.ts holds the pairing.

export type Spot = { src: string; alt: string };

const REASONS: readonly Spot[] = [
  { src: '/owner/done-for-you.webp', alt: 'A person relaxing with a coffee while finished forms ride away on a belt' },
  { src: '/owner/flat-price.webp', alt: 'A long receipt full of spikes beside a short receipt with one flat line' },
  { src: '/owner/private.webp', alt: 'A laptop and files inside a closed wall with a padlock on its gate' },
  { src: '/owner/describe-it.webp', alt: 'A speech bubble leading to a small machine that is already running' },
];

const STEPS: readonly Spot[] = [
  { src: '/owner/step-call.webp', alt: 'A video call on a phone beside a short ticked list' },
  { src: '/owner/step-live.webp', alt: 'A calendar with the fourteenth day circled and work flying out of a tray' },
  { src: '/owner/step-keep.webp', alt: 'A hand resting on an hourglass lying on its side, beside a coffee' },
];

/** The drawing for each reason on the home page, in the copy's order. */
export const REASON_SPOTS: readonly Spot[] = LANDING.reasons.items.map((_, i) => REASONS[i]);

/** The drawing for step i of a three-step offer (book, go live, keep), or none past the third. */
export function stepSpot(i: number): Spot | undefined {
  return Number.isInteger(i) && i >= 0 ? STEPS[i] : undefined;
}

export const ALL_SPOTS: readonly Spot[] = [...REASONS, ...STEPS];
