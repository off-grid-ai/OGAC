'use client';

import { AnimatedBackground } from '@offgrid/ui/operator/motion/animated-background';
import Link from 'next/link';
import { useState } from 'react';
import { FIRST_FIVE } from '@/lib/first-five-copy';
import { LANDING } from '@/lib/landing-copy';

// Chores by kind of business (the Pick your first five menu): tabs on the left, the picked kind's chores
// beside them, and a link to the whole menu. A preview inside the page, not a place: picking a tab only
// changes what this card shows, so it stays local state (the full menu has its own URL).
export function UseCaseTabs() {
  const groups = FIRST_FIVE.menu.groups;
  const [picked, setPicked] = useState(0);
  const g = groups[picked] ?? groups[0];
  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Kinds of business"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
      >
        <AnimatedBackground
          defaultValue={String(picked)}
          onValueChange={(id) => id !== null && setPicked(Number(id))}
          className="rounded-lg bg-[var(--o-inset)]"
          transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
        >
          {groups.map((x, i) => (
            <button
              key={x.id}
              data-id={String(i)}
              type="button"
              role="tab"
              aria-selected={i === picked}
              className={`o-read min-h-11 shrink-0 items-center rounded-lg px-4 text-left transition-colors ${
                i === picked
                  ? 'font-medium text-[var(--o-text)]'
                  : 'o-muted hover:text-[var(--o-text)]'
              }`}
            >
              {x.name}
            </button>
          ))}
        </AnimatedBackground>
      </div>
      <div role="tabpanel" className="o-card p-4 sm:p-6 lg:col-span-8">
        <p className="o-read o-muted">{g.who}</p>
        <ul key={g.id} className="mt-4 grid gap-2 md:grid-cols-2">
          {g.chores.map((chore, i) => (
            <li
              key={chore}
              className="o-inset o-step-in o-read flex items-start gap-3 px-4 py-3"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span
                aria-hidden
                className="mt-2 size-2 shrink-0 rounded-full bg-[var(--og-primary)]"
              />
              {chore}
            </li>
          ))}
        </ul>
        <Link
          href={LANDING.offer.pickLink.href}
          className="o-read o-muted mt-4 inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--o-text)]"
        >
          {LANDING.useCases.more}
        </Link>
      </div>
    </div>
  );
}
