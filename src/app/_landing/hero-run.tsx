'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { LANDING } from '@/lib/landing-copy';
import { HERO_RUN_LABELS, heroRunAt, HERO_RUNS } from '@/lib/landing-hero-runs';

// The hero's product artifact, as the promise itself: a sentence is typed into the box, and the run it
// becomes plays out underneath, step by step, ending in the time it gave back. The chips under the box
// are the five chores the copy names; picking one types it and plays its run. Until someone picks, the
// box moves through the five on its own (never with reduced motion), so the first screen shows cause and
// effect instead of describing it (landing-page-laws: the real product, from a sentence to done).

const TYPE_MS = 28;
const HOLD_MS = 5200;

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

  // Until someone picks a chore, move on to the next one after the run has played.
  useEffect(() => {
    if (!auto || reduced || !done) return;
    const t = setTimeout(() => setPicked((p) => (p + 1) % HERO_RUNS.length), HOLD_MS);
    return () => clearTimeout(t);
  }, [auto, reduced, done]);

  const pick = (i: number) => {
    setAuto(false);
    setPicked(i);
  };

  return (
    <div className="mx-auto w-full max-w-[720px]">
      {/* The box: what the owner says, in their words. */}
      <div className="o-card p-2">
        <p className="o-inset o-lead min-h-[88px] px-4 py-4 text-left sm:px-6">
          {reduced ? run.chore : run.chore.slice(0, typed)}
          {!done ? <span aria-hidden className="o-caret" /> : null}
        </p>
        <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-3 sm:px-4">
          <span className="flex items-center gap-2">
            <Image src="/logo.png" alt="" width={16} height={16} />
            <span className="o-small font-medium">{LANDING.product}</span>
            <span className="o-small o-muted">· {HERO_RUN_LABELS.example}</span>
          </span>
          <span className="o-small o-muted flex items-center gap-2">
            <span aria-hidden className="size-2 rounded-full bg-[var(--og-primary)]" />
            {done ? run.when : HERO_RUN_LABELS.status}
          </span>
        </div>
      </div>

      {/* The five chores the copy names: one row that scrolls sideways on phones, wrapped on wider screens. */}
      <p className="o-read o-muted mt-6 text-left sm:text-center">{LANDING.hero.examplesLabel}</p>
      <ul className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
        {HERO_RUNS.map((r, i) => (
          <li key={r.chore} className="shrink-0">
            <button
              type="button"
              onClick={() => pick(i)}
              aria-pressed={i === picked}
              className={`o-read min-h-11 rounded-full px-4 transition-colors ${
                i === picked
                  ? 'bg-[var(--o-text)] text-[var(--o-ground)]'
                  : 'o-inset o-muted hover:text-[var(--o-text)]'
              }`}
            >
              {r.chore.replace(/\.$/, '')}
            </button>
          </li>
        ))}
      </ul>

      {/* What it did on its last run, step by step, ending in the time it gave back. */}
      <div className="o-card mt-6 p-4 text-left sm:p-6" aria-live="polite">
        <p className="o-small o-muted">{HERO_RUN_LABELS.lastRun}</p>
        {done ? (
          <ol key={picked} className="relative mt-4 grid gap-4">
            <span
              aria-hidden
              className="absolute bottom-3 left-[59px] top-3 w-px bg-[var(--o-muted)] opacity-30"
            />
            {run.steps.map((s, i) => (
              <li
                key={s.did}
                className="o-step-in grid grid-cols-[48px_24px_1fr] items-baseline"
                style={{ animationDelay: `${i * 220}ms` }}
              >
                <span className="o-small o-muted tabular-nums">{s.at}</span>
                <span
                  aria-hidden
                  className="relative top-[-1px] size-2 justify-self-center rounded-full bg-[var(--o-muted)]"
                />
                <span className="o-read">{s.did}</span>
              </li>
            ))}
            <li
              className="o-step-in grid grid-cols-[48px_24px_1fr] items-baseline"
              style={{ animationDelay: `${run.steps.length * 220}ms` }}
            >
              <span />
              <span
                aria-hidden
                className="relative top-[-1px] size-2 justify-self-center rounded-full bg-[var(--og-primary)]"
              />
              <span className="o-read font-medium">{run.gave}</span>
            </li>
          </ol>
        ) : (
          <div aria-hidden className="mt-4 grid gap-4">
            {run.steps.map((s) => (
              <span key={s.did} className="o-inset h-6 w-full max-w-[420px] opacity-60" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
