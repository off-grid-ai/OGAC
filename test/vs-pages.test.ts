import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { faqJsonLd } from '../src/lib/article-jsonld.ts';
import { ARTICLES } from '../src/lib/articles.ts';
import { COMPARE_PAGES, otherComparisons, type VsCopy } from '../src/lib/compare-pages.ts';
import { LANDING } from '../src/lib/landing-copy.ts';
import { allStrings, copyViolations, wordCount } from '../src/lib/owner-copy-rules.ts';
import { MANAGED_PRICE } from '../src/lib/price.ts';
import { isPublicPath } from '../src/lib/route-access.ts';
import { INDEXED_PATHS } from '../src/lib/site-meta.ts';
import { GUMLOOP, VS_GUMLOOP } from '../src/lib/vs-gumloop-copy.ts';
import { REPLIT, VS_REPLIT_LOVABLE } from '../src/lib/vs-replit-lovable-copy.ts';
import { VS_ZAPIER_AGENTS, ZAPIER } from '../src/lib/vs-zapier-agents-copy.ts';

// The shared comparison pages: OGAC vs Gumloop, vs Zapier Agents, vs Replit and Lovable. Same owner copy
// rules as the home page, answer first, led by built for you, private AI and nothing to look after, an
// honest "when they win", FAQ JSON-LD from what the reader sees, and all four comparisons linked.

const PAGES: ReadonlyArray<{ c: VsCopy; dir: string; rivalPrice: string }> = [
  { c: VS_GUMLOOP, dir: 'ogac-vs-gumloop', rivalPrice: GUMLOOP.pro },
  { c: VS_ZAPIER_AGENTS, dir: 'ogac-vs-zapier-agents', rivalPrice: ZAPIER.team.monthly },
  { c: VS_REPLIT_LOVABLE, dir: 'ogac-vs-replit-and-lovable', rivalPrice: REPLIT.core.monthly },
];

for (const { c, dir, rivalPrice } of PAGES) {
  const name = c.rival;

  test(`${name}: breaks none of the owner copy rules`, () => {
    assert.deepEqual(copyViolations(c), {});
  });

  test(`${name}: never sells against credits (OGAC's AI runs on Boost credits)`, () => {
    const bad = allStrings(c).filter((s) =>
      /no credits|never credits|no per-run|no surprises|flat price|bill stays|however often/i.test(
        s,
      ),
    );
    assert.deepEqual(bad, []);
    assert.ok(allStrings(c).some((s) => s.includes('Boost credits')));
  });

  test(`${name}: reads for two minutes, at least 450 words a reader sees`, () => {
    const { meta: _meta, path: _path, ...visible } = c;
    const n = wordCount(allStrings(visible));
    assert.ok(n >= 450, `only ${n} words`);
  });

  test(`${name}: search metadata fits and names both products`, () => {
    assert.ok(c.meta.title.length < 60, c.meta.title);
    const d = c.meta.description.length;
    assert.ok(d >= 70 && d <= 160, `description is ${d} characters`);
    assert.match(c.meta.title, /^OGAC vs /);
    assert.match(c.hero.headline, /^OGAC vs /);
  });

  test(`${name}: answers first, led by built for you and private AI, with both prices`, () => {
    const a = c.hero.answer;
    assert.match(a, /^Pick OGAC/);
    assert.match(a, /first five automations are built for you in 14 days at no cost/);
    assert.match(a, /Boost/);
    assert.ok(a.includes(`${MANAGED_PRICE} a month`));
    assert.match(a, /Pick (Gumloop|Zapier Agents|Replit or Lovable)/);
    assert.ok(a.includes(rivalPrice), rivalPrice);
    assert.equal(c.month.ours.price, MANAGED_PRICE);
  });

  test(`${name}: the table leads with who builds it, keeps it working and where the AI runs, sourced`, () => {
    const topics = c.compare.rows.map((r) => r.topic);
    assert.equal(topics[0], 'Who builds it');
    for (const t of ['Who keeps it working', 'Where the AI runs', 'What you pay'])
      assert.ok(topics.includes(t), t);
    assert.ok(topics.indexOf('Where the AI runs') < topics.indexOf('What you pay'));
    assert.ok(c.compare.sources.length >= 1);
    for (const s of c.compare.sources) assert.match(s.href, /^https:\/\//);
  });

  test(`${name}: says when the rival is the better pick`, () => {
    assert.ok(c.rivalWins.items.length >= 3);
  });

  test(`${name}: FAQ JSON-LD mirrors the visible FAQ item for item`, () => {
    const ld = faqJsonLd(c.faq.items) as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    assert.equal(ld.mainEntity.length, c.faq.items.length);
    ld.mainEntity.forEach((q, i) => {
      assert.equal(q.name, c.faq.items[i].q);
      assert.equal(q.acceptedAnswer.text, c.faq.items[i].a);
    });
    assert.ok(c.faq.items.length >= 5);
  });

  test(`${name}: in the sitemap, public, in the footer and on the articles hub under Compare tools`, () => {
    assert.ok((INDEXED_PATHS as readonly string[]).includes(c.path));
    assert.equal(isPublicPath(c.path), true);
    assert.ok(LANDING.footerLinks.some((l) => l.href === c.path && l.group === 'Compare'));
    assert.equal(ARTICLES.find((a) => a.path === c.path)?.topic, 'compare-tools');
  });

  test(`${name}: the route renders the shared comparison layout`, () => {
    const file = new URL(`../src/app/${dir}/page.tsx`, import.meta.url);
    assert.ok(existsSync(file));
    const src = readFileSync(file, 'utf8');
    assert.match(src, /articleMetadata\(/);
    assert.match(src, /<VsPage c=\{/);
  });
}

test('every comparison page links to the other three', () => {
  assert.equal(COMPARE_PAGES.length, 4);
  for (const p of COMPARE_PAGES) {
    const others = otherComparisons(p.path).map((o) => o.path);
    assert.equal(others.length, 3);
    assert.ok(!others.includes(p.path));
  }
  const layout = readFileSync(new URL('../src/app/_landing/vs-page.tsx', import.meta.url), 'utf8');
  assert.match(layout, /<CompareLinks path=\{c\.path\} \/>/);
  assert.match(layout, /<ArticleJsonLd c=\{c\} \/>/);
  for (const part of ['AnswerHero', 'BookingSteps', 'ArticleFaq', 'ArticleClose'])
    assert.match(layout, new RegExp(`<${part}\\s`));
  assert.match(layout, /track="pricing"/);
  assert.doesNotMatch(layout, /<form|<input/);
});
