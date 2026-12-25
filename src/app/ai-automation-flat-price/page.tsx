import { CheckIcon as Check } from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import {
  AnswerHero,
  ArticleClose,
  ArticleFaq,
  ArticleJsonLd,
  articleMetadata,
  BookingSteps,
} from '@/app/_landing/article-parts';
import { LandingThemeDefault } from '@/app/_landing/landing-theme';
import { Heading, PAGE_CTA, Section, SiteFooter, SiteNav } from '@/app/_landing/site-shell';
import { SpotDrawing } from '@/app/_landing/spot';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { OwnerPage } from '@/components/OwnerPage';
import { FLAT_PRICE } from '@/lib/flat-price-copy';
import { LANDING } from '@/lib/landing-copy';
import { REASON_SPOTS } from '@/lib/landing-visuals';

// "AI automation built and run for one monthly fee" (the URL keeps its old name): a search page for
// owners comparing automation prices. The answer as a headline beside the price, then the cost
// comparison (the proof), then what happens when you book, then the FAQ (also FAQPage JSON-LD from the
// same items), with the case for one fee folded in as its first question. The shared article parts carry the buttons and tracking:
// every button is Book a call and sends book_call_clicked with where it sits; the hero and the steps
// send offer_viewed.

const c = FLAT_PRICE;

export const metadata: Metadata = articleMetadata(c);

const NAV = [
  { label: 'Compare', href: '#compare' },
  { label: 'How it works', href: '#how' },
  { label: 'Questions', href: '#questions' },
];

export default function FlatPricePage() {
  const ours = c.compare.rows.find((r) => 'ours' in r && r.ours);
  const rivals = c.compare.rows.filter((r) => !('ours' in r && r.ours));
  return (
    <OwnerPage>
      <LandingThemeDefault />
      <ArticleJsonLd c={c} />
      <SiteNav links={NAV} />

      <main>
        {/* ── The answer as a headline, the one button, and the price at a glance beside its drawing. */}
        <AnswerHero
          c={c}
          aside={
            <div className="o-card grid gap-6 p-6 sm:grid-cols-[1fr_160px] sm:items-center sm:p-8 lg:grid-cols-1 xl:grid-cols-[1fr_160px]">
              <div>
                <p className="flex items-baseline gap-2">
                  <span className="o-display tabular-nums">{LANDING.price.managed.price}</span>
                  <span className="o-body o-muted">{LANDING.price.managed.suffix}</span>
                </p>
                <ul className="mt-6 grid gap-3">
                  {c.covers.items.map((f) => (
                    <li key={f} className="o-body flex gap-2">
                      <Check className="mt-1 size-4 shrink-0 text-[var(--o-muted)]" weight="bold" />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="o-read o-muted mt-4">{c.covers.ai}</p>
              </div>
              <SpotDrawing
                spot={REASON_SPOTS[1]}
                className="mx-auto w-40 sm:w-full"
                sizes="160px"
              />
            </div>
          }
        />

        {/* ── The cost comparison: the proof. Each rival price links to its own pricing page. */}
        <Section id="compare">
          <Heading>{c.compare.heading}</Heading>

          {/* Wide screens: one table on one raised surface; our row is the inset tone, rows part by space. */}
          <div className="o-card mt-8 hidden overflow-x-auto p-2 md:block">
            <table className="o-body w-full border-separate border-spacing-0 text-left">
              <thead>
                <tr className="o-small o-muted">
                  {c.compare.columns.slice(0, 3).map((col) => (
                    <th key={col} scope="col" className="px-6 py-4 font-normal">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map((r) => {
                  const isOurs = 'ours' in r && r.ours;
                  const cell = `px-6 py-4 align-top ${isOurs ? 'bg-[var(--o-inset)] first:rounded-l-lg last:rounded-r-lg' : ''}`;
                  return (
                    <tr key={r.tool}>
                      <th scope="row" className={`${cell} font-medium`}>
                        {'source' in r && r.source ? (
                          <a
                            href={r.source.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline-offset-4 hover:underline"
                          >
                            {r.tool}
                          </a>
                        ) : (
                          r.tool
                        )}
                      </th>
                      <td className={`${cell} ${isOurs ? 'font-medium' : ''}`}>{r.pays}</td>
                      <td className={`${cell} o-muted`}>{r.more}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Phones: one line per tool, ours first on the raised surface. */}
          <ul className="mt-8 grid gap-2 md:hidden">
            {ours ? (
              <li className="o-card o-body p-4">
                <span className="block font-medium">{ours.tool}</span>
                <span className="block">{ours.pays}</span>
              </li>
            ) : null}
            {rivals.map((r) => (
              <li key={r.tool} className="o-inset o-body p-4">
                {'source' in r && r.source ? (
                  <a
                    href={r.source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
                  >
                    {r.tool}
                  </a>
                ) : (
                  <span className="block font-medium">{r.tool}</span>
                )}
                <span className="o-muted block">{r.pays}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <p className="o-lead max-w-[56ch]">{c.compare.takeaway}</p>
            <BookCallDialog
              label={LANDING.cta}
              variant="default"
              size="lg"
              className={`${PAGE_CTA} shrink-0`}
              track="pricing"
            />
          </div>
        </Section>

        <BookingSteps c={c} />
        <ArticleFaq c={c} lead={[{ q: c.why.heading, a: c.why.paragraphs.join(' ') }]} />
        <ArticleClose c={c} />
      </main>

      <SiteFooter />
    </OwnerPage>
  );
}
