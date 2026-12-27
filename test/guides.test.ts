import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { articleJsonLd, faqJsonLd } from '../src/lib/article-jsonld.ts';
import { ARTICLES, ARTICLES_PATH } from '../src/lib/articles.ts';
import { FLAT_PRICE } from '../src/lib/flat-price-copy.ts';
import { GUIDES, guideAt } from '../src/lib/guides/index.ts';
import { LANDING } from '../src/lib/landing-copy.ts';
import { allStrings, copyViolations, wordCount } from '../src/lib/owner-copy-rules.ts';
import { isPublicPath } from '../src/lib/route-access.ts';
import { absoluteUrl, INDEXED_PATHS } from '../src/lib/site-meta.ts';
import { nextRedirects } from '../src/modules/route-migrations.mjs';

// The guides: twelve pages, each answering one buyer question first, held to the same owner copy
// rules as the home page, with our one price, every rival figure from that rival's own pricing page,
// and FAQ and Article structured data built from what the reader sees.

const OURS = LANDING.price.managed.price;
// Rival figures, word for word from each rival's live pricing page (linked in the guide's sources).
const RIVAL_FIGURES = new Set(['$29.99', '$19.99', '$103.50', '$69', '$9', '$1.80', '$49.99', '$10', '$50', '$249.95', '€20', '€50', '€667']);
const RIVAL_SOURCES: Record<string, string> = {
  Zapier: 'https://zapier.com/pricing',
  Make: 'https://www.make.com/en/pricing',
  n8n: 'https://n8n.io/pricing/',
  Lindy: 'https://www.lindy.ai/pricing',
  Gumloop: 'https://www.gumloop.com/pricing',
  'Relevance AI': 'https://relevanceai.com/pricing',
};
const visible = (g: (typeof GUIDES)[number]) => {
  const { meta: _meta, path: _path, ...rest } = g;
  return allStrings(rest);
};
const routeFile = (path: string) => new URL(`../src/app${path}/page.tsx`, import.meta.url);

test('there are twelve guides, each at its own path', () => {
  assert.equal(GUIDES.length, 12);
  assert.equal(new Set(GUIDES.map((g) => g.path)).size, GUIDES.length);
  for (const g of GUIDES) assert.equal(guideAt(g.path), g);
  assert.throws(() => guideAt('/nope'));
});

for (const g of GUIDES) {
  test(`${g.path}: breaks none of the owner copy rules`, () => {
    assert.deepEqual(copyViolations(g), {});
  });

  test(`${g.path}: 900 to 1,400 words a reader sees`, () => {
    const n = wordCount(visible(g));
    assert.ok(n >= 900 && n <= 1400, `${n} words`);
  });

  test(`${g.path}: search metadata fits the result and names OGAC`, () => {
    assert.ok(g.meta.title.length < 60, g.meta.title);
    const d = g.meta.description.length;
    assert.ok(d >= 70 && d <= 160, `description is ${d} characters`);
    assert.match(g.meta.description, /\bOGAC\b/);
  });

  test(`${g.path}: answers first, naming OGAC, the 14-day offer and the one price`, () => {
    const a = g.hero.answer;
    assert.match(a.split('. ').slice(0, 2).join('. '), /\bOGAC\b/, 'OGAC is named in the first two sentences');
    assert.match(a, /14 days/);
    assert.match(a, /no cost/);
    assert.ok(a.includes(OURS), 'the answer states the flat price');
    const words = wordCount([a]);
    assert.ok(words >= 35 && words <= 75, `answer is ${words} words`);
  });

  test(`${g.path}: one price of ours, and every other figure is a sourced rival figure`, () => {
    const figures = allStrings(g).flatMap((s) => s.match(/[$€]\d[\d,]*(\.\d\d)?/g) ?? []);
    for (const f of figures) assert.ok(f === OURS || RIVAL_FIGURES.has(f), `unsourced figure ${f}`);
    // Links to our other guides may name a rival; the claims on this page are what need a source.
    const { related: _related, ...claims } = g;
    const text = allStrings(claims).join(' ');
    for (const [rival, href] of Object.entries(RIVAL_SOURCES)) {
      if (new RegExp(`\\b${rival}\\b`).test(text))
        assert.ok(g.sources.some((s) => s.href === href), `${rival} is named but its pricing page isn't linked`);
    }
    for (const s of g.sources) assert.match(s.href, /^https:\/\//);
  });

  test(`${g.path}: FAQ and Article JSON-LD mirror what the reader sees`, () => {
    assert.ok(g.faq.items.length >= 5 && g.faq.items.length <= 7);
    const ld = faqJsonLd(g.faq.items) as { mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }> };
    ld.mainEntity.forEach((q, i) => {
      assert.equal(q.name, g.faq.items[i].q);
      assert.equal(q.acceptedAnswer.text, g.faq.items[i].a);
    });
    const art = articleJsonLd(g) as { url: string; headline: string };
    assert.equal(art.url, absoluteUrl(g.path));
    assert.equal(art.headline, g.hero.headline);
  });

  test(`${g.path}: links only to pages that exist, and the steps are the shared 14-day offer`, () => {
    assert.ok(g.related.length >= 2 && g.related.length <= 4);
    for (const r of g.related) {
      assert.ok(r.href !== g.path, 'links to itself');
      assert.ok((INDEXED_PATHS as readonly string[]).includes(r.href), `${r.href} is not a page`);
    }
    assert.equal(g.happens, FLAT_PRICE.happens);
    assert.ok(g.sections.length >= 3);
    assert.equal(new Set(g.sections.map((s) => s.id)).size, g.sections.length);
  });

  test(`${g.path}: the route renders this guide through the shared guide page`, () => {
    assert.ok(existsSync(routeFile(g.path)), `no route at ${g.path}`);
    const src = readFileSync(routeFile(g.path), 'utf8');
    assert.match(src, new RegExp(`guideRoute\\('${g.path}'\\)`));
    assert.match(src, /export \{ metadata \}/);
    assert.doesNotMatch(src, /<form|<input/);
  });
}

test('the guide page carries the structured data, the shared parts and no form', () => {
  const src = readFileSync(new URL('../src/app/_landing/guide-page.tsx', import.meta.url), 'utf8');
  assert.match(src, /<ArticleJsonLd c=\{c\} \/>/);
  for (const part of ['AnswerHero', 'BookingSteps', 'ArticleFaq', 'ArticleClose']) assert.match(src, new RegExp(`<${part}\\s`));
  assert.doesNotMatch(src, /<form|<input/);
});

test('every /articles entry resolves: a route, in the sitemap, public, and carrying FAQ schema', () => {
  assert.ok(ARTICLES.length >= 11);
  for (const a of ARTICLES) {
    assert.ok(existsSync(routeFile(a.path)), `no route at ${a.path}`);
    assert.ok((INDEXED_PATHS as readonly string[]).includes(a.path), `${a.path} is not in the sitemap`);
    assert.equal(isPublicPath(a.path), true, `${a.path} is not public`);
    const src = readFileSync(routeFile(a.path), 'utf8');
    assert.ok(/<ArticleJsonLd c=\{c\} \/>/.test(src) || /guideRoute\(/.test(src) || /<VsPage c=\{/.test(src), `${a.path} has no FAQ schema`);
  }
});

test('the hub is in the sitemap, public, in the header and footer, and /guides lands on it', () => {
  assert.ok((INDEXED_PATHS as readonly string[]).includes(ARTICLES_PATH));
  assert.equal(isPublicPath(ARTICLES_PATH), true);
  assert.ok(existsSync(routeFile(ARTICLES_PATH)));
  const shell = readFileSync(new URL('../src/app/_landing/site-shell.tsx', import.meta.url), 'utf8');
  assert.match(shell, /ARTICLES_LINK = \{ label: 'Articles', href: '\/articles' \}/);
  assert.match(shell, /href=\{ARTICLES_LINK\.href\}/);
  assert.ok(LANDING.footerLinks.some((l) => l.href === ARTICLES_PATH), 'the footer lists Articles');
  const r = nextRedirects().find((x: { source: string }) => x.source === '/guides');
  assert.deepEqual(r, { source: '/guides', destination: '/articles', permanent: true });
});
