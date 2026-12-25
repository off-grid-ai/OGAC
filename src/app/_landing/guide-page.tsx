import { CheckIcon as Check } from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AnswerHero,
  ArticleClose,
  ArticleFaq,
  ArticleJsonLd,
  articleMetadata,
  BookingSteps,
} from '@/app/_landing/article-parts';
import { LandingThemeDefault } from '@/app/_landing/landing-theme';
import { Heading, Section, SiteFooter, SiteNav } from '@/app/_landing/site-shell';
import { OwnerPage } from '@/components/OwnerPage';
import type { GuideCopy, GuideSection, GuideTable } from '@/lib/guide-copy';
import { guideAt } from '@/lib/guides';

// One guide page on the owner layer: the headline and Book a call first, with the direct answer and the
// short version on the card beside it (so the answer search engines quote is on the first screen), then
// the guide's own sections (short paragraphs, a checked list, a table that turns into cards on phones),
// its sources, the 14-day steps, the folded FAQ (mirrored as FAQPage JSON-LD) and the closing ask. Every
// guide route renders this with its copy from src/lib/guides/, so all of them share one rhythm, one ask
// and the same tracked buttons.

const NAV = [
  { label: 'How it works', href: '#how' },
  { label: 'Questions', href: '#questions' },
];

const isOurs = (name: string | undefined) => name === 'OGAC';

/** Wide screens: one table, ours in the inset tone. Phones: one card per row, nothing scrolls sideways. */
function GuideTableView({ t }: Readonly<{ t: GuideTable }>) {
  const ourCol = t.columns.findIndex((c) => isOurs(c));
  const oursCell = (row: readonly string[], i: number) => i === ourCol || isOurs(row[0]);
  return (
    <>
      <div className="o-card mt-8 hidden overflow-x-auto p-2 md:block">
        <table className="o-read w-full border-separate border-spacing-y-1 text-left">
          <thead>
            <tr className="o-small o-muted">
              {t.columns.map((c, i) => (
                <th
                  key={`${c}-${i}`}
                  scope="col"
                  className={`px-4 py-3 ${i === ourCol ? 'font-medium text-[var(--o-text)]' : 'font-normal'}`}
                >
                  {c || <span className="sr-only">Topic</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r[0]}>
                {r.map((cell, i) =>
                  i === 0 ? (
                    <th
                      key={`${r[0]}-h`}
                      scope="row"
                      className={`px-4 py-3 align-top font-medium ${isOurs(r[0]) ? 'rounded-l-lg bg-[var(--o-inset)]' : ''}`}
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={`${r[0]}-${i}`}
                      className={`px-4 py-3 align-top ${oursCell(r, i) ? 'bg-[var(--o-inset)]' : 'o-muted'} ${
                        i === ourCol ? 'rounded-lg' : ''
                      } ${isOurs(r[0]) && i === r.length - 1 ? 'rounded-r-lg' : ''}`}
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-6 grid grid-cols-1 gap-2 md:hidden">
        {t.rows.map((r) => (
          <li key={r[0]} className="o-card min-w-0 p-4">
            <p className="o-body font-medium">{r[0]}</p>
            {r.slice(1).map((cell, i) => (
              <p
                key={`${r[0]}-${i}`}
                className={`o-read mt-2 ${oursCell(r, i + 1) ? 'rounded-lg bg-[var(--o-inset)] p-3' : 'o-muted px-3'}`}
              >
                {t.columns[i + 1] ? (
                  <span className="block font-medium">{t.columns[i + 1]}</span>
                ) : null}
                {cell}
              </p>
            ))}
          </li>
        ))}
      </ul>
    </>
  );
}

function GuideSectionView({ s }: Readonly<{ s: GuideSection }>) {
  return (
    <Section id={s.id}>
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Heading>{s.heading}</Heading>
        </div>
        <div className="min-w-0 lg:col-span-8">
          {s.paragraphs?.map((p) => (
            <p key={p} className="o-body o-muted mb-4 max-w-[64ch] last:mb-0">
              {p}
            </p>
          ))}
          {s.bullets ? (
            <ul className="mt-6 grid max-w-[72ch] gap-2">
              {s.bullets.map((b) => (
                <li key={b} className="o-inset o-body flex gap-3 px-4 py-3">
                  <Check className="mt-1 size-4 shrink-0 text-[var(--o-muted)]" weight="bold" />
                  {b}
                </li>
              ))}
            </ul>
          ) : null}
          {s.table ? <GuideTableView t={s.table} /> : null}
          {s.outro ? <p className="o-lead mt-6 max-w-[56ch]">{s.outro}</p> : null}
        </div>
      </div>
    </Section>
  );
}

export function GuidePage({ c }: Readonly<{ c: GuideCopy }>) {
  return (
    <OwnerPage>
      <LandingThemeDefault />
      <ArticleJsonLd c={c} />
      <SiteNav links={NAV} />

      <main>
        <AnswerHero
          c={c}
          aside={
            <div className="o-card p-6 sm:p-8">
              <p className="o-body">{c.hero.answer}</p>
              <p className="o-small o-muted mt-6 font-medium">{c.glance.heading}</p>
              <ul className="mt-3 grid gap-3">
                {c.glance.items.map((it) => (
                  <li key={it} className="o-read flex gap-2">
                    <Check className="mt-1 size-4 shrink-0 text-[var(--o-muted)]" weight="bold" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          }
        />

        {c.sections.map((s) => (
          <GuideSectionView key={s.id} s={s} />
        ))}

        {c.sources.length > 0 || c.related.length > 0 ? (
          <Section>
            <div className="o-read o-muted grid gap-8 sm:grid-cols-2">
              {c.sources.length > 0 ? (
                <div>
                  <p className="font-medium text-[var(--o-text)]">Sources</p>
                  <ul className="mt-2 grid">
                    {c.sources.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--o-text)]"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {c.related.length > 0 ? (
                <div>
                  <p className="font-medium text-[var(--o-text)]">Read next</p>
                  <ul className="mt-2 grid">
                    {c.related.map((r) => (
                      <li key={r.href}>
                        <Link
                          href={r.href}
                          className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--o-text)]"
                        >
                          {r.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </Section>
        ) : null}

        <BookingSteps c={c} />
        <ArticleFaq c={c} />
        <ArticleClose c={c} />
      </main>

      <SiteFooter />
    </OwnerPage>
  );
}

/** What a guide's route exports: its metadata and its page, from the guide at that path. */
export function guideRoute(path: string): {
  metadata: Metadata;
  Page: () => ReturnType<typeof GuidePage>;
} {
  const c = guideAt(path);
  return { metadata: articleMetadata(c), Page: () => <GuidePage c={c} /> };
}
