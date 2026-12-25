import { CheckIcon as Check } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';
import { Fragment } from 'react';
import {
  AnswerHero,
  ArticleClose,
  ArticleFaq,
  ArticleJsonLd,
  BookingSteps,
} from '@/app/_landing/article-parts';
import { LandingThemeDefault } from '@/app/_landing/landing-theme';
import { Heading, PAGE_CTA, Section, SiteFooter, SiteNav } from '@/app/_landing/site-shell';
import { SpotDrawing } from '@/app/_landing/spot';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { OwnerPage } from '@/components/OwnerPage';
import { COMPARE_LINKS_HEADING, otherComparisons, type VsCopy } from '@/lib/compare-pages';
import { LANDING } from '@/lib/landing-copy';
import { REASON_SPOTS } from '@/lib/landing-visuals';

// The shared "OGAC vs ..." layout, the same rhythm as /ogac-vs-lindy: the answer as a headline with
// what a month costs on each beside it, the side-by-side table (the rival's figures linked to its own
// pages), the three differences as drawings, when the rival is the better pick, what happens when you
// book, the FAQ (also FAQPage JSON-LD from the same items), the other comparisons and the closing ask.
// Every button is Book a call and sends book_call_clicked with where it sits; the hero and the steps
// send offer_viewed.

const LINK =
  'inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--o-text)]';

function Sources({ c }: Readonly<{ c: VsCopy }>) {
  return (
    <>
      {c.compare.sources.map((s, i) => (
        <Fragment key={s.href}>
          {i > 0 ? ' and ' : null}
          <a href={s.href} target="_blank" rel="noopener noreferrer" className={LINK}>
            {s.label}
          </a>
        </Fragment>
      ))}
    </>
  );
}

/** Links to the other comparison pages, so a reader comparing one rival finds the rest. */
export function CompareLinks({ path }: Readonly<{ path: string }>) {
  return (
    <Section id="more-comparisons">
      <Heading>{COMPARE_LINKS_HEADING}</Heading>
      <ul className="mt-8 grid gap-2 md:grid-cols-3">
        {otherComparisons(path).map((p) => (
          <li key={p.path}>
            <Link
              href={p.path}
              className="o-card o-body flex min-h-11 items-center justify-between gap-4 p-6 font-medium hover:bg-[var(--o-inset)]"
            >
              {p.label}
              <span aria-hidden="true" className="o-muted">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function VsPage({ c }: Readonly<{ c: VsCopy }>) {
  const [ourCol, rivalCol] = c.compare.columns.slice(1);
  const nav = [
    { label: 'Compare', href: '#compare' },
    { label: `When ${c.rival.split(' ')[0]} fits`, href: '#rival' },
    { label: 'Questions', href: '#questions' },
  ];
  return (
    <OwnerPage>
      <LandingThemeDefault />
      <ArticleJsonLd c={c} />
      <SiteNav links={nav} />

      <main>
        {/* ── The answer as a headline, with what a month costs on each beside it. */}
        <AnswerHero
          c={c}
          aside={
            <div className="o-card p-6 sm:p-8">
              <p className="o-read o-muted">{c.month.heading}</p>
              <div className="mt-4 grid gap-2">
                {[c.month.ours, ...c.month.rivals].map((m, i) => (
                  <div
                    key={m.label}
                    className={`rounded-lg p-4 ${i === 0 ? 'bg-[var(--o-inset)]' : ''}`}
                  >
                    <p className="o-read font-medium">{m.label}</p>
                    <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                      <span className={`o-display tabular-nums ${i === 0 ? '' : 'o-muted'}`}>
                        {m.price}
                      </span>
                      {/^\$/.test(m.price) ? (
                        <span className="o-read o-muted">{c.month.suffix}</span>
                      ) : null}
                    </p>
                    <p className="o-read o-muted mt-1">{m.note}</p>
                  </div>
                ))}
              </div>
              <p className="o-read o-muted mt-2">
                <Sources c={c} />
              </p>
            </div>
          }
        />

        {/* ── Side by side: the proof. */}
        <Section id="compare">
          <Heading>{c.compare.heading}</Heading>

          {/* Wide screens: one table on one raised surface; our column is the inset tone. */}
          <div className="o-card mt-8 hidden overflow-x-auto p-2 md:block">
            <table className="o-body w-full table-fixed border-separate border-spacing-0 text-left">
              <colgroup>
                <col className="w-[20%]" />
                <col className="w-[40%]" />
                <col className="w-[40%]" />
              </colgroup>
              <thead>
                <tr className="o-small o-muted">
                  <th scope="col" className="px-6 py-4 font-normal">
                    <span className="sr-only">Topic</span>
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium text-[var(--o-text)]">
                    {ourCol}
                  </th>
                  <th scope="col" className="px-6 py-4 font-normal">
                    {rivalCol}
                  </th>
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map((r) => (
                  <tr key={r.topic}>
                    <th scope="row" className="px-6 py-4 align-top font-medium">
                      {r.topic}
                    </th>
                    <td className="rounded-lg bg-[var(--o-inset)] px-6 py-4 align-top">{r.ours}</td>
                    <td className="o-muted px-6 py-4 align-top">{r.rival}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Phones: one card per topic, ours first. */}
          <ul className="mt-8 grid gap-2 md:hidden">
            {c.compare.rows.map((r) => (
              <li key={r.topic} className="o-card p-4">
                <p className="o-body font-medium">{r.topic}</p>
                <p className="o-read mt-2 rounded-lg bg-[var(--o-inset)] p-3">
                  <span className="block font-medium">{ourCol}</span>
                  {r.ours}
                </p>
                <p className="o-read o-muted mt-2 px-3">
                  <span className="block font-medium">{rivalCol}</span>
                  {r.rival}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="o-read o-muted grid">
              <p>
                {c.compare.sourceLead} <Sources c={c} />.
              </p>
              <Link href={c.compare.more.href} className={LINK}>
                {c.compare.more.label}
              </Link>
            </div>
            <BookCallDialog
              label={LANDING.cta}
              variant="default"
              size="lg"
              className={`${PAGE_CTA} shrink-0`}
              track="pricing"
            />
          </div>
        </Section>

        {/* ── What the difference means for your week: three tiles, each with the drawing that shows it. */}
        <Section>
          <Heading>{c.why.heading}</Heading>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.why.points.map((p, i) => (
              <li key={p.name} className="o-card flex flex-col gap-4 p-6">
                {REASON_SPOTS[i] ? (
                  <SpotDrawing spot={REASON_SPOTS[i]} className="w-24 sm:w-32" sizes="128px" />
                ) : null}
                <p className="o-lead">{p.name}</p>
                <p className="o-read o-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* ── When the rival is the better pick: said plainly, on one card. */}
        <Section id="rival">
          <div className="o-card grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-5">
              <Heading>{c.rivalWins.heading}</Heading>
              <p className="o-read o-muted mt-4">{c.rivalWins.intro}</p>
            </div>
            <div className="lg:col-span-7">
              <ul className="grid gap-2">
                {c.rivalWins.items.map((it) => (
                  <li
                    key={it}
                    className="o-read flex gap-3 rounded-lg bg-[var(--o-inset)] px-4 py-3"
                  >
                    <Check className="mt-1 size-4 shrink-0 text-[var(--o-muted)]" weight="bold" />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="o-lead mt-6">{c.rivalWins.outro}</p>
            </div>
          </div>
        </Section>

        <BookingSteps c={c} />
        <ArticleFaq c={c} />
        <CompareLinks path={c.path} />
        <ArticleClose c={c} />
      </main>

      <SiteFooter />
    </OwnerPage>
  );
}
