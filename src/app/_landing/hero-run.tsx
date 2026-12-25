'use client';

import AITaskList from '@offgrid/ui/operator/ai-task-list';
import { AnimatedBackground } from '@offgrid/ui/operator/motion/animated-background';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { LANDING } from '@/lib/landing-copy';
import {
  HERO_RUN_LABELS,
  heroRunAt,
  HERO_RUNS,
  runIsOver,
  runStepStatuses,
} from '@/lib/landing-hero-runs';

// The hero's product artifact, as the promise itself: a sentence is typed into the box, and the run it
// becomes plays out underneath, step by step, ending in the time it gave back. The chips under the box
// are the five chores the copy names; picking one types it and plays its run. Until someone picks, the
// box moves through the five on its own (never with reduced motion), so the first screen shows cause and
// effect instead of describing it (landing-page-laws: the real product, from a sentence to done).

const TYPE_MS = 28;
const STEP_MS = 650;
const HOLD_MS = 4200;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(q.matches);
    const on = () => setReduced(q.matches);
    q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  }, []);
  return reduced;
}

export function HeroRun() {
  const reduced = usePrefersReducedMotion();
  const [picked, setPicked] = useState(0);
  const [auto, setAuto] = useState(true);
  const [typed, setTyped] = useState(0);
  const run = heroRunAt(picked);
  const done = reduced || typed >= run.chore.length;

  // Type the picked chore, one letter at a time.
  useEffect(() => {
    if (reduced) return;
    setTyped(0);
    const t = setInterval(() => setTyped((n) => (n >= run.chore.length ? n : n + 1)), TYPE_MS);
    return () => clearInterval(t);
  }, [picked, reduced, run.chore.length]);

  // Once typed, tick the steps off one by one (the library's task list draws each tick).
  const [reached, setReached] = useState(0);
  useEffect(() => {
    setReached(0);
  }, [picked]);
  useEffect(() => {
    if (!done) return;
    if (reduced) {
      setReached(run.steps.length);
      return;
    }
    const t = setInterval(() => setReached((n) => (n >= run.steps.length ? n : n + 1)), STEP_MS);
    return () => clearInterval(t);
  }, [done, reduced, run.steps.length]);
  const over = runIsOver(run.steps.length, reached);
  const statuses = runStepStatuses(run.steps.length, reached);

  // Until someone picks a chore, move on to the next one after the run has played.
  useEffect(() => {
    if (!auto || reduced || !over) return;
    const t = setTimeout(() => setPicked((p) => (p + 1) % HERO_RUNS.length), HOLD_MS);
    return () => clearTimeout(t);
  }, [auto, reduced, over]);

  const pick = (i: number) => {
    setAuto(false);
    setPicked(i);
  };

  return (
    <div className="o-field mx-auto w-full max-w-[1120px] rounded-3xl p-3 text-left sm:p-6 lg:p-10">
      {/* The five chores the copy names: one row that scrolls sideways on phones, wrapped on wider screens. */}
      <p className="o-read o-muted hidden px-1 sm:block sm:text-center">{LANDING.hero.examplesLabel}</p>
      <div className="-mx-3 flex gap-2 sm:mt-3 overflow-x-auto px-3 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
        <AnimatedBackground
          defaultValue={String(picked)}
          onValueChange={(id) => id !== null && pick(Number(id))}
          className="rounded-full bg-[var(--o-text)]"
          transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
        >
          {HERO_RUNS.map((r, i) => (
            <button
              key={r.chore}
              data-id={String(i)}
              type="button"
              aria-pressed={i === picked}
              className={`o-read min-h-11 shrink-0 items-center rounded-full px-4 transition-colors duration-200 ${
                i === picked
                  ? 'text-[var(--o-ground)]'
                  : 'bg-[var(--o-raised)] o-muted hover:text-[var(--o-text)]'
              }`}
            >
              {r.chore.replace(/\.$/, '')}
            </button>
          ))}
        </AnimatedBackground>
      </div>

      {/* One window: what the owner says on the left, what it did on its last run on the right. */}
      <div className="mt-4 grid gap-3 sm:mt-6 lg:grid-cols-[5fr_7fr] lg:gap-4">
        <div className="o-card hidden flex-col p-2 sm:flex">
          <p className="o-inset o-lead min-h-[88px] flex-1 px-4 py-4 sm:px-6 lg:text-[28px] lg:leading-[1.3]">
            {reduced ? run.chore : run.chore.slice(0, typed)}
            {!done ? <span aria-hidden className="o-caret" /> : null}
          </p>
          <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-3 sm:px-4">
            <span className="flex items-center gap-2">
              <Image src="/logo.png" alt="" width={16} height={16} />
              <span className="o-small font-medium">{LANDING.product}</span>
              <span className="o-small o-muted hidden sm:inline">· {HERO_RUN_LABELS.example}</span>
            </span>
            <span className="o-small o-muted flex items-center gap-2">
              <span aria-hidden className="size-2 rounded-full bg-[var(--og-primary)]" />
              {over ? run.when : HERO_RUN_LABELS.status}
            </span>
          </div>
        </div>

        <div className="o-card flex flex-col p-4 sm:p-6" aria-live="polite">
          <AITaskList
            key={picked}
            label={HERO_RUN_LABELS.lastRun}
            className="o-read [&_*]:![font-size:inherit] [&_*]:![line-height:inherit]"
            tasks={run.steps.map((st, i) => ({
              id: `${picked}-${i}`,
              label: st.did,
              note: st.at,
              status: done ? statuses[i] : 'pending',
            }))}
          />
          {/* The payoff, set large: the time it gave back. */}
          <p
            className={`o-title mt-auto flex items-center gap-3 pt-6 tabular-nums transition-all duration-500 ${over ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'}`}
          >
            <span aria-hidden className="size-3 shrink-0 rounded-full bg-[var(--og-primary)]" />
            {run.gave}
          </p>
        </div>
      </div>
    </div>
  );
}
