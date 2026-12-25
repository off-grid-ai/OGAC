'use client';

import Image from 'next/image';
import { useState } from 'react';
import { LANDING } from '@/lib/landing-copy';
import { HERO_RUN_LABELS, heroRunAt, HERO_RUNS } from '@/lib/landing-hero-runs';

// The hero's product artifact: the chores an owner could hand over, and the picked one running in OGAC
// (when it runs, what its last run did, the time it gave back). Picking a chore shows its run, so the
// one motion on the page is cause and effect. Concentric corners: card 16, padding 8, panels 8.
export function HeroRun() {
  const [picked, setPicked] = useState(0);
  const run = heroRunAt(picked);
  return (
    <div className="o-card p-2">
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <span className="flex items-center gap-2">
          <Image src="/logo.png" alt="" width={16} height={16} />
          <span className="o-small font-medium">{LANDING.product}</span>
          <span className="o-label o-muted">· {HERO_RUN_LABELS.example}</span>
        </span>
        <span className="o-label o-muted flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-full bg-[var(--og-primary)]" />
          {HERO_RUN_LABELS.status}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 md:grid-cols-[5fr_7fr]">
        <div className="min-w-0 px-2 pb-2 md:pb-0">
          <p className="o-read o-muted px-2 pb-2 pt-1">{LANDING.hero.examplesLabel}</p>
          <ul className="-mx-2 flex gap-1 overflow-x-auto px-2 [scrollbar-width:none] md:mx-0 md:grid md:overflow-visible md:px-0">
            {HERO_RUNS.map((r, i) => (
              <li key={r.chore} className="w-[224px] shrink-0 md:w-auto">
                <button
                  type="button"
                  onClick={() => setPicked(i)}
                  aria-pressed={i === picked}
                  className={`o-read h-full min-h-11 w-full rounded-lg px-3 py-3 text-left transition-colors ${
                    i === picked
                      ? 'o-inset text-[var(--o-text)]'
                      : 'o-muted hover:text-[var(--o-text)]'
                  }`}
                >
                  {r.chore}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="o-inset flex flex-col p-4 sm:p-6" aria-live="polite">
          <p className="o-body font-medium">“{run.chore}”</p>
          <p className="o-label o-muted mt-2">{run.when}</p>
          <p className="o-label o-muted mt-6">{HERO_RUN_LABELS.lastRun}</p>
          {/* The run as one chain: each step a node on one line, ending in the time it gave back. */}
          <ol key={picked} className="relative mt-3 grid gap-4">
            <span
              aria-hidden
              className="absolute bottom-3 left-[59px] top-3 w-px bg-[var(--o-muted)] opacity-30"
            />
            {run.steps.map((s, i) => (
              <li
                key={s.did}
                className="o-step-in grid grid-cols-[48px_24px_1fr] items-baseline"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <span className="o-label o-muted tabular-nums">{s.at}</span>
                <span
                  aria-hidden
                  className="relative top-[-1px] size-2 justify-self-center rounded-full bg-[var(--o-muted)]"
                />
                <span className="o-read">{s.did}</span>
              </li>
            ))}
            <li
              className="o-step-in grid grid-cols-[48px_24px_1fr] items-baseline"
              style={{ animationDelay: `${run.steps.length * 120}ms` }}
            >
              <span />
              <span
                aria-hidden
                className="relative top-[-1px] size-2 justify-self-center rounded-full bg-[var(--o-text)]"
              />
              <span className="o-read font-medium">{run.gave}</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
