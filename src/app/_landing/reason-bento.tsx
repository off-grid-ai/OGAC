import { SpotDrawing } from '@/app/_landing/spot';
import { LANDING } from '@/lib/landing-copy';
import { REASON_SPOTS } from '@/lib/landing-visuals';

// The four reasons as a bento: tiles of two widths in a 7/5 then 5/7 rhythm, each a name and the drawing
// that shows it (the drawing is the proof, so no paragraph). The fee tile carries the monthly fee itself.
const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'] as const;

export function ReasonBento() {
  const c = LANDING.reasons;
  return (
    <ul className="o-swipe mt-8 grid gap-4 lg:grid-cols-12">
      {c.items.map((r, i) => (
        <li
          key={r.name}
          className={`o-card o-lift grid grid-cols-[1fr_120px] items-center gap-4 p-4 sm:grid-cols-[1fr_220px] sm:gap-6 sm:p-6 lg:min-h-[260px] ${SPANS[i]}`}
        >
          <div>
            {i === 1 ? (
              <p className="o-title tabular-nums">
                {LANDING.price.managed.price}{' '}
                <span className="o-body o-muted">{LANDING.price.managed.suffix}</span>
              </p>
            ) : null}
            <h3 className={`o-title ${i === 1 ? 'mt-2' : ''}`}>{r.name}</h3>
          </div>
          <SpotDrawing spot={REASON_SPOTS[i]} className="w-full" sizes="220px" />
        </li>
      ))}
    </ul>
  );
}
