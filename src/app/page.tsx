import {
  Brain,
  Cpu,
  GithubLogo,
  Path,
  SealCheck,
  ShieldCheck,
  Sparkle,
  Stack,
} from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { ControlPlaneStage } from '@/app/_landing/control-plane-stage';
import { LandingThemeDefault } from '@/app/_landing/landing-theme';
import { ProductTour } from '@/app/_landing/product-tour';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { PublicPage } from '@/components/PublicPage';
import { ThemeToggle } from '@/components/ThemeToggle';
import { AuroraText } from '@/components/ui/aurora-text';
import { BentoGrid, BentoTile } from '@/components/ui/bento-grid';
import { BlurFade } from '@/components/ui/blur-fade';
import { Button } from '@/components/ui/button';
import { DotPattern } from '@/components/ui/dot-pattern';
import { MagicCard } from '@/components/ui/magic-card';
import { NumberTicker } from '@/components/ui/number-ticker';
import { Spotlight } from '@/components/ui/spotlight';
import { LANDING } from '@/lib/landing-copy';
import type { TourShot } from '@/lib/landing-hero';

// Seven real surfaces from the running product — proof, not promise. Chat leads (the private
// assistant everyone uses), then plain-language authoring, then the governed path in order. Ids drive the ?shot= URL.
const SHOTS: TourShot[] = [
  {
    id: 'chat',
    src: '/tour/chat.jpg',
    alt: 'A private AI assistant answering a home-loan question from the lending policy, in rupees',
    label: 'Ask',
    caption: 'Ask anything and get the answer from your own policy. Nothing you type leaves the company.',
  },
  {
    id: 'studio',
    src: '/tour/apps.jpg',
    alt: 'Apps a business team built in plain language, with the decisions waiting for a person',
    label: 'Act',
    caption: 'A business team builds a governed app in plain language. No code.',
  },
  {
    id: 'route',
    src: '/tour/nodes.jpg',
    alt: 'The servers running your models: gateways, model servers and their routing',
    label: 'Route',
    caption: 'Many models, on your servers or in the cloud. Each one observed.',
  },
  {
    id: 'pipelines',
    src: '/tour/runtime-pipelines.jpg',
    alt: 'Pipelines: each use case bound to a gateway, a data ceiling, and its rules',
    label: 'Govern',
    caption: 'Bind the rules to a use case once. Everything inherits them.',
  },
  {
    id: 'watch',
    src: '/tour/quality-results.jpg',
    alt: 'Quality: every run scored against known-good answers, with the score history and any slip',
    label: 'Watch',
    caption: 'Every run scored against known-good answers. A slip caught as it starts.',
  },
  {
    id: 'oversee',
    src: '/tour/reviews.jpg',
    alt: 'The review queue: runs paused for a person to approve or reject',
    label: 'Review',
    caption: 'A run pauses for a person, then finishes on its own.',
  },
  {
    id: 'prove',
    src: '/tour/trust.jpg',
    alt: 'Trust and security: controls and their status, mapped to the frameworks a regulator asks for',
    label: 'Prove',
    caption: 'Controls mapped to the frameworks a regulator asks for.',
  },
];

const PILLAR_ICONS = [Cpu, Brain, Stack, ShieldCheck] as const;

// Resolve a copy link key to a real href.
function href(key: 'source' | 'docs' | 'email'): string {
  return LANDING.links[key];
}

function Nav() {
  return (
    <header className="og-site-header sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[100rem] items-center justify-between gap-2 px-4 sm:px-6">
        <div className="flex min-w-0 shrink items-center gap-2 sm:gap-2.5">
          <Image src="/logo.png" alt="Off Grid AI" width={24} height={24} priority />
          <span className="truncate text-sm font-medium text-foreground">Off Grid AI</span>
        </div>
        <nav className="hidden items-center gap-1 md:flex">
          {LANDING.nav.map((n) => (
            <Button key={n.href} asChild variant="ghost" size="sm">
              <a href={n.href}>{n.label}</a>
            </Button>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <a href={LANDING.links.source} target="_blank" rel="noopener noreferrer">
              <GithubLogo className="size-4" />
              <span className="hidden sm:inline">Source</span>
            </a>
          </Button>
          <BookCallDialog label="Book a call" variant="default" size="sm" className="" />
        </div>
      </div>
    </header>
  );
}

function SectionHead({
  number,
  kicker,
  heading,
  intro,
}: Readonly<{ number: string; kicker: string; heading: string; intro?: string }>) {
  return (
    <BlurFade inView>
      <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary">
        <span className="text-muted-foreground">{number}</span>
        {kicker}
      </p>
      <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {heading}
      </h2>
      {intro ? (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {intro}
        </p>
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

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      {/* The hero is sized to the screen, not to its copy: it fills the first fold minus a fixed
          9rem, so the top of the animation always peeks in below it as the cue to scroll, on any
          screen height. The header is 3.5rem (h-14). */}
      <section
        id="hero"
        className="relative flex overflow-hidden border-b border-border lg:min-h-[calc(100svh-3.5rem-9rem)]"
      >
        <Spotlight />
        <div className="relative z-10 mx-auto flex w-full max-w-[100rem] items-center px-4 pb-8 pt-12 sm:px-6 sm:pb-10 sm:pt-16 lg:py-16">
          {/* Headline left, the rest right. The animation needs the FULL container width below (it is
              a 1600x900 stage), so the copy above it has to be short — stacked in one column it was
              tall enough to push the animation off the fold, and left the right half empty besides.
              Both columns sit on the vertical centre of the fold. */}
          <div className="grid w-full items-center gap-x-12 gap-y-6 lg:grid-cols-2">
            <div>
              <BlurFade delay={0.05} inView>
                <span className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  <Sparkle className="size-3.5 text-primary" weight="fill" />
                  {c.hero.eyebrow} · source available
                </span>
              </BlurFade>
              <BlurFade delay={0.12} inView>
                <h1 className="mt-6 text-[2.1rem] font-semibold leading-[1.02] tracking-tight text-foreground sm:text-5xl lg:text-[3.6rem] xl:text-[4.4rem]">
                  Enable every person to operate with the{' '}
                  <AuroraText className="font-semibold">intelligence and capabilities</AuroraText>{' '}
                  of the entire enterprise.
                </h1>
              </BlurFade>
            </div>
            <div>
              <BlurFade delay={0.24} inView>
                <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {c.hero.supporting}
                </p>
              </BlurFade>
              <BlurFade delay={0.3} inView>
                {/* The offer is the promise the button keeps, so it outranks the supporting line above it. */}
                <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-foreground sm:text-lg">
                  {c.hero.offer}
                </p>
              </BlurFade>
              <BlurFade delay={0.36} inView>
                <div className="mt-7 flex flex-wrap gap-3">
                  <BookCallDialog
                    label={c.hero.cta}
                    variant="default"
                    size="lg"
                    className=""
                    autoOpenParam="book"
                    trackAs="hero"
                  />
                </div>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* The product, alive. Starts at container width and GROWS on scroll until it is pinned at the
          full viewport — the camera was authored for 1600x900, so more width means closer to native.
          Phones keep it contained and get a landscape full-screen button instead. 16.3s loop.

          ITS OWN SECTION, DELIBERATELY: the hero above carries `overflow-hidden` (it clips the
          Spotlight), and an overflow-clipping ANCESTOR silently disables `position: sticky` in its
          subtree. Inside the hero the stage grew correctly but never pinned — it just scrolled up off
          the screen while expanding. Nothing here may reintroduce overflow clipping. */}
      {/* ANCHOR: /#animation. The id makes it a valid target, but ControlPlaneStage re-targets the jump
          to the offset where the stage is exactly 100vw x 100vh — landing on the section top would open
          the link on the small contained stage, which is the opposite of what the link is for. */}
      <section id="animation" className="relative border-b border-border">
        <ControlPlaneStage />
      </section>

      {/* ── The four layers: Learn → Remember → Act → Control ─────────────── */}
      {/* Moved out of the hero's right column so the poster can sit there. Across the full width they
          also read better than a 2x2 stack squeezed into half the hero. */}
      <section className="relative border-b border-border bg-card/30">
        <div className="mx-auto max-w-[100rem] px-4 py-10 sm:px-6 sm:py-12">
          <BlurFade delay={0.1} inView>
            <ol className="og-rail grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.hero.layers.map((layer) => (
                <li key={layer.number} className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs text-primary">{layer.number}</span>
                    <span className="text-sm font-semibold text-foreground">{layer.name}</span>
                  </div>
                  <ul className="mt-3 grid gap-1.5">
                    {layer.points.map((p) => (
                      <li key={p} className="text-xs leading-relaxed text-muted-foreground">
                        {p}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </BlurFade>
        </div>
      </section>

      {/* ── Product tour (the whole product, live) ─────────────────────────── */}
      <section className="relative border-b border-border bg-card/40">
        <div className="mx-auto max-w-[100rem] px-4 pb-16 pt-6 sm:px-6 sm:pb-20">
          <Suspense fallback={null}>
            <ProductTour shots={SHOTS} />
          </Suspense>
        </div>
      </section>

      {/* ── 01 Overview ────────────────────────────────────────────────────── */}
      <section id="overview" className="relative border-b border-border">
        <div className="mx-auto max-w-[100rem] px-4 py-16 sm:px-6 sm:py-20">
          <SectionHead
            number={c.overview.number}
            kicker={c.overview.kicker}
            heading={c.overview.heading}
            intro={c.overview.body}
          />
          <BlurFade delay={0.12} inView>
            <div className="og-rail mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.overview.steps.map((s) => (
                <div key={s.number} className="rounded-2xl border border-border bg-card p-5">
                  <span className="font-mono text-xs text-primary">{s.number}</span>
                  <h3 className="mt-2 text-sm font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </BlurFade>
          <BlurFade delay={0.2} inView>
            <div className="og-rail mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.overview.pillars.map((p, i) => {
                const Icon = PILLAR_ICONS[i] ?? Cpu;
                return (
                  <div
                    key={p.label}
                    className="rounded-2xl border border-primary/30 bg-primary/5 p-5"
                  >
                    <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-primary">
                      <Icon className="size-4" weight="bold" />
                    </span>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {p.label} · {p.name}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                      {p.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── 02 Capabilities ────────────────────────────────────────────────── */}
      <section id="capabilities" className="relative border-b border-border bg-card/40">
        <div className="mx-auto max-w-[100rem] px-4 py-16 sm:px-6 sm:py-20">
          <SectionHead
            number={c.capabilities.number}
            kicker={c.capabilities.kicker}
            heading={c.capabilities.heading}
            intro={c.capabilities.intro}
          />
          <BlurFade delay={0.1} inView>
            <BentoGrid className="og-rail-lg mt-10">
              {c.capabilities.items.map((it, i) => (
                <BentoTile
                  key={it.number}
                  icon={PILLAR_ICONS[i] ?? Cpu}
                  title={`${it.number} · ${it.name}`}
                  body={it.summary}
                />
              ))}
            </BentoGrid>
          </BlurFade>
        </div>
      </section>

      {/* ── 03 Numbers ─────────────────────────────────────────────────────── */}
      <section id="numbers" className="relative overflow-hidden border-b border-border">
        <DotPattern
          width={22}
          height={22}
          className="[mask-image:radial-gradient(60rem_circle_at_center,white,transparent)] opacity-60"
        />
        <div className="relative mx-auto max-w-[100rem] px-4 py-16 sm:px-6 sm:py-20">
          <SectionHead
            number={c.numbers.number}
            kicker={c.numbers.kicker}
            heading={c.numbers.heading}
            intro={c.numbers.intro}
          />
          <div className="og-rail og-rail-narrow mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-7">
            {c.numbers.metrics.map((m, i) => (
              <BlurFade key={m.label} delay={0.06 * i} inView>
                <div className="text-center">
                  <div className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
                    <NumberTicker value={m.value} />
                  </div>
                  <p className="mt-2 text-xs font-semibold text-foreground">{m.label}</p>
                  <p className="mx-auto mt-1 max-w-[12rem] text-[11px] leading-relaxed text-muted-foreground">
                    {m.description}
                  </p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 Outcomes ────────────────────────────────────────────────────── */}
      <section id="outcomes" className="relative border-b border-border bg-card/40">
        <div className="mx-auto max-w-[100rem] px-4 py-16 sm:px-6 sm:py-20">
          <SectionHead
            number={c.outcomes.number}
            kicker={c.outcomes.kicker}
            heading={c.outcomes.heading}
            intro={c.outcomes.intro}
          />
          <div className="og-rail-lg mt-10 grid gap-4 lg:grid-cols-3">
            {c.outcomes.items.map((it, i) => (
              <BlurFade key={it.number} delay={0.1 * i} inView>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-background p-6">
                  <span className="font-mono text-xs text-muted-foreground">{it.number}</span>
                  <h3 className="mt-2 text-base font-semibold text-foreground">{it.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {it.description}
                  </p>
                  <p className="mt-4 border-l-2 border-primary/50 pl-3 text-sm font-medium text-foreground">
                    {it.outcome}
                  </p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 Trust ───────────────────────────────────────────────────────── */}
      <section id="trust" className="relative border-b border-border">
        <div className="mx-auto max-w-[100rem] px-4 py-16 sm:px-6 sm:py-20">
          <SectionHead
            number={c.trust.number}
            kicker={c.trust.kicker}
            heading={c.trust.heading}
            intro={c.trust.intro}
          />
          <BlurFade delay={0.1} inView>
            <div className="mt-6 flex flex-wrap gap-2">
              {c.trust.attributes.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-primary/40 bg-primary/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-primary"
                >
                  {a}
                </span>
              ))}
            </div>
          </BlurFade>
          <div className="og-rail mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.trust.items.map((it, i) => (
              <BlurFade key={it.name} delay={0.06 * i} inView>
                <div className="flex gap-3 rounded-2xl border border-border bg-card p-5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-primary/10 text-primary">
                    <SealCheck className="size-4" weight="bold" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">{it.name}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                      {it.outcome}
                    </span>
                  </span>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── 06 Pricing ─────────────────────────────────────────────────────── */}
      <section id="pricing" className="relative border-b border-border bg-card/40">
        <div className="mx-auto max-w-[100rem] px-4 py-16 sm:px-6 sm:py-20">
          <SectionHead
            number={c.pricing.number}
            kicker={c.pricing.kicker}
            heading={c.pricing.heading}
            intro={c.pricing.intro}
          />
          <div className="og-rail-lg mt-10 grid gap-4 lg:grid-cols-3">
            {c.pricing.plans.map((plan, i) => (
              <BlurFade key={plan.name} delay={0.08 * i} inView>
                <MagicCard
                  className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-background p-6 ${i === 2 ? 'border-primary/50 shadow-[0_20px_80px_-30px_rgba(5,150,105,0.25)]' : 'border-border'}`}
                >
                  <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    {plan.name}
                    {'offer' in plan && (
                      <span className="rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-primary">
                        {plan.offer.badge}
                      </span>
                    )}
                  </p>
                  <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-3xl font-semibold tracking-tight text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-xs text-muted-foreground">{plan.suffix}</span>
                    {'offer' in plan && (
                      <span className="text-sm text-muted-foreground">
                        <s>{plan.offer.regularPrice}</s>
                        {plan.suffix}
                      </span>
                    )}
                  </p>
                  {'offer' in plan && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {plan.offer.setupLabel}{' '}
                      <s>{plan.offer.setupRegular}</s>{' '}
                      <span className="font-semibold text-primary">{plan.offer.setupPrice}</span>
                    </p>
                  )}
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {plan.description}
                  </p>
                  <ul className="mt-5 grid flex-1 gap-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-2 text-sm text-foreground">
                        <SealCheck className="mt-0.5 size-4 shrink-0 text-primary" weight="fill" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  {plan.cta.href === 'book' ? (
                    <BookCallDialog
                      label={plan.cta.label}
                      variant={i === 2 ? 'default' : 'outline'}
                      size="sm"
                      className="mt-6"
                      trackAs={`pricing-${plan.name.toLowerCase()}`}
                    />
                  ) : (
                    <Button
                      asChild
                      variant={i === 2 ? 'default' : 'outline'}
                      size="sm"
                      className="mt-6"
                    >
                      <Link href={href(plan.cta.href)}>{plan.cta.label}</Link>
                    </Button>
                  )}
                </MagicCard>
              </BlurFade>
            ))}
          </div>
          {/* Comparison */}
          <BlurFade delay={0.2} inView>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[42rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-card">
                    <th className="px-4 py-3 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      Comparison
                    </th>
                    {c.pricing.comparison.planNames.map((n) => (
                      <th key={n} className="px-4 py-3 text-left font-semibold text-foreground">
                        {n}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.pricing.comparison.rows.map((row) => (
                    <tr key={row.capability} className="border-b border-border last:border-0">
                      <td className="px-4 py-3 text-muted-foreground">{row.capability}</td>
                      {row.values.map((v, j) => (
                        <td key={j} className="px-4 py-3 text-foreground">
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── 08 FAQ ─────────────────────────────────────────────────────────── */}
      <section id="faq" className="relative border-b border-border">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHead number={c.faq.number} kicker={c.faq.kicker} heading={c.faq.heading} />
            <BlurFade delay={0.12} inView>
              <div className="mt-6 rounded-2xl border border-border bg-card p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                  {c.faq.asideKicker}
                </p>
                <p className="mt-2 text-base font-semibold text-foreground">{c.faq.asideHeading}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {c.faq.asideBody}
                </p>
                <BookCallDialog label="Book a call" variant="default" size="sm" className="mt-4" />
              </div>
            </BlurFade>
          </div>
          <div className="grid gap-3">
            {c.faq.items.map((it, i) => (
              <BlurFade key={it.q} delay={0.05 * i} inView>
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="text-sm font-semibold text-foreground">{it.q}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.a}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing CTA ────────────────────────────────────────────────────── */}
      <section className="relative border-b border-border">
        <div className="mx-auto max-w-[100rem] px-4 py-16 sm:px-6 sm:py-20">
          <BlurFade inView>
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary">
              <Path className="size-4" weight="bold" />
              {c.footer.ctaKicker}
            </p>
            <h2 className="mt-3 max-w-3xl text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              {c.footer.ctaHeading}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {c.footer.ctaBody}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <BookCallDialog label={c.footer.ctaButton} variant="default" size="lg" className="" trackAs="footer" />
              <Button asChild size="lg" variant="outline">
                <a href={LANDING.links.source} target="_blank" rel="noopener noreferrer">
                  <GithubLogo className="size-4" />
                  View the source
                </a>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {c.footer.trustBadges.map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                >
                  {b}
                </span>
              ))}
            </div>
          </BlurFade>
        </div>
      </section>

      <footer className="bg-background">
        <div className="mx-auto flex max-w-[100rem] flex-col items-center justify-between gap-2 px-4 py-8 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground sm:flex-row sm:px-6">
          <span>
            {c.footer.legal[0]} · {c.footer.legal[1]}
          </span>
          <span>{c.footer.companyDescription}</span>
        </div>
      </footer>
    </PublicPage>
  );
}
