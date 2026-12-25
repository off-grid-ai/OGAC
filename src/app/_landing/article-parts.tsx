import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { OfferViewed } from '@/app/_landing/offer-viewed';
import { ClosingAsk, OfferSteps, Questions } from '@/app/_landing/owner-parts';
import { PAGE_CTA, WRAP } from '@/app/_landing/site-shell';
import { BookCallDialog } from '@/components/auth/BookCallDialog';
import { type ArticleCopy, articleJsonLd, faqJsonLd, jsonLdScript } from '@/lib/article-jsonld';
import { LANDING } from '@/lib/landing-copy';
import { absoluteUrl, OG_IMAGE } from '@/lib/site-meta';

// The pieces every owner-facing article page shares, below the site shell: its metadata, its JSON-LD,
// the answer-first hero, what happens when you book, the FAQ and the closing ask. Each article keeps
// only what is its own (the copy and its middle sections), so the rhythm, the buttons and the tracking
// (book_call_clicked with where the button sits, offer_viewed hero and lower) are the same everywhere.
// The steps, questions and close are the home page's own owner parts (owner-parts.tsx), so an article
// and the home page can never drift apart; the hero is the article's answer-first version of the home
// hero, on the same owner layer (one ground, one type scale, one Book a call per view).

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

/** The answer, first: who it's for, the headline, Book a call with the offer. `aside` sits beside it.
 *  The longer answer (c.hero.answer) is for search and the page description, so the first phone screen
 *  holds only the headline, the one button and the aside (landing-page-laws). */
export function AnswerHero({ c, aside }: Readonly<{ c: ArticlePageCopy; aside: ReactNode }>) {
  return (
    <section id="hero">
      <div
        className={`${WRAP} grid grid-cols-1 items-center gap-12 pb-8 pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-12 lg:pt-16`}
      >
        <div className="lg:col-span-7">
          <p className="o-read o-muted">{c.hero.forWho}</p>
          <h1 className="o-display mt-4 max-w-[22ch]">{c.hero.headline}</h1>
          <OfferViewed position="hero" className="mt-8">
            <BookCallDialog
              label={LANDING.cta}
              variant="default"
              size="lg"
              className={PAGE_CTA}
              track="hero"
            />
            <p className="o-read o-muted mt-4 max-w-[44ch]">{c.hero.offer}</p>
          </OfferViewed>
        </div>
        <div className="min-w-0 lg:col-span-5">{aside}</div>
      </div>
    </section>
  );
}

/** What happens when you book: the 14-day offer as named steps, with its own Book a call. */
export function BookingSteps({ c }: Readonly<{ c: ArticlePageCopy }>) {
  return <OfferSteps id="how" heading={c.happens.heading} steps={c.happens.steps} />;
}

/** The FAQ (mirrored by ArticleJsonLd), folded, with a Book a call beside it. `lead` folds in first. */
export function ArticleFaq({
  c,
  lead = [],
}: Readonly<{ c: ArticlePageCopy; lead?: ReadonlyArray<{ q: string; a: string }> }>) {
  return <Questions heading={c.faq.heading} items={[...lead, ...c.faq.items]} />;
}

/** The closing ask, with a quiet link home. */
export function ArticleClose({ c }: Readonly<{ c: ArticlePageCopy }>) {
  return (
    <ClosingAsk heading={c.close.heading}>
      <Link
        href="/"
        className="o-read o-muted mt-4 inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--o-text)]"
      >
        {c.close.homeLink}
      </Link>
    </ClosingAsk>
  );
}
