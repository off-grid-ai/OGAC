import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ARTICLES,
  ARTICLES_META,
  type ArticleEntry,
  filterArticles,
  hubHref,
  isTopic,
  readMinutes,
  SECTION_SIZE,
  shortDate,
  TOPICS,
  topicCounts,
  topicSection,
} from '../src/lib/articles.ts';
import { collectionJsonLd } from '../src/lib/article-jsonld.ts';
import { copyViolations } from '../src/lib/owner-copy-rules.ts';

// The articles hub's rules: search as you type, topic chips, Newest / A–Z, the counts on the chips and
// the URL that holds them. Pure functions over the real article list, plus a small fixed list for order.

const LIST: ArticleEntry[] = [
  { path: '/b', title: 'Beta guide to invoices', answer: 'Chase every unpaid invoice.', topic: 'automation-ideas', published: '2026-12-20', readMinutes: 4 },
  { path: '/a', title: 'Alpha pricing answer', answer: 'One flat price.', topic: 'pricing', published: '2026-12-24', readMinutes: 5 },
  { path: '/c', title: 'Client intake for law firms', answer: 'Private AI for intake.', topic: 'private-ai', published: '2026-12-24', readMinutes: 6 },
];

test('search filters as you type, ignoring case, and every word must match', () => {
  assert.deepEqual(filterArticles(LIST, { query: 'INVOICE' }).map((a) => a.path), ['/b']);
  assert.deepEqual(filterArticles(LIST, { query: 'private intake' }).map((a) => a.path), ['/c']);
  assert.deepEqual(filterArticles(LIST, { query: 'private pricing' }), []);
  assert.equal(filterArticles(LIST, { query: '   ' }).length, 3);
});

test('search also matches the topic name on the card', () => {
  assert.deepEqual(filterArticles(LIST, { query: 'automation ideas' }).map((a) => a.path), ['/b']);
});

test('a topic chip keeps only that topic; an unknown topic means all topics', () => {
  assert.deepEqual(filterArticles(LIST, { topic: 'pricing' }).map((a) => a.path), ['/a']);
  assert.equal(filterArticles(LIST, { topic: 'nope' }).length, 3);
  assert.equal(filterArticles(LIST, { topic: null }).length, 3);
  assert.deepEqual(filterArticles(LIST, { topic: 'pricing', query: 'invoice' }), []);
});

test('Newest puts the latest first and keeps written order on a tie; A–Z sorts by title', () => {
  assert.deepEqual(filterArticles(LIST).map((a) => a.path), ['/a', '/c', '/b']);
  assert.deepEqual(filterArticles(LIST, { sort: 'az' }).map((a) => a.path), ['/a', '/b', '/c']);
});

test('chip counts: "All topics" is the whole list and the topics add up to it', () => {
  const c = topicCounts(ARTICLES);
  assert.equal(c.all, ARTICLES.length);
  assert.equal(TOPICS.reduce((n, t) => n + c[t.id], 0), ARTICLES.length);
  for (const t of TOPICS) assert.ok(c[t.id] >= 1, `${t.name} is empty`);
});

test('the topics are the six owners browse by, in order', () => {
  assert.deepEqual(TOPICS.map((t) => t.name), ['Getting started', 'Compare tools', 'By business', 'Pricing', 'Private AI', 'Automation ideas']);
  assert.equal(isTopic('pricing'), true);
  assert.equal(isTopic('nope'), false);
  assert.equal(isTopic(undefined), false);
});

test('the URL holds the state, and leaves out what is at its default', () => {
  assert.equal(hubHref({}), '/articles');
  assert.equal(hubHref({ query: '  zapier ', topic: 'compare-tools', sort: 'az' }), '/articles?q=zapier&topic=compare-tools&sort=az');
  assert.equal(hubHref({ topic: 'nope', sort: 'newest' }), '/articles');
});

test('the real list: every article has a title, a one-line answer, a date and a read time; three are featured', () => {
  for (const a of ARTICLES) {
    assert.ok(a.title && a.answer, a.path);
    assert.match(a.published, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(a.readMinutes >= 2, `${a.path} reads in ${a.readMinutes} min`);
  }
  assert.equal(ARTICLES.filter((a) => a.featured).length, 3);
  assert.deepEqual(copyViolations(ARTICLES), {});
  assert.deepEqual(copyViolations(TOPICS), {});
  assert.deepEqual(copyViolations(ARTICLES_META), {});
  assert.ok(ARTICLES_META.title.length < 60);
});

test('dates and read times read the way the cards show them', () => {
  assert.equal(shortDate('2026-12-05'), '05 Dec 2026');
  assert.equal(readMinutes('one two'), 1);
  assert.equal(readMinutes(Array(460).fill('word').join(' ')), 2);
});

test('the hub structured data lists every article in order at its absolute URL', () => {
  const ld = collectionJsonLd('/articles', 'A', 'B', LIST) as {
    url: string;
    mainEntity: { itemListElement: Array<{ position: number; url: string }> };
  };
  assert.equal(ld.url, 'https://console.getoffgridai.co/articles');
  assert.deepEqual(ld.mainEntity.itemListElement.map((i) => i.position), [1, 2, 3]);
  assert.equal(ld.mainEntity.itemListElement[1].url, 'https://console.getoffgridai.co/a');
});

test('a topic section shows "See all" only when it hides some articles, never "See all 1"', () => {
  assert.equal(SECTION_SIZE, 3);
  for (const n of [1, 2, 3]) {
    const s = topicSection(Array.from({ length: n }, (_, i) => i));
    assert.equal(s.seeAll, null, `${n} articles`);
    assert.equal(s.shown.length, n);
  }
  const four = topicSection([1, 2, 3, 4]);
  assert.equal(four.seeAll, 4);
  assert.deepEqual(four.shown, [1, 2, 3]);
  // On the real hub, every link that does show counts more than the section shows.
  for (const t of TOPICS) {
    const { seeAll } = topicSection(filterArticles(ARTICLES, { topic: t.id }));
    if (seeAll !== null) assert.ok(seeAll > SECTION_SIZE, t.name);
  }
});

test('the hub draws "See all" from topicSection, behind its check, with no other count', async () => {
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(new URL('../src/app/articles/articles-hub.tsx', import.meta.url), 'utf8');
  assert.match(src, /topicSection\(items\)/);
  assert.match(src, /\{seeAll \? \(/);
  assert.match(src, /See all \{seeAll\}/);
  assert.doesNotMatch(src, /See all \{items\.length\}/);
});
