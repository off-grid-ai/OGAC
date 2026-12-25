import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { faqJsonLd } from '../src/lib/article-jsonld.ts';
import { FLAT_PRICE } from '../src/lib/flat-price-copy.ts';
import { LANDING } from '../src/lib/landing-copy.ts';
import { allStrings, copyViolations, wordCount } from '../src/lib/owner-copy-rules.ts';
import { isPublicPath } from '../src/lib/route-access.ts';
import { INDEXED_PATHS } from '../src/lib/site-meta.ts';
import { LINDY, TEAM_OF_FIVE_ON_LINDY, VS_LINDY, VS_LINDY_PATH } from '../src/lib/vs-lindy-copy.ts';

// The comparison page "OGAC vs Lindy". Same owner copy rules as the home page, answer
// first, a fair table, an honest "when Lindy is the better pick", and FAQ JSON-LD from what the reader sees.

test('the copy breaks none of the owner copy rules the home page follows', () => {
  assert.deepEqual(copyViolations(VS_LINDY), {});
});

test('it reads for two minutes: at least 450 words a reader sees', () => {
  const { meta: _meta, path: _path, ...visible } = VS_LINDY;
  const n = wordCount(allStrings(visible));
  assert.ok(n >= 450, `only ${n} words`);
});

test('search metadata fits the result and names both products', () => {
  assert.ok(VS_LINDY.meta.title.length < 60, VS_LINDY.meta.title);
  const d = VS_LINDY.meta.description.length;
  assert.ok(d >= 70 && d <= 160, `description is ${d} characters`);
  for (const s of [VS_LINDY.meta.title, VS_LINDY.hero.headline]) assert.match(s, /OGAC vs Lindy/);
});

test('it answers the question first: who should pick which, with both prices, in the opening', () => {
  const [first, second, third] = VS_LINDY.hero.answer.split('. ');
  assert.match(first, /^Pick OGAC/);
  assert.match(second, /first five automations are built for you in 14 days at no cost/);
  assert.ok(second.includes(`${LANDING.price.managed.price} a month`));
  assert.match(third, /^Pick Lindy/);
  assert.ok(third.includes(`$${LINDY.perUser}`));
});

test('the five-person Lindy month is derived from the per-user price, everywhere it shows', () => {
  assert.equal(TEAM_OF_FIVE_ON_LINDY, '$249.95');
  assert.equal(VS_LINDY.month.lindy.price, TEAM_OF_FIVE_ON_LINDY);
  assert.equal(VS_LINDY.month.ours.price, LANDING.price.managed.price);
  const team = VS_LINDY.compare.rows.find((r) => r.topic === 'A team of five');
  assert.ok(team?.lindy.startsWith(TEAM_OF_FIVE_ON_LINDY));
  assert.ok(VS_LINDY.faq.items[0].a.includes(TEAM_OF_FIVE_ON_LINDY));
});

test('the table covers done for you, the monthly fee with the AI on Boost credits, and privacy, sourced to Lindy', () => {
  const topics = VS_LINDY.compare.rows.map((r) => r.topic);
  for (const t of ['Who builds it', 'What you pay', 'When you use more', 'Where the AI runs'])
    assert.ok(topics.includes(t), t);
  const all = allStrings(VS_LINDY.compare.rows).join(' ');
  for (const s of [
    'We build your first five in 14 days',
    'Boost credits',
    'Boost',
    'zero data retention',
    LINDY.creditsPerUser,
    LINDY.topUp,
  ]) {
    assert.ok(all.includes(s), s);
  }
  assert.equal(VS_LINDY.compare.source.href, 'https://www.lindy.ai/pricing');
  assert.deepEqual(VS_LINDY.compare.columns.slice(1), ['OGAC', 'Lindy']);
});

test('our price is one number everywhere, and it matches the home page', () => {
  // Every $X.XX on the page is either our one price or a Lindy figure derived from its per-user price.
  const lindyPrices = new Set([1, 2, 5].map((n) => `$${(LINDY.perUser * n).toFixed(2)}`));
  const ours = allStrings(VS_LINDY)
    .flatMap((s) => s.match(/\$\d[\d,]*\.\d\d/g) ?? [])
    .filter((p) => !lindyPrices.has(p));
  assert.ok(ours.length > 3);
  assert.deepEqual([...new Set(ours)], [LANDING.price.managed.price]);
});

test('it says when Lindy is the better pick, and the light-use figure is two seats', () => {
  assert.ok(VS_LINDY.lindyWins.items.length >= 3);
  const two = VS_LINDY.lindyWins.items.find((i) => i.includes('Two Lindy seats'));
  assert.ok(two?.includes(`$${(LINDY.perUser * 2).toFixed(2)}`));
});

test('the steps are the same 14-day offer as the flat-price page', () => {
  assert.equal(VS_LINDY.happens, FLAT_PRICE.happens);
});

test('FAQ JSON-LD mirrors the visible FAQ item for item', () => {
  const ld = faqJsonLd(VS_LINDY.faq.items) as {
    mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
  };
  assert.equal(ld.mainEntity.length, VS_LINDY.faq.items.length);
  ld.mainEntity.forEach((q, i) => {
    assert.equal(q.name, VS_LINDY.faq.items[i].q);
    assert.equal(q.acceptedAnswer.text, VS_LINDY.faq.items[i].a);
  });
  assert.ok(VS_LINDY.faq.items.length >= 5);
});

test('it is in the sitemap, public, and linked from the home page and the flat-price page', () => {
  assert.ok((INDEXED_PATHS as readonly string[]).includes(VS_LINDY_PATH));
  assert.equal(isPublicPath(VS_LINDY_PATH), true);
  assert.ok(LANDING.footerLinks.some((l) => l.href === VS_LINDY_PATH));
  assert.equal(VS_LINDY.compare.more.href, FLAT_PRICE.path);
});

test('the route renders this copy with the shared parts, one ask and the tracked buttons', () => {
  const file = new URL('../src/app/ogac-vs-lindy/page.tsx', import.meta.url);
  assert.ok(existsSync(file));
  const src = readFileSync(file, 'utf8');
  assert.match(src, /VS_LINDY/);
  assert.match(src, /articleMetadata\(c\)/);
  assert.match(src, /<ArticleJsonLd c=\{c\} \/>/);
  for (const part of ['AnswerHero', 'BookingSteps', 'ArticleFaq', 'ArticleClose']) {
    assert.match(src, new RegExp(`<${part}\\s`));
  }
  assert.match(src, /track="pricing"/);
  assert.doesNotMatch(src, /<form|<input/);
});
