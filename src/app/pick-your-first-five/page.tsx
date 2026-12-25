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
import { PublicPage } from '@/components/PublicPage';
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
    <PublicPage>
      <LandingThemeDefault />
      <ArticleJsonLd c={c} />
      <SiteNav links={NAV} />

      <main>
        {/* ── The answer, first. Beside it, how to tell a good first pick. */}
        <AnswerHero
          c={c}
          aside={
            <div className="rounded-2xl border border-primary/50 bg-card p-6 sm:p-8">
              <p className="text-base font-semibold text-foreground">{c.goodPick.heading}</p>
              <ul className="mt-5 grid gap-3">
                {c.goodPick.items.map((f) => (
                  <li key={f} className="flex gap-2 text-base text-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-primary" weight="bold" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
                {c.goodPick.note}
              </p>
            </div>
          }
        />

        {/* ── The menu: one row per kind of business, its chores beside it ───────────────────────── */}
        <Section id="chores" tint>
          <Heading intro={c.menu.intro}>{c.menu.heading}</Heading>
          <nav
            aria-label="Kinds of business"
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm"
          >
            {c.menu.groups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                {g.name}
              </a>
            ))}
          </nav>

          <div className="mt-10 rounded-2xl border border-border bg-background">
            {c.menu.groups.map((g) => (
              <div
                key={g.id}
                id={g.id}
                className="grid scroll-mt-20 gap-4 border-b border-border p-5 last:border-0 sm:p-8 lg:grid-cols-[1fr_2.2fr] lg:gap-12"
              >
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{g.name}</h3>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">{g.who}</p>
                </div>
                <ul className="grid gap-x-10 gap-y-3 md:grid-cols-2">
                  {g.chores.map((chore) => (
                    <li
                      key={chore}
                      className="border-l-2 border-primary/60 pl-3 text-base leading-relaxed text-foreground"
                    >
                      {chore}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-foreground">{c.menu.own}</p>
        </Section>

        <BookingSteps c={c} />
        <ArticleFaq c={c} />
        <ArticleClose c={c} />
      </main>

      <SiteFooter />
    </PublicPage>
  );
}
