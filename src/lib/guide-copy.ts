// ─── The shape of a guide: one buyer question, answered first ───────────────────────────────────────
//
// Every guide in src/lib/guides/ is one of these. It carries what the shared article parts need (meta,
// the answer-first hero, what happens when you book, the FAQ, the closing ask) plus its own middle:
// sections of short paragraphs, an optional checked list and an optional table, each rival figure
// linked to that rival's own pricing page. The page (src/app/_landing/guide-page.tsx) renders it; the
// tests (test/guides.test.ts) hold every guide to the owner copy rules, the one price and its length.

import type { ArticlePageCopy } from '@/app/_landing/article-parts';
import { FLAT_PRICE } from './flat-price-copy';

export type GuideSource = { label: string; href: string };

export type GuideTable = {
  columns: readonly string[];
  /** One row per line; the first cell is the row's name. A row named "OGAC" is drawn as ours. */
  rows: ReadonlyArray<readonly string[]>;
};

export type GuideSection = {
  /** Anchor id, so a section can be linked to directly. */
  id: string;
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  table?: GuideTable;
  /** A closing line after the list or table. */
  outro?: string;
};

export type GuideCopy = ArticlePageCopy & {
  /** The plain question a buyer types, so the index and the tests know what it answers. */
  question: string;
  /** Three or four short facts in the card beside the answer. */
  glance: { heading: string; items: readonly string[] };
  sections: readonly GuideSection[];
  /** Every outside page a figure on this guide comes from, linked under the sections. */
  sources: readonly GuideSource[];
  /** Two to four other pages on this site, linked with plain words. */
  related: ReadonlyArray<{ label: string; href: string }>;
};

/** What happens when you book: the same 14-day offer on every guide. */
export const GUIDE_HAPPENS = FLAT_PRICE.happens;
