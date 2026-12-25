import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { articleJsonLd, faqJsonLd } from '../src/lib/article-jsonld.ts';
import { FIRST_FIVE, FIRST_FIVE_PATH } from '../src/lib/first-five-copy.ts';
import { LANDING } from '../src/lib/landing-copy.ts';
import { allStrings, copyViolations, wordCount } from '../src/lib/owner-copy-rules.ts';
import { isPublicPath } from '../src/lib/route-access.ts';
import { INDEXED_PATHS, SITE_URL } from '../src/lib/site-meta.ts';

// "Pick your first five": the 14-day offer's menu of chores. Held to the same owner copy rules as the
// home page, grouped by the kinds of business we serve, and its structured data mirrors what the reader sees.

const STRINGS = allStrings(FIRST_FIVE);

test('the copy breaks none of the owner copy rules the home page follows', () => {
  assert.deepEqual(copyViolations(FIRST_FIVE), {});
});

test('it reads for two minutes: at least 450 words a reader sees', () => {
  const { meta: _meta, path: _path, ...visible } = FIRST_FIVE;
  const n = wordCount(allStrings(visible));
  assert.ok(n >= 450, `only ${n} words`);
});

test('the brand is OGAC: named in the answer, the description and the link home, never the old product name', () => {
  for (const s of STRINGS) assert.doesNotMatch(s, /Off Grid AI Console|\bConsole\b/, s);
  assert.match(FIRST_FIVE.hero.answer, /\bOGAC\b/);
  assert.match(FIRST_FIVE.meta.description, /\bOGAC\b/);
  assert.match(FIRST_FIVE.close.homeLink, /\bOGAC\b/);
});

test('search metadata fits the result: title under 60, description 70 to 160 characters', () => {
  assert.ok(FIRST_FIVE.meta.title.length < 60, FIRST_FIVE.meta.title);
  const d = FIRST_FIVE.meta.description.length;
  assert.ok(d >= 70 && d <= 160, `description is ${d} characters`);
});

test('it answers first: pick five, book a call, built in 14 days at no cost', () => {
  const a = FIRST_FIVE.hero.answer;
  assert.match(a.split('. ')[0], /five/i);
  assert.match(a, /Book a call/);
  assert.match(a, /14 days, at no cost/);
});

test('the chores are grouped by every kind of business we serve, every business first', () => {
  const groups = FIRST_FIVE.menu.groups;
  assert.deepEqual(
    groups.map((g) => g.id),
    ['every-business', 'consultancies', 'agencies', 'lawyers', 'financial-planners', 'brokers'],
  );
  for (const g of groups) {
    assert.ok(g.chores.length >= 5, `${g.name} has only ${g.chores.length} chores`);
    assert.equal(new Set(g.chores).size, g.chores.length, `${g.name} repeats a chore`);
    assert.match(g.id, /^[a-z-]+$/);
  }
  // The busywork owners name most is on the menu, in their words.
  const all = groups.flatMap((g) => g.chores).join(' ');
  for (const w of [/inbox/i, /invoice/i, /intake|enquiry/i, /follow-up/i, /numbers every Friday/i])
    assert.match(all, w);
});

test('our price is one number everywhere, and it matches the home page', () => {
  const prices = [...new Set(STRINGS.flatMap((s) => s.match(/\$\d+\.\d\d/g) ?? []))];
  assert.deepEqual(prices, [LANDING.price.managed.price]);
});

test('FAQ JSON-LD mirrors the visible FAQ item for item; Article JSON-LD points at the canonical URL', () => {
  const ld = faqJsonLd(FIRST_FIVE.faq.items) as {
    mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
  };
  assert.equal(ld.mainEntity.length, FIRST_FIVE.faq.items.length);
  ld.mainEntity.forEach((q, i) => {
    assert.equal(q.name, FIRST_FIVE.faq.items[i].q);
    assert.equal(q.acceptedAnswer.text, FIRST_FIVE.faq.items[i].a);
  });
  assert.ok(FIRST_FIVE.faq.items.length >= 5);
  const art = articleJsonLd(FIRST_FIVE) as Record<string, unknown>;
  assert.equal(art.url, `${SITE_URL}${FIRST_FIVE_PATH}`);
  assert.equal(art.headline, FIRST_FIVE.hero.headline);
});

test('it is public, in the sitemap, and the home page offer and footer link to it', () => {
  assert.ok(isPublicPath(FIRST_FIVE_PATH));
  assert.ok((INDEXED_PATHS as readonly string[]).includes(FIRST_FIVE_PATH));
  assert.equal(LANDING.offer.pickLink.href, FIRST_FIVE_PATH);
  assert.ok(LANDING.footerLinks.some((l) => l.href === FIRST_FIVE_PATH));
  const home = readFileSync(new URL('../src/app/page.tsx', import.meta.url), 'utf8');
  assert.match(home, /c\.offer\.pickLink/);
  const parts = readFileSync(new URL('../src/app/_landing/owner-parts.tsx', import.meta.url), 'utf8');
  assert.match(parts, /href=\{link\.href\}/);
});

test('the route renders this copy through the shared article parts: one ask, tracked buttons, no form', () => {
  const file = new URL('../src/app/pick-your-first-five/page.tsx', import.meta.url);
  assert.ok(existsSync(file));
  const page = readFileSync(file, 'utf8');
  // The article parts render the home page's owner parts (steps, questions, close), so read both.
  const parts = ['article-parts', 'owner-parts']
    .map((f) => readFileSync(new URL(`../src/app/_landing/${f}.tsx`, import.meta.url), 'utf8'))
    .join('\n');
  assert.match(page, /FIRST_FIVE/);
  for (const use of [
    'articleMetadata(c)',
    '<ArticleJsonLd c={c} />',
    '<AnswerHero',
    '<BookingSteps c={c} />',
    '<ArticleFaq c={c}',
    '<ArticleClose c={c} />',
  ]) {
    assert.ok(page.includes(use), `page is missing ${use}`);
  }
  // The shared parts carry the canonical, the FAQ JSON-LD, every tracked button and both offer views.
  assert.match(parts, /alternates: \{ canonical \}/);
  assert.match(parts, /faqJsonLd\(c\.faq\.items\)/);
  for (const t of ['hero', 'offer', 'faq', 'footer'])
    assert.match(parts, new RegExp(`track="${t}"`));
  for (const p of ['hero', 'lower']) assert.match(parts, new RegExp(`OfferViewed\\s+position="${p}"`));
  for (const src of [page, parts]) assert.doesNotMatch(src, /<form|<input|<textarea|<select/);
});
