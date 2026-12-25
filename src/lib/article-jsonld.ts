// ─── Structured data for every owner-facing article page ────────────────────────────────────────────
//
// FAQPage and Article JSON-LD, built from the same copy the reader sees, so what search engines read and
// what the page shows can't drift. Every article page (flat price, pick your first five, ...) uses these.

import { absoluteUrl } from './site-meta';

type JsonLd = Record<string, unknown>;

/** The parts of an article's copy its structured data needs. */
export type ArticleCopy = {
  path: string;
  meta: { description: string; published: string; modified: string };
  hero: { headline: string };
};

/** Everything the shared article parts (src/app/_landing/article-parts.tsx) render from a page's copy. */
export type ArticlePageCopy = ArticleCopy & {
  meta: ArticleCopy['meta'] & { title: string };
  hero: ArticleCopy['hero'] & { forWho: string; answer: string; offer: string };
  happens: { heading: string; intro: string; steps: ReadonlyArray<{ name: string; body: string }> };
  faq: { heading: string; items: ReadonlyArray<{ q: string; a: string }> };
  close: { heading: string; body: string; homeLink: string };
};

/** FAQPage structured data, built from the same items the reader sees. */
export function faqJsonLd(items: ReadonlyArray<{ q: string; a: string }>): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

/** Article structured data for the page: headline, dates, publisher and its canonical URL. */
export function articleJsonLd(copy: ArticleCopy): JsonLd {
  const url = absoluteUrl(copy.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: copy.hero.headline,
    description: copy.meta.description,
    datePublished: copy.meta.published,
    dateModified: copy.meta.modified,
    mainEntityOfPage: url,
    url,
    author: { '@type': 'Organization', name: 'Off Grid AI', url: 'https://getoffgridai.co' },
    publisher: { '@type': 'Organization', name: 'Off Grid AI', url: 'https://getoffgridai.co' },
  };
}

/** JSON-LD as a string safe to drop into a <script> tag (no "</script>" break-out). */
export function jsonLdScript(data: JsonLd): string {
  return JSON.stringify(data).replaceAll('<', String.raw`\u003c`);
}

/** CollectionPage structured data for the articles hub: every article as an item, in the order shown. */
export function collectionJsonLd(
  path: string,
  name: string,
  description: string,
  items: ReadonlyArray<{ path: string; title: string }>,
): JsonLd {
  const url = absoluteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((it, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: absoluteUrl(it.path),
        name: it.title,
      })),
    },
  };
}
