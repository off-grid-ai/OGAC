// ─── The articles hub: every owner-facing article, its topic, and the pure filter behind /articles ───
//
// Modelled on getoffgridai.co/articles: a search box that filters as you type, a Newest / A–Z sort,
// topic chips with counts, a featured row and one section per topic. The list and the rules live here
// (pure, unit-tested in test/articles.test.ts); src/app/articles/articles-hub.tsx only renders them.

import { FIRST_FIVE } from './first-five-copy';
import { FLAT_PRICE } from './flat-price-copy';
import { GUIDES } from './guides';
import { allStrings, wordCount } from './owner-copy-rules';
import { VS_GUMLOOP } from './vs-gumloop-copy';
import { VS_LINDY } from './vs-lindy-copy';
import { VS_REPLIT_LOVABLE } from './vs-replit-lovable-copy';
import { VS_ZAPIER_AGENTS } from './vs-zapier-agents-copy';

export const ARTICLES_PATH = '/articles';

export const ARTICLES_META = {
  // Under 60 characters for the search result title; 70 to 160 for the description.
  title: 'Articles: AI Automation Answers for Small Firms',
  description:
    'Straight answers for owners of small firms: what AI automation costs, how OGAC compares to Zapier, n8n, Lindy and Gumloop, and what to hand over first.',
} as const;

export const TOPICS = [
  { id: 'getting-started', name: 'Getting started', blurb: 'Pick the busywork to hand over first.' },
  { id: 'compare-tools', name: 'Compare tools', blurb: 'How OGAC stacks up against the tools you already know.' },
  { id: 'by-business', name: 'By business', blurb: 'Agencies, consultancies, law firms, planners and brokers.' },
  { id: 'pricing', name: 'Pricing', blurb: 'What a month really costs, and what the fee covers.' },
  { id: 'private-ai', name: 'Private AI', blurb: "Keep your clients' data yours, all the way to the AI." },
  { id: 'automation-ideas', name: 'Automation ideas', blurb: 'Real chores you can stop doing this month.' },
] as const;

export type TopicId = (typeof TOPICS)[number]['id'];
export type SortOrder = 'newest' | 'az';

export type ArticleEntry = {
  path: string;
  title: string;
  /** One line that answers the question, shown on the card. */
  answer: string;
  topic: TopicId;
  published: string;
  readMinutes: number;
  featured?: boolean;
};

type Source = {
  path: string;
  meta: { title: string; description: string; published: string };
};

/** Minutes to read at about 230 words a minute, never under one. */
export function readMinutes(copy: unknown): number {
  return Math.max(1, Math.round(wordCount(allStrings(copy)) / 230));
}

function entry(c: Source, topic: TopicId, featured = false): ArticleEntry {
  const { meta: _meta, path: _path, ...visible } = c as Source & Record<string, unknown>;
  return {
    path: c.path,
    title: c.meta.title,
    answer: c.meta.description,
    topic,
    published: c.meta.published,
    readMinutes: readMinutes(visible),
    ...(featured ? { featured } : {}),
  };
}

const GUIDE_TOPICS: Record<string, TopicId> = {
  '/best-flat-price-ai-automation-tool': 'pricing',
  '/zapier-alternative-done-for-you': 'compare-tools',
  '/done-for-you-ai-automation-agency': 'by-business',
  '/private-ai-automation-law-firm': 'private-ai',
  '/n8n-alternative-managed': 'compare-tools',
  '/ai-agent-consultancy-admin': 'by-business',
  '/automate-client-intake-ai': 'automation-ideas',
  '/ai-automation-financial-planners-brokers': 'by-business',
  '/zapier-lindy-alternatives-client-data': 'compare-tools',
  '/who-builds-private-ai-automations-small-firm': 'by-business',
  '/ai-automation-cost-small-business': 'pricing',
  '/client-data-ai-tools-checklist': 'private-ai',
};

// Featured is three real articles. /pick-your-first-five is the offer page, so it lives in Getting started only.
const FEATURED = new Set([
  '/who-builds-private-ai-automations-small-firm',
  '/zapier-alternative-done-for-you',
  '/best-flat-price-ai-automation-tool',
]);

/** Every article on the site, in the order written. The hub sorts and filters this. */
export const ARTICLES: readonly ArticleEntry[] = [
  entry(FIRST_FIVE, 'getting-started'),
  entry(FLAT_PRICE, 'pricing'),
  entry(VS_LINDY, 'compare-tools'),
  entry(VS_GUMLOOP, 'compare-tools'),
  entry(VS_ZAPIER_AGENTS, 'compare-tools'),
  entry(VS_REPLIT_LOVABLE, 'compare-tools'),
  ...GUIDES.map((g) => entry(g, GUIDE_TOPICS[g.path] ?? 'automation-ideas', FEATURED.has(g.path))),
];

export type ArticleFilter = { query?: string; topic?: string | null; sort?: SortOrder };

/** Is this a topic id the hub knows? Anything else (a stale link, a typo) means "All topics". */
export function isTopic(id: string | null | undefined): id is TopicId {
  return TOPICS.some((t) => t.id === id);
}

function matches(a: ArticleEntry, words: readonly string[]): boolean {
  const topicName = TOPICS.find((t) => t.id === a.topic)?.name ?? '';
  const hay = `${a.title} ${a.answer} ${topicName}`.toLowerCase();
  return words.every((w) => hay.includes(w));
}

/** The articles that match the search and topic, in the chosen order. Every word typed must appear. */
export function filterArticles(list: readonly ArticleEntry[], f: ArticleFilter = {}): ArticleEntry[] {
  const words = (f.query ?? '').toLowerCase().split(/\s+/).filter(Boolean);
  const topic = isTopic(f.topic) ? f.topic : null;
  const out = list.filter((a) => (topic ? a.topic === topic : true) && matches(a, words));
  return out.sort((a, b) =>
    f.sort === 'az'
      ? a.title.localeCompare(b.title)
      : b.published.localeCompare(a.published) || list.indexOf(a) - list.indexOf(b),
  );
}

/** How many articles each chip holds, "all" first, for the counts on the chips. */
export function topicCounts(list: readonly ArticleEntry[]): Record<'all' | TopicId, number> {
  const out = { all: list.length } as Record<'all' | TopicId, number>;
  for (const t of TOPICS) out[t.id] = list.filter((a) => a.topic === t.id).length;
  return out;
}

/** The hub's URL for a given state, so every filter lives in the address bar and Back works. */
export function hubHref(f: ArticleFilter): string {
  const p = new URLSearchParams();
  if (f.query?.trim()) p.set('q', f.query.trim());
  if (isTopic(f.topic)) p.set('topic', f.topic);
  if (f.sort === 'az') p.set('sort', 'az');
  const s = p.toString();
  return s ? `${ARTICLES_PATH}?${s}` : ARTICLES_PATH;
}

/** How many cards a topic section shows on the hub at rest, and how many the featured row shows. */
export const SECTION_SIZE = 3;

/** The cards a topic section shows, and whether it needs a "See all" link: only when some are hidden. */
export function topicSection<T>(items: readonly T[]): { shown: readonly T[]; seeAll: number | null } {
  return { shown: items.slice(0, SECTION_SIZE), seeAll: items.length > SECTION_SIZE ? items.length : null };
}

/** "25 Dec 2026", the way the cards show a date. */
export function shortDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${String(d).padStart(2, '0')} ${months[m - 1]} ${y}`;
}
