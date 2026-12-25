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
import { Heading, Section, SiteFooter, SiteNav } from '@/app/_landing/site-shell';
import { OwnerPage } from '@/components/OwnerPage';
import { FIRST_FIVE } from '@/lib/first-five-copy';

// "Pick your first five": the 14-day offer's menu. Real busywork, grouped by the kinds of business we
// serve, so an owner books the call with five chores in mind. Answer first, then the menu, then what
// happens when you book, then the FAQ (also FAQPage JSON-LD from the same items). The shared article
// parts carry the buttons and tracking: every button is Book a call and sends book_call_clicked with
// where it sits; the hero and the steps send offer_viewed. No forms: the picking happens on the call.

const c = FIRST_FIVE;

export const metadata: Metadata = articleMetadata(c);

const NAV = [
  { label: 'The chores', href: '#chores' },
  { label: 'How it works', href: '#how' },
  { label: 'Questions', href: '#questions' },
];

export default function FirstFivePage() {
  return (
    <OwnerPage>
      <LandingThemeDefault />
      <ArticleJsonLd c={c} />
      <SiteNav links={NAV} />

      <main>
        {/* ── The answer, first. Beside it, how to tell a good first pick. */}
        <AnswerHero
          c={c}
          aside={
            <div className="o-card p-6 sm:p-8">
              <p className="o-lead font-medium">{c.goodPick.heading}</p>
              <ul className="mt-6 grid gap-3">
                {c.goodPick.items.map((f) => (
                  <li key={f} className="o-body flex gap-2">
                    <Check className="mt-1 size-4 shrink-0 text-[var(--o-muted)]" weight="bold" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="o-read o-muted mt-6">{c.goodPick.note}</p>
            </div>
          }
        />

        {/* ── The menu: one card per kind of business, its chores as short rows. The kinds jump list
            scrolls sideways on phones, so the menu starts on the first scroll, not after a wall of links. */}
        <Section id="chores">
          <Heading>{c.menu.heading}</Heading>
          <nav
            aria-label="Kinds of business"
            className="-mx-4 mt-6 flex min-w-0 gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {c.menu.groups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="o-inset o-read inline-flex min-h-11 shrink-0 items-center px-4 hover:text-[var(--o-text)]"
              >
                {g.name}
              </a>
            ))}
          </nav>

          <div className="mt-8 grid gap-4">
            {c.menu.groups.map((g) => (
              <div
                key={g.id}
                id={g.id}
                className="o-card grid scroll-mt-20 gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-8"
              >
                <div className="lg:col-span-4">
                  <h3 className="o-lead font-medium">{g.name}</h3>
                  <p className="o-read o-muted mt-2">{g.who}</p>
                </div>
                <ul className="grid gap-2 md:grid-cols-2 lg:col-span-8">
                  {g.chores.map((chore) => (
                    <li key={chore} className="o-inset o-read px-4 py-3">
                      {chore}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="o-lead mt-8 max-w-[56ch]">{c.menu.own}</p>
        </Section>

        <BookingSteps c={c} />
        <ArticleFaq c={c} />
        <ArticleClose c={c} />
      </main>

      <SiteFooter />
    </OwnerPage>
  );
}
