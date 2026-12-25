import { ArrowRightIcon as ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { LANDING } from '@/lib/landing-copy';
import { beforeAfterRows } from '@/lib/landing-hero-runs';

// Before and after, side by side: each chore, what it costs you by hand, and when it now runs on its
// own. The rows come from the hero's runs (beforeAfterRows), so the two can never disagree. Wide screens
// read it as one table in two columns; phones read one short row per chore: the time struck through,
// an arrow, and when it runs now.
export function BeforeAfter() {
  const c = LANDING.beforeAfter;
  const rows = beforeAfterRows();
  return (
    <div className="o-card mt-8 p-2 max-md:!bg-transparent max-md:!p-0 max-md:!shadow-none">
      <div className="o-small o-muted hidden grid-cols-12 gap-2 px-4 pb-2 pt-2 md:grid">
        <span className="col-span-6" />
        <span className="col-span-3 px-4">{c.byHand}</span>
        <span className="col-span-3 px-4">{c.onItsOwn}</span>
      </div>
      <ul className="o-swipe grid gap-2">
        {rows.map((r) => (
          <li
            key={r.chore}
            className="grid content-start rounded-2xl bg-[var(--o-raised)] shadow-[var(--o-shadow)] md:rounded-lg md:shadow-none gap-2 rounded-lg px-4 py-4 md:grid-cols-12 md:bg-transparent md:p-0"
          >
            <span className="o-body font-medium md:col-span-6 md:px-4 md:py-4">{r.chore}</span>
            <span className="o-read flex flex-wrap items-center gap-x-2 gap-y-1 md:col-span-6 md:grid md:grid-cols-2 md:gap-2">
              <span className="o-muted line-through decoration-1 md:rounded-lg md:bg-[var(--o-inset)] md:px-4 md:py-4">
                <span className="sr-only">{c.byHand}: </span>
                {r.byHand}
              </span>
              <ArrowRight aria-hidden className="o-muted size-4 md:hidden" />
              <span className="flex items-center gap-2 md:rounded-lg md:bg-[var(--o-inset)] md:px-4 md:py-4">
                <span aria-hidden className="size-2 shrink-0 rounded-full bg-[var(--og-primary)]" />
                <span className="sr-only">{c.onItsOwn}: </span>
                {r.onItsOwn}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
