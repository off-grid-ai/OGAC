import { LANDING } from '@/lib/landing-copy';

// ─── The hero's product artifact: one automation running, for each chore the home page names ──────
//
// The hero shows what "describe it and it runs" looks like in OGAC: the owner's sentence, when it runs,
// what it did on its last run and the time it gave back. One run per example in landing-copy, in the
// same order, so the hero can never show a chore the copy doesn't name. Sample data, marked "Example
// run" on the page. Pure data plus one lookup; test/landing-hero-runs.test.ts holds it to the owner copy
// rules (the same words test as every other owner-facing string).

export type HeroRunStep = { at: string; did: string };
export type HeroRun = { chore: string; when: string; steps: readonly HeroRunStep[]; gave: string };

export const HERO_RUN_LABELS = {
  example: 'Example run',
  status: 'Running',
  lastRun: 'Last run',
} as const;

const RUNS: ReadonlyArray<Omit<HeroRun, 'chore'>> = [
  {
    when: 'Mondays at 9:00',
    steps: [
      { at: '9:00', did: 'Found 7 invoices more than 14 days late' },
      { at: '9:01', did: 'Wrote each client a reminder in your tone' },
      { at: '9:02', did: 'Sent 6, and held 1 for you: that client disputed it' },
      { at: '9:02', did: 'Marked all 7 in your invoice sheet' },
    ],
    gave: 'About 2 hours back',
  },
  {
    when: 'Each time a form comes in',
    steps: [
      { at: '11:14', did: 'A new intake form came in from Rivera Dental' },
      { at: '11:14', did: 'Made their client folder and filled in their file' },
      { at: '11:15', did: 'Added them to your client list' },
      { at: '11:15', did: 'Sent you a two-line summary' },
    ],
    gave: 'About 40 minutes back',
  },
  {
    when: 'After each sales call',
    steps: [
      { at: '15:02', did: 'Your call with Northwind ended' },
      { at: '15:03', did: 'Read the call notes' },
      { at: '15:03', did: 'Drafted the follow-up with the price and the next step' },
      { at: '15:04', did: 'Left it in your drafts, ready to send' },
    ],
    gave: 'About 25 minutes back',
  },
  {
    when: 'Fridays at 16:00',
    steps: [
      { at: '16:00', did: 'Pulled sales, hours and cash from your sheets' },
      { at: '16:01', did: 'Compared them with the week before' },
      { at: '16:01', did: 'Wrote a five-line summary' },
      { at: '16:02', did: 'Posted it to the team' },
    ],
    gave: 'About 1 hour back',
  },
  {
    when: 'Every morning at 7:30',
    steps: [
      { at: '7:30', did: 'Read 64 new emails' },
      { at: '7:31', did: 'Filed 51 that can wait' },
      { at: '7:31', did: 'Drafted replies to 8 routine ones' },
      { at: '7:32', did: 'Flagged 5 that need you today' },
    ],
    gave: 'About 45 minutes back',
  },
];

/** One run per hero example, in the copy's order. */
export const HERO_RUNS: readonly HeroRun[] = LANDING.hero.examples.map((chore, i) => ({ chore, ...RUNS[i] }));

/** The run to show for a picked index; anything out of range falls back to the first. */
export function heroRunAt(index: number): HeroRun {
  return HERO_RUNS[Number.isInteger(index) && index >= 0 && index < HERO_RUNS.length ? index : 0];
}

// ─── Before and after: the same chores, by hand and on their own ────────────────────────────────────
//
// The home page's before/after rows come from the runs above, so the time a chore costs you and when it
// now runs can never disagree with the hero. "About 2 hours back" reads as "About 2 hours" by hand.

export type BeforeAfterRow = { chore: string; byHand: string; onItsOwn: string };

/** What a run gives back, as the time it costs by hand ("About 2 hours back" → "About 2 hours"). */
export function timeByHand(gave: string): string {
  return gave.replace(/\s+back\s*$/i, '').trim();
}

/** One before/after row per hero run, in the copy's order. */
export function beforeAfterRows(runs: readonly HeroRun[] = HERO_RUNS): BeforeAfterRow[] {
  return runs.map((r) => ({ chore: r.chore, byHand: timeByHand(r.gave), onItsOwn: r.when }));
}

// ─── The run playing out: which steps are done, which one is running, which wait ─────────────────
// `reached` counts how far the run has played (0 = not started). The steps before it are done, the one
// at it is running, the rest wait; once every step is done the run is over. Pure, so the hero's task
// list and its "is it over" check can never disagree.
export type RunStepStatus = 'pending' | 'running' | 'done';

export function runStepStatuses(stepCount: number, reached: number): RunStepStatus[] {
  const n = Math.max(0, Math.floor(stepCount));
  const r = Number.isFinite(reached) ? Math.floor(reached) : 0;
  return Array.from({ length: n }, (_, i) => (i < r ? 'done' : i === r ? 'running' : 'pending'));
}

export function runIsOver(stepCount: number, reached: number): boolean {
  return Number.isFinite(reached) && reached >= Math.max(0, Math.floor(stepCount));
}
