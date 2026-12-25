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
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { PublicPage } from '@/components/PublicPage';
import { BlurFade } from '@/components/ui/blur-fade';
import { LANDING } from '@/lib/landing-copy';
import { VS_LINDY } from '@/lib/vs-lindy-copy';

// "OGAC vs Lindy": a comparison page for owners already shopping Lindy. Answer first with
// a five-person month beside it, then the side-by-side table (Lindy's figures linked to its pricing
// page), what the difference means, when Lindy is the better pick, what happens when you book and the
// FAQ (also FAQPage JSON-LD from the same items). Same shell, buttons and tracking as the home page:
// every button is Book a call and sends book_call_clicked with where it sits; offers send offer_viewed.

const c = VS_LINDY;

export const metadata: Metadata = articleMetadata(c);

const NAV = [
  { label: 'Compare', href: '#compare' },
  { label: 'When Lindy fits', href: '#lindy' },
  { label: 'Questions', href: '#questions' },
];

export default function VsLindyPage() {
  const [ourCol, lindyCol] = c.compare.columns.slice(1);
  return (
    <PublicPage>
      <LandingThemeDefault />
      <ArticleJsonLd c={c} />
      <SiteNav links={NAV} />

      <main>
        {/* ── The answer, first, with what a five-person team pays on each beside it ─────────────── */}
        <AnswerHero
          c={c}
          aside={
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <p className="text-base font-semibold text-foreground">{c.month.heading}</p>
              <div className="mt-6 grid gap-4">
                {[c.month.ours, c.month.lindy].map((m, i) => (
                  <div
                    key={m.label}
                    className={`rounded-xl p-4 sm:p-5 ${i === 0 ? 'border border-primary/50 bg-primary/5' : 'border border-border bg-background'}`}
                  >
                    <p className="text-sm font-medium text-muted-foreground">{m.label}</p>
                    <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                      <span
                        className={`text-4xl font-semibold tracking-tight ${i === 0 ? 'text-foreground' : 'text-muted-foreground'}`}
                      >
                        {m.price}
                      </span>
                      <span className="text-sm text-muted-foreground">{c.month.suffix}</span>
                    </p>
                    <p
                      className={`mt-2 text-sm ${i === 0 ? 'text-primary' : 'text-muted-foreground'}`}
                    >
                      {m.note}
                    </p>
                  </div>
                ))}
              </div>
              <a
                href={c.compare.source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                {c.compare.source.label}
              </a>
            </div>
          }
        />

        {/* ── Side by side ─────────────────────────────────────────────────────────────────────────── */}
        <Section id="compare" tint>
          <Heading intro={c.compare.intro}>{c.compare.heading}</Heading>

          {/* Wide screens: one table, topic down the side. */}
          <BlurFade delay={0.08} inView>
            <div className="mt-10 hidden overflow-x-auto rounded-2xl border border-border bg-background md:block">
              <table className="w-full table-fixed text-left text-base">
                <colgroup>
                  <col className="w-[20%]" />
                  <col className="w-[40%]" />
                  <col className="w-[40%]" />
                </colgroup>
                <thead>
                  <tr className="border-b border-border text-sm">
                    <th scope="col" className="px-6 py-4 font-medium text-muted-foreground">
                      <span className="sr-only">Topic</span>
                    </th>
                    <th
                      scope="col"
                      className="bg-primary/5 px-6 py-4 font-semibold text-foreground"
                    >
                      {ourCol}
                    </th>
                    <th scope="col" className="px-6 py-4 font-semibold text-foreground">
                      {lindyCol}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {c.compare.rows.map((r) => (
                    <tr key={r.topic} className="border-b border-border last:border-0">
                      <th scope="row" className="px-6 py-5 align-top font-semibold text-foreground">
                        {r.topic}
                      </th>
                      <td className="bg-primary/5 px-6 py-5 align-top text-foreground">{r.ours}</td>
                      <td className="px-6 py-5 align-top text-muted-foreground">{r.lindy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </BlurFade>

          {/* Phones: one card per topic, ours on top. */}
          <div className="mt-8 grid gap-3 md:hidden">
            {c.compare.rows.map((r) => (
              <div key={r.topic} className="rounded-2xl border border-border bg-background p-5">
                <p className="text-base font-semibold text-foreground">{r.topic}</p>
                <p className="mt-3 text-xs font-medium text-primary">{ourCol}</p>
                <p className="mt-1 text-base text-foreground">{r.ours}</p>
                <p className="mt-3 text-xs font-medium text-muted-foreground">{lindyCol}</p>
                <p className="mt-1 text-sm text-muted-foreground">{r.lindy}</p>
              </div>
            ))}
          </div>

          <BlurFade delay={0.1} inView>
            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <div className="grid gap-2 text-sm text-muted-foreground">
                <p>
                  {c.compare.sourceLead}{' '}
                  <a
                    href={c.compare.source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    {c.compare.source.label}
                  </a>
                  .
                </p>
                <Link
                  href={c.compare.more.href}
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  {c.compare.more.label}
                </Link>
              </div>
              <BookCallDialog
                label={LANDING.cta}
                variant="default"
                size="lg"
                className="w-full shrink-0 sm:w-auto"
                track="pricing"
              />
            </div>
          </BlurFade>
        </Section>

        {/* ── What the difference means for your week ──────────────────────────────────────────────── */}
        <Section>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <Heading>{c.why.heading}</Heading>
            <div className="grid gap-8">
              {c.why.points.map((p, i) => (
                <BlurFade key={p.name} delay={0.06 * i} inView>
                  <h3 className="text-xl font-semibold text-foreground">{p.name}</h3>
                  <p className="mt-2 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </BlurFade>
              ))}
            </div>
          </div>
        </Section>

        {/* ── When Lindy is the better pick ────────────────────────────────────────────────────────── */}
        <Section id="lindy" tint>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <Heading intro={c.lindyWins.intro}>{c.lindyWins.heading}</Heading>
            <BlurFade delay={0.1} inView>
              <ul className="grid gap-4">
                {c.lindyWins.items.map((it) => (
                  <li key={it} className="flex gap-3 text-lg leading-relaxed text-foreground">
                    <Check className="mt-1.5 size-4 shrink-0 text-muted-foreground" weight="bold" />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-2xl border-t border-border pt-6 text-lg leading-relaxed text-foreground">
                {c.lindyWins.outro}
              </p>
            </BlurFade>
          </div>
        </Section>
        <BookingSteps c={c} />
        <ArticleFaq c={c} />
        <ArticleClose c={c} />
      </main>

      <SiteFooter />
    </PublicPage>
  );
}
