import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { OfferViewed } from '@/app/_landing/offer-viewed';
import { Heading, Section, WRAP } from '@/app/_landing/site-shell';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { BlurFade } from '@/components/ui/blur-fade';
import { type ArticleCopy, articleJsonLd, faqJsonLd, jsonLdScript } from '@/lib/article-jsonld';
import { LANDING } from '@/lib/landing-copy';
import { absoluteUrl, OG_IMAGE } from '@/lib/site-meta';

// The pieces every owner-facing article page shares, below the site shell: its metadata, its JSON-LD,
// the answer-first hero, what happens when you book, the FAQ and the closing ask. Each article keeps
// only what is its own (the copy and its middle sections), so the rhythm, the buttons and the tracking
// (book_call_clicked with where the button sits, offer_viewed hero and lower) are the same everywhere.

type Faq = ReadonlyArray<{ q: string; a: string }>;

export type ArticlePageCopy = ArticleCopy & {
  meta: ArticleCopy['meta'] & { title: string };
  hero: ArticleCopy['hero'] & { forWho: string; answer: string; offer: string };
  happens: { heading: string; intro: string; steps: ReadonlyArray<{ name: string; body: string }> };
  faq: { heading: string; items: Faq };
  close: { heading: string; body: string; homeLink: string };
};

/** Title, description, canonical and link-unfurl cards for an article page. */
export function articleMetadata(c: ArticlePageCopy): Metadata {
  const canonical = absoluteUrl(c.path);
  const images = [{ ...OG_IMAGE, alt: c.meta.title }];
  return {
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical },
    openGraph: {
      title: c.meta.title,
      description: c.meta.description,
      url: canonical,
      siteName: 'Off Grid AI',
      type: 'article',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: c.meta.title,
      description: c.meta.description,
      images,
    },
  };
}

/** Article and FAQPage structured data, built from the same copy the reader sees. */
export function ArticleJsonLd({ c }: Readonly<{ c: ArticlePageCopy }>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(articleJsonLd(c)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(c.faq.items)) }}
      />
    </>
  );
}

/** The answer, first: who it's for, the headline, the answer and Book a call with the offer. `aside` sits beside it. */
export function AnswerHero({ c, aside }: Readonly<{ c: ArticlePageCopy; aside: ReactNode }>) {
  return (
    <section id="hero" className="relative border-b border-border">
      <div
        className={`${WRAP} grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:gap-16`}
      >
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
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {c.hero.answer}
            </p>
          </BlurFade>
          <BlurFade delay={0.24} inView>
            <OfferViewed
              position="hero"
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
            >
              <BookCallDialog
                label={LANDING.cta}
                variant="default"
                size="lg"
                className="w-full sm:w-auto"
                track="hero"
              />
              <p className="max-w-sm text-sm leading-relaxed text-foreground">{c.hero.offer}</p>
            </OfferViewed>
          </BlurFade>
        </div>
        <BlurFade delay={0.3} inView>
          {aside}
        </BlurFade>
      </div>
    </section>
  );
}

/** What happens when you book: the 14-day offer as numbered steps, with its own Book a call. */
export function BookingSteps({ c }: Readonly<{ c: ArticlePageCopy }>) {
  return (
    <Section id="how">
      <OfferViewed position="lower">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <Heading intro={c.happens.intro}>{c.happens.heading}</Heading>
            <BookCallDialog
              label={LANDING.cta}
              variant="default"
              size="lg"
              className="mt-8 w-full sm:w-auto"
              track="offer"
            />
          </div>
          <ol className="grid gap-4">
            {c.happens.steps.map((s, i) => (
              <li
                key={s.name}
                className="flex gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-lg font-semibold text-foreground">{s.name}</span>
                  <span className="mt-1 block text-base leading-relaxed text-muted-foreground">
                    {s.body}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </OfferViewed>
    </Section>
  );
}

/** The FAQ (mirrored by ArticleJsonLd), with a Book a call beside it. */
export function ArticleFaq({ c }: Readonly<{ c: ArticlePageCopy }>) {
  return (
    <Section id="questions" tint>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <Heading>{c.faq.heading}</Heading>
          <BlurFade delay={0.1} inView>
            <div className="mt-8 rounded-2xl border border-border bg-background p-6">
              <p className="text-lg font-semibold text-foreground">
                {LANDING.questions.asideHeading}
              </p>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {LANDING.questions.asideBody}
              </p>
              <BookCallDialog
                label={LANDING.cta}
                variant="default"
                size="default"
                className="mt-5"
                track="faq"
              />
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
  );
}

/** The closing ask, with a quiet link home. */
export function ArticleClose({ c }: Readonly<{ c: ArticlePageCopy }>) {
  return (
    <Section>
      <BlurFade inView>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              {c.close.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {c.close.body}
            </p>
            <Link
              href="/"
              className="mt-4 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              {c.close.homeLink}
            </Link>
          </div>
          <BookCallDialog
            label={LANDING.cta}
            variant="default"
            size="lg"
            className="w-full sm:w-auto"
            track="footer"
          />
        </div>
      </BlurFade>
    </Section>
  );
}
