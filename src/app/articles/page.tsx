import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LandingThemeDefault } from '@/app/_landing/landing-theme';
import { ClosingAsk } from '@/app/_landing/owner-parts';
import { SiteFooter, SiteNav } from '@/app/_landing/site-shell';
import { OwnerPage } from '@/components/OwnerPage';
import { collectionJsonLd, jsonLdScript } from '@/lib/article-jsonld';
import { ARTICLES, ARTICLES_META, ARTICLES_PATH, filterArticles } from '@/lib/articles';
import { LANDING } from '@/lib/landing-copy';
import { absoluteUrl, OG_IMAGE } from '@/lib/site-meta';
import { ArticlesHub, ArticlesHubAtRest } from './articles-hub';

// The articles hub at /articles (/guides redirects here). Same shell as the article pages; the search,
// sort and topic chips run in the browser over the typed list in src/lib/articles.ts. The server sends
// the hub at rest, so every article is linked in the HTML crawlers read, plus CollectionPage JSON-LD.

const canonical = absoluteUrl(ARTICLES_PATH);

export const metadata: Metadata = {
  title: ARTICLES_META.title,
  description: ARTICLES_META.description,
  alternates: { canonical },
  openGraph: {
    title: ARTICLES_META.title,
    description: ARTICLES_META.description,
    url: canonical,
    siteName: 'Off Grid AI',
    type: 'website',
    images: [{ ...OG_IMAGE, alt: ARTICLES_META.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: ARTICLES_META.title,
    description: ARTICLES_META.description,
    images: [{ ...OG_IMAGE, alt: ARTICLES_META.title }],
  },
};

export default function ArticlesPage() {
  const ld = collectionJsonLd(
    ARTICLES_PATH,
    ARTICLES_META.title,
    ARTICLES_META.description,
    filterArticles(ARTICLES),
  );
  return (
    <OwnerPage>
      <LandingThemeDefault />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(ld) }} />
      <SiteNav links={[]} />
      <main>
        <section>
          <Suspense fallback={<ArticlesHubAtRest />}>
            <ArticlesHub />
          </Suspense>
        </section>
        <ClosingAsk heading={LANDING.questions.asideHeading}>
          <p className="o-body o-muted mt-4 max-w-[56ch]">{LANDING.questions.asideBody}</p>
        </ClosingAsk>
      </main>
      <SiteFooter links={LANDING.footerLinks} />
    </OwnerPage>
  );
}
