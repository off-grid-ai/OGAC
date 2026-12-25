import { CheckIcon as Check, GithubLogoIcon as GithubLogo } from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BeforeAfter } from '@/app/_landing/before-after';
import { HeroRun } from '@/app/_landing/hero-run';
import { LandingThemeDefault } from '@/app/_landing/landing-theme';
import { OfferViewed } from '@/app/_landing/offer-viewed';
import { ClosingAsk, OfferSteps, Questions } from '@/app/_landing/owner-parts';
import { ReasonBento } from '@/app/_landing/reason-bento';
import { Heading, PAGE_CTA, Section, SiteFooter, SiteNav, WRAP } from '@/app/_landing/site-shell';
import { UseCaseTabs } from '@/app/_landing/use-case-tabs';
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
// of business, the four reasons as a bento, the price beside what credit tools charge, the questions,
// and the closing ask. One primary action per view (one-primary.ts steps the header's button back).

// Only the canonical is set here; the title, description and cards come from the root layout.
export const metadata: Metadata = { alternates: { canonical: absoluteUrl('/') } };

export default function LandingPage() {
  const c = LANDING;
  const ours = FLAT_PRICE.compare.rows.find((r) => 'ours' in r && r.ours);
  const rivals = FLAT_PRICE.compare.rows.filter((r) => !('ours' in r && r.ours));
  return (
    <OwnerPage>
      <LandingThemeDefault />
      <SiteNav links={c.nav} />

      <main>
        {/* ── Hero: who it's for, the promise, the one button, then the product turning a sentence into a run. */}
        <section id="hero" className={`${WRAP} pb-8 pt-12 text-center lg:pb-12 lg:pt-16`}>
          <p className="o-read o-muted">{c.hero.forWho}</p>
          <h1 className="o-hero mx-auto mt-4 max-w-[18ch]">{c.hero.headline}</h1>
          <OfferViewed position="hero" className="mt-8 flex flex-col items-center">
            <BookCallDialog
              label={c.cta}
              variant="default"
              size="lg"
              className={PAGE_CTA}
              autoOpenParam="book"
              track="hero"
            />
            <p className="o-read o-muted mt-4 max-w-[44ch]">{c.hero.offer}</p>
            {/* What makes saying yes safe, right under the button. */}
            <ul className="o-read o-muted mt-6 grid grid-cols-1 justify-items-start gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-6">
              {c.trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0" weight="bold" />
                  {t}
                </li>
              ))}
            </ul>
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

        {/* ── The chores owners hand over first, by kind of business. */}
        <Section>
          <Heading>{c.useCases.heading}</Heading>
          <UseCaseTabs />
        </Section>

        {/* ── The four reasons, as a bento. */}
        <Section>
          <Heading>{c.reasons.heading}</Heading>
          <ReasonBento />
        </Section>

        {/* ── Price: why Managed beats the other ways to get it done, then the one plan beside what the
            credit tools charge a small team. */}
        <Section id="price">
          <Heading>{c.price.heading}</Heading>
          <ul className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
            {c.price.why.map((w) => (
              <li key={w.instead}>
                <p className="o-body font-medium">{w.instead}</p>
                <p className="o-read o-muted mt-1 max-w-[44ch]">{w.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-4 lg:grid-cols-12">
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
              <p className="o-read o-muted mt-4 max-w-[40ch]">{c.price.offer}</p>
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
            <div className="o-card p-2 lg:col-span-7">
              <p className="o-read o-muted px-4 pb-2 pt-3">{FLAT_PRICE.compare.heading}</p>
              <ul className="grid gap-2">
                {ours ? (
                  <li className="o-inset grid gap-1 px-4 py-4 sm:grid-cols-[160px_1fr] sm:gap-4">
                    <span className="o-body font-medium">{ours.tool}</span>
                    <span className="o-read font-medium">{ours.pays}</span>
                  </li>
                ) : null}
                {rivals.map((r) => (
                  <li
                    key={r.tool}
                    className="grid gap-1 px-4 py-3 sm:grid-cols-[160px_1fr] sm:gap-4"
                  >
                    <span className="o-body">{r.tool}</span>
                    <span className="o-read o-muted">{r.pays}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={FLAT_PRICE_PATH}
                className="o-read o-muted inline-flex min-h-11 items-center px-4 underline underline-offset-4 hover:text-[var(--o-text)]"
              >
                {c.footerLinks.find((l) => l.href === FLAT_PRICE_PATH)?.label}
              </Link>
            </div>
          </div>
        </Section>

        <Questions heading={c.questions.heading} items={c.questions.items} />
        <ClosingAsk heading={c.footer.ctaHeading} />
      </main>

      <SiteFooter links={c.footerLinks} />
    </OwnerPage>
  );
}
