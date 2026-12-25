import { CheckIcon as Check, GithubLogoIcon as GithubLogo } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { LandingThemeDefault } from '@/app/_landing/landing-theme';
import { OfferViewed } from '@/app/_landing/offer-viewed';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { PublicPage } from '@/components/PublicPage';
import { ThemeToggle } from '@/components/ThemeToggle';
import { BlurFade } from '@/components/ui/blur-fade';
import { Button } from '@/components/ui/button';
import { LANDING } from '@/lib/landing-copy';

// The home page, written for owners of teams under 10 who want their busywork done (docs/POSITIONING.md).
// One ask on the whole page: Book a call. Every button is the same booking dialog, tagged with where it
// sits so book_call_clicked says which one works; the 14-day offer sends offer_viewed (landing-events).

const WRAP = 'mx-auto w-full max-w-[100rem] px-4 sm:px-6';

function Nav() {
  return (
    <header className="og-site-header sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
      <div className={`${WRAP} flex h-14 items-center justify-between gap-2`}>
        <div className="flex min-w-0 shrink items-center gap-2">
          <Image src="/logo.png" alt="" width={24} height={24} priority />
          <span className="truncate text-sm font-medium text-foreground">{LANDING.product}</span>
        </div>
        <nav className="hidden items-center gap-1 md:flex">
          {LANDING.nav.map((n) => (
            <Button key={n.href} asChild variant="ghost" size="sm">
              <a href={n.href}>{n.label}</a>
            </Button>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <ThemeToggle />
          <BookCallDialog label={LANDING.cta} variant="default" size="sm" className="" track="nav" />
        </div>
      </div>
    </header>
  );
}

function Section({
  id,
  tint,
  children,
}: Readonly<{ id?: string; tint?: boolean; children: ReactNode }>) {
  return (
    <section id={id} className={`relative scroll-mt-14 border-b border-border ${tint ? 'bg-card/40' : ''}`}>
      <div className={`${WRAP} py-16 sm:py-24`}>{children}</div>
    </section>
  );
}

function Heading({ children, intro }: Readonly<{ children: ReactNode; intro?: string }>) {
  return (
    <BlurFade inView>
      <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
        {children}
      </h2>
      {intro ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>
      ) : null}
    </BlurFade>
  );
}

export default function LandingPage() {
  const c = LANDING;
  return (
    <PublicPage>
      <LandingThemeDefault />
      <Nav />

      {/* ── Hero: the promise, the offer, one button. The right column shows what "describe it" means. */}
      <section id="hero" className="relative border-b border-border">
        <div className={`${WRAP} grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16`}>
          <div>
            <BlurFade delay={0.05} inView>
              <p className="text-sm font-medium text-primary">{c.hero.forWho}</p>
            </BlurFade>
            <BlurFade delay={0.1} inView>
              <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl xl:text-7xl">
                {c.hero.headline}
              </h1>
            </BlurFade>
            <BlurFade delay={0.18} inView>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{c.hero.supporting}</p>
            </BlurFade>
            <BlurFade delay={0.24} inView>
              <OfferViewed position="hero" className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <BookCallDialog
                  label={c.cta}
                  variant="default"
                  size="lg"
                  className="w-full sm:w-auto"
                  autoOpenParam="book"
                  track="hero"
                />
                <p className="max-w-md text-sm leading-relaxed text-foreground">{c.hero.offer}</p>
              </OfferViewed>
            </BlurFade>
          </div>
          <BlurFade delay={0.3} inView>
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <p className="text-sm text-muted-foreground">{c.hero.examplesLabel}</p>
              <ul className="mt-4 grid gap-3">
                {c.hero.examples.map((e) => (
                  <li
                    key={e}
                    className="rounded-xl border border-border bg-background px-4 py-3 text-base leading-snug text-foreground"
                  >
                    “{e}”
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── Who it's for, and the problem in their words ───────────────────────────────────────────── */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Heading intro={c.who.body}>{c.who.heading}</Heading>
          <BlurFade delay={0.1} inView>
            <p className="text-sm text-muted-foreground">{c.who.quotesLabel}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {c.who.quotes.map((q) => (
                <li key={q} className="rounded-2xl border border-border bg-card p-5 text-base leading-relaxed text-foreground">
                  “{q}”
                </li>
              ))}
            </ul>
          </BlurFade>
        </div>
      </Section>

      {/* ── The four reasons ───────────────────────────────────────────────────────────────────────── */}
      <Section tint>
        <Heading>{c.reasons.heading}</Heading>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {c.reasons.items.map((r, i) => (
            <BlurFade key={r.name} delay={0.06 * i} inView>
              <div className="h-full rounded-2xl border border-border bg-background p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-foreground">{r.name}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            </BlurFade>
          ))}
        </div>
      </Section>

      {/* ── The 14-day offer: the main ask ─────────────────────────────────────────────────────────── */}
      <Section id="offer">
        <OfferViewed position="lower">
          <div className="rounded-3xl border border-primary/40 bg-primary/5 p-6 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div>
                <h2 className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                  {c.offer.heading}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {c.offer.body}
                </p>
                <BookCallDialog label={c.cta} variant="default" size="lg" className="mt-8 w-full sm:w-auto" track="offer" />
              </div>
              <ol className="grid gap-4">
                {c.offer.steps.map((s, i) => (
                  <li key={s.name} className="flex gap-4 rounded-2xl border border-border bg-background p-5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-base font-semibold text-foreground">{s.name}</span>
                      <span className="mt-1 block text-base leading-relaxed text-muted-foreground">{s.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </OfferViewed>
      </Section>

      {/* ── Price ──────────────────────────────────────────────────────────────────────────────────── */}
      <Section id="price" tint>
        <Heading intro={c.price.intro}>{c.price.heading}</Heading>
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <BlurFade inView>
            <div className="flex h-full flex-col rounded-2xl border border-primary/50 bg-background p-6 sm:p-8">
              <p className="text-base font-semibold text-foreground">{c.price.managed.name}</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight text-foreground">{c.price.managed.price}</span>
                <span className="text-base text-muted-foreground">{c.price.managed.suffix}</span>
              </p>
              <p className="mt-3 text-base text-muted-foreground">{c.price.managed.description}</p>
              <ul className="mt-6 grid flex-1 gap-3 sm:grid-cols-2">
                {c.price.managed.features.map((f) => (
                  <li key={f} className="flex gap-2 text-base text-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-primary" weight="bold" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <BookCallDialog label={c.cta} variant="default" size="lg" className="w-full sm:w-auto" track="pricing" />
                <p className="text-sm text-muted-foreground">{c.price.note}</p>
              </div>
            </div>
          </BlurFade>
          <BlurFade delay={0.08} inView>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-background p-6 sm:p-8">
              <p className="text-base font-semibold text-foreground">{c.price.selfInstall.name}</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight text-foreground">{c.price.selfInstall.price}</span>
                <span className="text-base text-muted-foreground">{c.price.selfInstall.suffix}</span>
              </p>
              <p className="mt-3 text-base text-muted-foreground">{c.price.selfInstall.description}</p>
              <ul className="mt-6 grid flex-1 gap-3">
                {c.price.selfInstall.features.map((f) => (
                  <li key={f} className="flex gap-2 text-base text-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-muted-foreground" weight="bold" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={c.links.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                <GithubLogo className="size-4" />
                {c.price.selfInstall.link}
              </a>
            </div>
          </BlurFade>
        </div>
      </Section>

      {/* ── Questions (the objections) ─────────────────────────────────────────────────────────────── */}
      <Section id="questions">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <Heading>{c.questions.heading}</Heading>
            <BlurFade delay={0.1} inView>
              <div className="mt-8 rounded-2xl border border-border bg-card p-6">
                <p className="text-lg font-semibold text-foreground">{c.questions.asideHeading}</p>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{c.questions.asideBody}</p>
                <BookCallDialog label={c.cta} variant="default" size="default" className="mt-5" track="faq" />
              </div>
            </BlurFade>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {c.questions.items.map((it, i) => (
              <BlurFade key={it.q} delay={0.04 * i} inView>
                <div className="h-full rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-foreground">{it.q}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{it.a}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Closing ask ────────────────────────────────────────────────────────────────────────────── */}
      <Section tint>
        <BlurFade inView>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                {c.footer.ctaHeading}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {c.footer.ctaBody}
              </p>
            </div>
            <BookCallDialog label={c.cta} variant="default" size="lg" className="w-full sm:w-auto" track="footer" />
          </div>
        </BlurFade>
      </Section>

      <footer className="bg-background">
        <div className={`${WRAP} flex flex-col items-center justify-between gap-2 py-8 text-xs text-muted-foreground sm:flex-row`}>
          <span>
            {c.footer.legal[0]} · {c.footer.legal[1]}
          </span>
          <span>{c.footer.companyDescription}</span>
        </div>
      </footer>
    </PublicPage>
  );
}
