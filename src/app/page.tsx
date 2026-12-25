import {
  CheckIcon as Check,
  GithubLogoIcon as GithubLogo,
  LockSimpleIcon as Lock,
} from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BeforeAfter } from '@/app/_landing/before-after';
import { CompareTable } from '@/app/_landing/compare-table';
import { HeroRun } from '@/app/_landing/hero-run';
import { LandingThemeDefault } from '@/app/_landing/landing-theme';
import { OfferViewed } from '@/app/_landing/offer-viewed';
import { ClosingAsk, OfferSteps, Questions } from '@/app/_landing/owner-parts';
import { ReasonBento } from '@/app/_landing/reason-bento';
import { Heading, PAGE_CTA, Section, SiteFooter, SiteNav, WRAP } from '@/app/_landing/site-shell';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { OwnerPage } from '@/components/OwnerPage';
import { FLAT_PRICE, FLAT_PRICE_PATH } from '@/lib/flat-price-copy';
import { LANDING } from '@/lib/landing-copy';
import { absoluteUrl } from '@/lib/site-meta';

// The home page, written for owners of teams under 10 who want their busywork done (docs/POSITIONING.md).
// One ask on the whole page: Book a call. Every button is the same booking dialog, tagged with where it
// sits so book_call_clicked says which one works; the 14-day offer sends offer_viewed (landing-events).
//
// Structure (25 Dec 2026, from the automation-product pages that convert and the closest rival's own
// page): the promise and the product doing it first (a sentence typed into the box becomes a run), what
// makes saying yes safe, the same week before and after, how it works in three steps, the chores by kind
// of business, the four reasons as a bento, what each tool asks of you beside the one plan, the questions,
// and the closing ask. One primary action per view (one-primary.ts steps the header's button back).

// Only the canonical is set here; the title, description and cards come from the root layout.
export const metadata: Metadata = { alternates: { canonical: absoluteUrl('/') } };

export default function LandingPage() {
  const c = LANDING;
  return (
    <OwnerPage>
      <LandingThemeDefault />
      <SiteNav links={c.nav} />

      <main>
        {/* ── Hero: who it's for, the promise, the one button, then the product turning a sentence into a run. */}
        <section id="hero" className={`${WRAP} pb-8 pt-12 text-center lg:pb-12 lg:pt-16`}>
          <p className="o-read o-muted">{c.hero.forWho}</p>
          <h1 className="o-hero mx-auto mt-4 max-w-[22ch]">
            {/* One sentence a line: the job, the promise, the privacy. */}
            {c.hero.headline.split(/(?<=\.) /).map((line) => (
              <span key={line} className="block [text-wrap:balance]">
                {line}
              </span>
            ))}
          </h1>
          <OfferViewed position="hero" className="mt-8 flex flex-col items-center">
            <BookCallDialog
              label={c.cta}
              variant="default"
              size="lg"
              className={PAGE_CTA}
              autoOpenParam="book"
              track="hero"
            />
            <p className="o-read o-muted mt-4 hidden max-w-[44ch] sm:block">{c.hero.offer}</p>
            {/* What makes saying yes safe, in one line under the button: the privacy promise explained, then the price. */}
            <p className="o-read o-muted mt-4 inline-flex flex-col gap-x-4 gap-y-1 rounded-2xl bg-[var(--o-inset)] px-4 py-2 text-left sm:flex-row sm:rounded-full">
              <span className="inline-flex items-center gap-2">
                <Lock className="size-4 shrink-0" weight="bold" />
                {c.trust.privacy}
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 shrink-0" weight="bold" />
                {c.trust.price}
              </span>
            </p>
          </OfferViewed>
          <div className="mt-12">
            <HeroRun />
          </div>
        </section>

        {/* ── The same week, by hand and on its own. */}
        <Section>
          <Heading>{c.beforeAfter.heading}</Heading>
          <BeforeAfter />
        </Section>

        <OfferSteps heading={c.offer.heading} steps={c.offer.steps} link={c.offer.pickLink} />

        {/* ── The four reasons, as a bento. */}
        <Section tint>
          <Heading>{c.reasons.heading}</Heading>
          <ReasonBento />
        </Section>

        {/* ── The tools side by side, at a glance: what a month costs and who does the building. */}
        <Section id="compare">
          <Heading>{FLAT_PRICE.compare.table.heading}</Heading>
          <div className="mt-8">
            <CompareTable />
          </div>
          <Link
            href={FLAT_PRICE_PATH}
            className="o-read o-muted mt-4 inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--o-text)]"
          >
            {c.footerLinks.find((l) => l.href === FLAT_PRICE_PATH)?.label}
          </Link>
        </Section>

        {/* ── The one plan, beside why it beats the other ways to get it done. */}
        <Section id="price" tint>
          <Heading>{c.price.heading}</Heading>
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="o-card flex flex-col p-6 sm:p-8 lg:col-span-5">
              <p className="flex items-baseline gap-2">
                <span className="o-display tabular-nums">{c.price.managed.price}</span>
                <span className="o-body o-muted">{c.price.managed.suffix}</span>
              </p>
              <ul className="mt-6 grid gap-3">
                {c.price.managed.features.map((f) => (
                  <li key={f} className="o-body flex gap-2">
                    <Check className="mt-1 size-4 shrink-0 text-[var(--o-muted)]" weight="bold" />
                    {f}
                  </li>
                ))}
              </ul>
              <BookCallDialog
                label={c.cta}
                variant="default"
                size="lg"
                className={`${PAGE_CTA} mt-8 self-start`}
                track="pricing"
              />
              <p className="o-read o-muted mt-4 hidden max-w-[40ch] md:block">{c.price.offer}</p>
              <a
                href={c.links.source}
                target="_blank"
                rel="noopener noreferrer"
                className="o-read o-muted mt-4 inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:text-[var(--o-text)] hover:underline"
              >
                <GithubLogo className="size-4" />
                {c.price.selfInstall.name}: {c.price.selfInstall.price.toLowerCase()}{' '}
                {c.price.selfInstall.suffix}
              </a>
            </div>
            <ul className="hidden gap-6 md:grid lg:col-span-7 lg:pt-6">
              {c.price.why.map((w) => (
                <li key={w.instead}>
                  <p className="o-body font-medium">{w.instead}</p>
                  <p className="o-read o-muted mt-1 max-w-[52ch]">{w.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Questions heading={c.questions.heading} items={c.questions.items} />
        <ClosingAsk heading={c.footer.ctaHeading} />
      </main>

      <SiteFooter />
    </OwnerPage>
  );
}
