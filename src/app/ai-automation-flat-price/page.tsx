import { CheckIcon as Check } from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingThemeDefault } from '@/app/_landing/landing-theme';
import { OfferViewed } from '@/app/_landing/offer-viewed';
import { Heading, Section, SiteFooter, SiteNav, WRAP } from '@/app/_landing/site-shell';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { PublicPage } from '@/components/PublicPage';
import { BlurFade } from '@/components/ui/blur-fade';
import { articleJsonLd, FLAT_PRICE, faqJsonLd, jsonLdScript } from '@/lib/flat-price-copy';
import { LANDING } from '@/lib/landing-copy';
import { absoluteUrl, OG_IMAGE } from '@/lib/site-meta';

// "AI automation for one flat monthly price, no credits": a search page for owners tired of credit and
// task billing. Answer first, then what happens when you book, then the FAQ (also FAQPage JSON-LD from
// the same items). Same shell, buttons and tracking as the home page: every button is Book a call and
// sends book_call_clicked with where it sits; the steps send offer_viewed.

const c = FLAT_PRICE;
const CANONICAL = absoluteUrl(c.path);

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: c.meta.title,
    description: c.meta.description,
    url: CANONICAL,
    siteName: 'Off Grid AI',
    type: 'article',
    images: [{ ...OG_IMAGE, alt: c.meta.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: c.meta.title,
    description: c.meta.description,
    images: [{ ...OG_IMAGE, alt: c.meta.title }],
  },
};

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(articleJsonLd(c)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(c.faq.items)) }} />
      <SiteNav links={NAV} />

      <main>
        {/* ── The answer, first. The price card beside it is the whole offer at a glance. */}
        <section id="hero" className="relative border-b border-border">
          <div className={`${WRAP} grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:gap-16`}>
            <div>
              <BlurFade delay={0.05} inView>
                <p className="text-sm font-medium text-primary">{c.hero.forWho}</p>
              </BlurFade>
              <BlurFade delay={0.1} inView>
                <h1 className="mt-4 text-[2.25rem] font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl xl:text-6xl">
                  {c.hero.headline}
                </h1>
              </BlurFade>
              <BlurFade delay={0.18} inView>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{c.hero.answer}</p>
              </BlurFade>
              <BlurFade delay={0.24} inView>
                <OfferViewed position="hero" className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                  <BookCallDialog label={LANDING.cta} variant="default" size="lg" className="w-full sm:w-auto" track="hero" />
                  <p className="max-w-sm text-sm leading-relaxed text-foreground">{c.hero.offer}</p>
                </OfferViewed>
              </BlurFade>
            </div>
            <BlurFade delay={0.3} inView>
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
            </BlurFade>
          </div>
        </section>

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

        {/* ── What happens when you book: the 14-day offer as three steps ──────────────────────────── */}
        <Section id="how">
          <OfferViewed position="lower">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
              <div>
                <Heading intro={c.happens.intro}>{c.happens.heading}</Heading>
                <BookCallDialog label={LANDING.cta} variant="default" size="lg" className="mt-8 w-full sm:w-auto" track="offer" />
              </div>
              <ol className="grid gap-4">
                {c.happens.steps.map((s, i) => (
                  <li key={s.name} className="flex gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-lg font-semibold text-foreground">{s.name}</span>
                      <span className="mt-1 block text-base leading-relaxed text-muted-foreground">{s.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </OfferViewed>
        </Section>

        {/* ── FAQ (mirrored as FAQPage JSON-LD above) ──────────────────────────────────────────────── */}
        <Section id="questions" tint>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div>
              <Heading>{c.faq.heading}</Heading>
              <BlurFade delay={0.1} inView>
                <div className="mt-8 rounded-2xl border border-border bg-background p-6">
                  <p className="text-lg font-semibold text-foreground">{LANDING.questions.asideHeading}</p>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{LANDING.questions.asideBody}</p>
                  <BookCallDialog label={LANDING.cta} variant="default" size="default" className="mt-5" track="faq" />
                </div>
              </BlurFade>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {c.faq.items.map((it, i) => (
                <BlurFade key={it.q} delay={0.04 * i} inView>
                  <div className="h-full rounded-2xl border border-border bg-background p-5 sm:p-6">
                    <h3 className="text-base font-semibold text-foreground">{it.q}</h3>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">{it.a}</p>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </Section>

        {/* ── Closing ask ──────────────────────────────────────────────────────────────────────────── */}
        <Section>
          <BlurFade inView>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                  {c.close.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{c.close.body}</p>
                <Link href="/" className="mt-4 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
                  {c.close.homeLink}
                </Link>
              </div>
              <BookCallDialog label={LANDING.cta} variant="default" size="lg" className="w-full sm:w-auto" track="footer" />
            </div>
          </BlurFade>
        </Section>
      </main>

      <SiteFooter />
    </PublicPage>
  );
}
