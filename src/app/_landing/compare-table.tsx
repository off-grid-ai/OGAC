import { CheckIcon as Check, MinusIcon as Minus } from '@phosphor-icons/react/dist/ssr';
import { FLAT_PRICE } from '@/lib/flat-price-copy';

// What a month costs on each tool, as a table you read at a glance: tools across the top with ours
// first and raised, three short facts down the side, ticks and dashes instead of sentences. The values
// come from FLAT_PRICE.compare (each row's `short`), and a test holds them to the full sentences on the
// flat-price page. Phones scroll the table sideways inside its own card, with the fact names pinned.
export function CompareTable() {
  const t = FLAT_PRICE.compare.table;
  const rows = FLAT_PRICE.compare.rows;
  const facts = [
    { key: 'month', label: t.rows.month },
    { key: 'metered', label: t.rows.metered },
    { key: 'built', label: t.rows.built },
  ] as const;
  const mark = (on: boolean, good: boolean) => (
    <span className="inline-flex items-center gap-2">
      {on ? (
        <Check
          aria-hidden
          weight="bold"
          className={`size-4 ${good ? 'text-[var(--og-primary)]' : 'text-[var(--o-muted)]'}`}
        />
      ) : (
        <Minus aria-hidden weight="bold" className="size-4 text-[var(--o-muted)]" />
      )}
      <span className="sr-only">{on ? t.yes : t.no}</span>
    </span>
  );
  return (
    <div className="o-card overflow-x-auto p-2">
      <table className="o-read w-full min-w-[640px] border-separate border-spacing-0 text-left">
        <thead>
          <tr>
            <th scope="col" className="sticky left-0 z-10 bg-[var(--o-raised)] px-4 py-3">
              <span className="sr-only">Fact</span>
            </th>
            {rows.map((r) => {
              const ours = 'ours' in r && r.ours;
              return (
                <th
                  key={r.tool}
                  scope="col"
                  className={`px-4 py-3 font-medium ${ours ? 'rounded-t-lg bg-[var(--o-inset)]' : 'o-muted'}`}
                >
                  {r.tool}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {facts.map((f, i) => (
            <tr key={f.key}>
              <th
                scope="row"
                className="o-muted sticky left-0 z-10 bg-[var(--o-raised)] px-4 py-4 font-normal"
              >
                {f.label}
              </th>
              {rows.map((r) => {
                const ours = 'ours' in r && r.ours;
                const last = i === facts.length - 1;
                const cell = `px-4 py-4 ${ours ? `bg-[var(--o-inset)] font-medium ${last ? 'rounded-b-lg' : ''}` : ''}`;
                return (
                  <td key={r.tool} className={cell}>
                    {f.key === 'month'
                      ? r.short.month
                      : f.key === 'metered'
                        ? mark(r.short.metered, false)
                        : mark(r.short.built, true)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
