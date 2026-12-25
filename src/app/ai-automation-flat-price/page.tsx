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
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { PublicPage } from '@/components/PublicPage';
import { BlurFade } from '@/components/ui/blur-fade';
import { FLAT_PRICE } from '@/lib/flat-price-copy';
import { LANDING } from '@/lib/landing-copy';

// "AI automation for one flat monthly price, no credits": a search page for owners tired of credit and
// task billing. Answer first, then what happens when you book, then the FAQ (also FAQPage JSON-LD from
// the same items). The shared article parts carry the buttons and tracking: every button is Book a call
// and sends book_call_clicked with where it sits; the hero and the steps send offer_viewed.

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
    <PublicPage>
      <LandingThemeDefault />
      <ArticleJsonLd c={c} />
      <SiteNav links={NAV} />

      <main>
        {/* ── The answer, first. The price card beside it is the whole offer at a glance. */}
        <AnswerHero
          c={c}
          aside={
            <div className="rounded-2xl border border-primary/50 bg-card p-6 sm:p-8">
              <p className="text-base font-semibold text-foreground">{c.covers.heading}</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight text-foreground">{LANDING.price.managed.price}</span>
                <span className="text-base text-muted-foreground">{LANDING.price.managed.suffix}</span>
              </p>
              <ul className="mt-6 grid gap-3">
                {c.covers.items.map((f) => (
                  <li key={f} className="flex gap-2 text-base text-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-primary" weight="bold" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">{c.covers.selfInstall}</p>
            </div>
          }
        />

        {/* ── Why flat beats credits, in the owner's terms ─────────────────────────────────────────── */}
        <Section>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <Heading>{c.why.heading}</Heading>
            <BlurFade delay={0.1} inView>
              <div className="grid gap-5">
                {c.why.paragraphs.map((p) => (
                  <p key={p} className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            </BlurFade>
          </div>
        </Section>

        {/* ── The cost comparison, each rival price linked to its own pricing page ─────────────────── */}
        <Section id="compare" tint>
          <Heading intro={c.compare.intro}>{c.compare.heading}</Heading>

          {/* Wide screens: one table. */}
          <BlurFade delay={0.08} inView>
            <div className="mt-10 hidden overflow-x-auto rounded-2xl border border-border bg-background md:block">
              <table className="w-full text-left text-base">
                <thead>
                  <tr className="border-b border-border text-sm text-muted-foreground">
                    {c.compare.columns.map((col) => (
                      <th key={col} scope="col" className="px-6 py-4 font-medium">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.compare.rows.map((r) => {
                    const isOurs = 'ours' in r && r.ours;
                    return (
                      <tr key={r.tool} className={`border-b border-border last:border-0 ${isOurs ? 'bg-primary/5' : ''}`}>
                        <th scope="row" className="px-6 py-5 align-top font-semibold text-foreground">
                          {r.tool}
                          {'source' in r && r.source ? (
                            <a
                              href={r.source.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1 block text-xs font-normal text-muted-foreground underline underline-offset-4 hover:text-foreground"
                            >
                              {r.source.label}
                            </a>
                          ) : null}
                        </th>
                        <td className={`px-6 py-5 align-top ${isOurs ? 'font-semibold text-foreground' : 'text-foreground'}`}>{r.pays}</td>
                        <td className="px-6 py-5 align-top text-muted-foreground">{r.more}</td>
                        <td className={`px-6 py-5 align-top ${isOurs ? 'text-primary' : 'text-muted-foreground'}`}>{r.builtForYou}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </BlurFade>

          {/* Phones: ours first as the anchor, then one compact card per rival. */}
          <div className="mt-8 grid gap-3 md:hidden">
            {ours ? (
              <div className="rounded-2xl border border-primary/50 bg-primary/5 p-5">
                <p className="text-base font-semibold text-foreground">{ours.tool}</p>
                <p className="mt-1 text-base font-semibold text-foreground">{ours.pays}</p>
                <p className="mt-2 text-sm text-muted-foreground">{ours.more}</p>
                <p className="mt-1 text-sm text-primary">{ours.builtForYou}</p>
              </div>
            ) : null}
            {rivals.map((r) => (
              <div key={r.tool} className="rounded-2xl border border-border bg-background p-5">
                <p className="text-base font-semibold text-foreground">{r.tool}</p>
                <p className="mt-1 text-base text-foreground">{r.pays}</p>
                <p className="mt-2 text-sm text-muted-foreground">{r.more}</p>
                {'source' in r && r.source ? (
                  <a
                    href={r.source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs text-muted-foreground underline underline-offset-4"
                  >
                    {r.source.label}
                  </a>
                ) : null}
              </div>
            ))}
          </div>

          <BlurFade delay={0.1} inView>
            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <p className="max-w-3xl text-lg leading-relaxed text-foreground">{c.compare.takeaway}</p>
              <BookCallDialog label={LANDING.cta} variant="default" size="lg" className="w-full shrink-0 sm:w-auto" track="pricing" />
            </div>
          </BlurFade>
        </Section>

        <BookingSteps c={c} />
        <ArticleFaq c={c} />
        <ArticleClose c={c} />
      </main>

      <SiteFooter />
    </PublicPage>
  );
}
