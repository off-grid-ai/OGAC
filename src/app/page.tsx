import { CheckIcon as Check, GithubLogoIcon as GithubLogo } from '@phosphor-icons/react/dist/ssr';
import { HeroRun } from '@/app/_landing/hero-run';
import { LandingThemeDefault } from '@/app/_landing/landing-theme';
import { OfferViewed } from '@/app/_landing/offer-viewed';
import { ClosingAsk, OfferSteps, Questions } from '@/app/_landing/owner-parts';
import { Heading, PAGE_CTA, Section, SiteFooter, SiteNav, WRAP } from '@/app/_landing/site-shell';
import { SpotDrawing } from '@/app/_landing/spot';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { OwnerPage } from '@/components/OwnerPage';
import { LANDING } from '@/lib/landing-copy';
import { REASON_SPOTS } from '@/lib/landing-visuals';

// The home page, written for owners of teams under 10 who want their busywork done (docs/POSITIONING.md).
// One ask on the whole page: Book a call. Every button is the same booking dialog, tagged with where it
// sits so book_call_clicked says which one works; the 14-day offer sends offer_viewed (landing-events).
//
// Layout (ui-balance + ui-no-slop, 25 Dec 2026): asymmetric 5/7 hero with the product running as its
// artifact; every later section on the same 12-column grid, text where the eye starts and the detail
// beside it; one raised surface per section at most; one primary action per view (the header's Book a
// call steps back while a page one is on screen, see one-primary.ts).

export default function LandingPage() {
  const c = LANDING;
  return (
    <OwnerPage>
      <LandingThemeDefault />
      <SiteNav links={c.nav} />

      <main>
        {/* ── Hero: the promise and the one button, then the product doing the work. */}
        <section id="hero">
          <div
            className={`${WRAP} grid grid-cols-1 items-center gap-12 pb-8 pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-12 lg:pt-16`}
          >
            <div className="lg:col-span-5">
              <p className="o-read o-muted">{c.hero.forWho}</p>
              <h1 className="o-display mt-4">{c.hero.headline}</h1>
              <OfferViewed position="hero" className="mt-8">
                <BookCallDialog
                  label={c.cta}
                  variant="default"
                  size="lg"
                  className={PAGE_CTA}
                  autoOpenParam="book"
                  track="hero"
                />
                <p className="o-read o-muted mt-4 max-w-[40ch]">{c.hero.offer}</p>
              </OfferViewed>
            </div>
            <div className="min-w-0 lg:col-span-7">
              <HeroRun />
            </div>
          </div>
        </section>

        {/* ── The four reasons: each a drawing and its short name. Phones scroll the four sideways (one
            row, no wall); wider screens show four across. */}
        <Section>
          <Heading>{c.reasons.heading}</Heading>
          <ul className="-mx-4 mt-8 flex min-w-0 snap-x gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {c.reasons.items.map((r, i) => (
              <li
                key={r.name}
                className="o-card flex w-[240px] shrink-0 snap-start flex-col gap-4 p-2 pb-4 sm:w-auto"
              >
                <SpotDrawing
                  spot={REASON_SPOTS[i]}
                  className="w-full"
                  sizes="(min-width: 1024px) 300px, 240px"
                />
                <span className="o-body px-2 font-medium">{r.name}</span>
              </li>
            ))}
          </ul>
        </Section>

        <OfferSteps heading={c.offer.heading} steps={c.offer.steps} link={c.offer.pickLink} />

        {/* ── Price: one raised card; self-install is one line under it. */}
        <Section id="price">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Heading>{c.price.heading}</Heading>
            </div>
            <div className="lg:col-span-7">
              <div className="o-card p-6 sm:p-8">
                <p className="flex items-baseline gap-2">
                  <span className="o-display tabular-nums">{c.price.managed.price}</span>
                  <span className="o-body o-muted">{c.price.managed.suffix}</span>
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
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
                  className={`${PAGE_CTA} mt-8`}
                  track="pricing"
                />
              </div>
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
          </div>
        </Section>

        <Questions heading={c.questions.heading} items={c.questions.items} />
        <ClosingAsk heading={c.footer.ctaHeading} />
      </main>

      <SiteFooter links={c.footerLinks} />
    </OwnerPage>
  );
}
