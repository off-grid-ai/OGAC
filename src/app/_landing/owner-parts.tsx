import Link from 'next/link';
import type { ReactNode } from 'react';
import { CaretDownIcon as CaretDown } from '@phosphor-icons/react/dist/ssr';
import { OfferViewed } from '@/app/_landing/offer-viewed';
import { Heading, PAGE_CTA, Section } from '@/app/_landing/site-shell';
import { SpotDrawing } from '@/app/_landing/spot';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { LANDING } from '@/lib/landing-copy';
import { stepSpot } from '@/lib/landing-visuals';

// The sections every owner page ends with, built once (ui-balance, 25 Dec 2026), each cut to a headline,
// the one thing that proves it and Book a call: the 14-day offer as three named steps on one raised card
// (sends offer_viewed "lower"), the questions folded so only the questions show until one is opened, and
// the closing ask. Each Book a call sends book_call_clicked with where it sits. Home and every article
// page render these, so they keep one rhythm and one set of events.

type Step = { name: string };
type Qa = { q: string; a: string };

export function OfferSteps({
  id = 'offer',
  heading,
  steps,
  link,
}: Readonly<{
  id?: string;
  heading: string;
  steps: ReadonlyArray<Step>;
  link?: { label: string; href: string };
}>) {
  return (
    <Section id={id}>
      <OfferViewed position="lower">
        <div className="o-card grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-12">
          <div className="flex flex-col gap-8 lg:col-span-6">
            <Heading>{heading}</Heading>
            <BookCallDialog
              label={LANDING.cta}
              variant="default"
              size="lg"
              className={`${PAGE_CTA} self-start`}
              track="offer"
            />
            {link ? (
              <Link
                href={link.href}
                className="o-read o-muted -mt-6 inline-flex min-h-11 max-w-[40ch] items-center underline underline-offset-4 hover:text-[var(--o-text)]"
              >
                {link.label}
              </Link>
            ) : null}
          </div>
          <ol className="grid gap-2 lg:col-span-6">
            {steps.map((s, i) => {
              const spot = stepSpot(i);
              return (
                <li
                  key={s.name}
                  className="o-inset o-body flex items-center gap-4 p-2 pr-4 sm:pr-6"
                >
                  {spot ? (
                    <SpotDrawing spot={spot} className="size-16 shrink-0 sm:size-20" sizes="80px" />
                  ) : null}
                  <span className="o-muted tabular-nums">{i + 1}</span>
                  <span className="font-medium">{s.name}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </OfferViewed>
    </Section>
  );
}

export function Questions({
  heading,
  items,
}: Readonly<{ heading: string; items: ReadonlyArray<Qa> }>) {
  return (
    <Section id="questions">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Heading>{heading}</Heading>
          <BookCallDialog
            label={LANDING.cta}
            variant="default"
            size="lg"
            className={`${PAGE_CTA} self-start`}
            track="faq"
          />
        </div>
        <div className="grid content-start gap-2 lg:col-span-8">
          {items.map((it) => (
            <details key={it.q} className="o-inset group">
              <summary className="o-body flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-medium sm:px-6 [&::-webkit-details-marker]:hidden">
                {it.q}
                <CaretDown className="size-4 shrink-0 text-[var(--o-muted)] transition-transform group-open:rotate-180" />
              </summary>
              <p className="o-body o-muted max-w-[64ch] px-4 pb-4 sm:px-6">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function ClosingAsk({
  heading,
  children,
}: Readonly<{ heading: string; children?: ReactNode }>) {
  return (
    <Section>
      <div className="o-card grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-12">
        <div className="lg:col-span-8">
          <h2 className="o-title max-w-[28ch]">{heading}</h2>
          {children}
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <BookCallDialog
            label={LANDING.cta}
            variant="default"
            size="lg"
            className={PAGE_CTA}
            track="footer"
          />
        </div>
      </div>
    </Section>
  );
}
