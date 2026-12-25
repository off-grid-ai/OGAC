import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { articleJsonLd, FLAT_PRICE, FLAT_PRICE_PATH, faqJsonLd, jsonLdScript } from '../src/lib/flat-price-copy.ts';
import { LANDING } from '../src/lib/landing-copy.ts';
import { allStrings, copyViolations, wordCount } from '../src/lib/owner-copy-rules.ts';
import { INDEXED_PATHS, SITE_URL } from '../src/lib/site-meta.ts';

// The article page "AI automation built and run for one monthly fee" (at the old flat-price URL). It is held to the same owner
// copy rules as the home page, and its structured data is built from what the reader sees.

const STRINGS = allStrings(FLAT_PRICE);

test('the copy breaks none of the owner copy rules the home page follows', () => {
  assert.deepEqual(copyViolations(FLAT_PRICE), {});
});

test('it is a real article: at least 450 words a reader sees', () => {
  // meta is for search results, not the page, so it does not count.
  const { meta: _meta, path: _path, ...visible } = FLAT_PRICE;
  const n = wordCount(allStrings(visible));
  assert.ok(n >= 450, `only ${n} words`);
});

test('search metadata fits the result: title under 60, description 70 to 160 characters', () => {
  assert.ok(FLAT_PRICE.meta.title.length < 60, FLAT_PRICE.meta.title);
  const d = FLAT_PRICE.meta.description.length;
  assert.ok(d >= 70 && d <= 160, `description is ${d} characters`);
  assert.match(FLAT_PRICE.meta.title, /one monthly fee/i);
  assert.match(FLAT_PRICE.meta.description, /Boost credits/);
});

test('it answers the question first: the opening names the product, the monthly fee and Boost credits', () => {
  const a = FLAT_PRICE.hero.answer;
  assert.match(a.split('. ')[0], /\bOGAC\b/);
  assert.match(a.split('. ')[0], /\$149\.50 a month/);
  assert.match(a, /Boost credits/);
  assert.match(a, /zero data retention/);
  assert.match(a, /first five are built for you in 14 days at no cost/);
});

test('our price is one number everywhere, and it matches the home page', () => {
  // Rival rows quote rival prices (Zapier is $103.50), so they are left out; the takeaway's Lindy $250 is not a $X.XX price.
  const rivalStrings = new Set(allStrings(FLAT_PRICE.compare.rows.slice(1)));
  const ourPrices = STRINGS.filter((s) => !rivalStrings.has(s)).flatMap((s) => s.match(/\$\d+\.\d\d/g) ?? []);
  assert.ok(ourPrices.length > 3);
  assert.deepEqual([...new Set(ourPrices)], [LANDING.price.managed.price]);
});

test('the comparison: ours first, every rival linked to its own pricing page, none built for you', () => {
  const [ours, ...rivals] = FLAT_PRICE.compare.rows;
  assert.equal(ours.tool, LANDING.product);
  assert.ok('ours' in ours && ours.ours);
  assert.deepEqual(
    rivals.map((r) => r.tool),
    ['Lindy', 'Gumloop', 'Zapier', 'Relevance AI'],
  );
  for (const r of rivals) {
    assert.ok('source' in r && r.source, `${r.tool} has no source`);
    assert.match(r.source.href, /^https:\/\//);
    assert.match(r.builtForYou, /^No/);
    assert.equal(r.pays.split(' ').length > 3, true);
  }
  // Rivals are never named in a heading; comparisons live in the body.
  for (const h of [FLAT_PRICE.hero.headline, FLAT_PRICE.why.heading, FLAT_PRICE.compare.heading, FLAT_PRICE.happens.heading, FLAT_PRICE.faq.heading, FLAT_PRICE.close.heading]) {
    assert.doesNotMatch(h, /Lindy|Gumloop|Zapier|Relevance/);
  }
  assert.equal(FLAT_PRICE.compare.columns.length, 4);
});

test('the five-person Lindy figure in the takeaway is the per-user price times five, rounded', () => {
  const lindy = FLAT_PRICE.compare.rows.find((r) => r.tool === 'Lindy');
  const perUser = Number(lindy?.pays.match(/\$(\d+\.\d\d)/)?.[1]);
  assert.equal(Math.round(perUser * 5), 250);
  assert.match(FLAT_PRICE.compare.takeaway, /five-person team on Lindy starts at about \$250/);
});

test('FAQ JSON-LD mirrors the visible FAQ item for item', () => {
  const ld = faqJsonLd(FLAT_PRICE.faq.items) as { '@type': string; mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }> };
  assert.equal(ld['@type'], 'FAQPage');
  assert.equal(ld.mainEntity.length, FLAT_PRICE.faq.items.length);
  ld.mainEntity.forEach((q, i) => {
    assert.equal(q.name, FLAT_PRICE.faq.items[i].q);
    assert.equal(q.acceptedAnswer.text, FLAT_PRICE.faq.items[i].a);
  });
  assert.ok(FLAT_PRICE.faq.items.length >= 5);
});

test('Article JSON-LD points at the canonical URL with the visible headline', () => {
  const ld = articleJsonLd(FLAT_PRICE) as Record<string, unknown>;
  assert.equal(ld['@type'], 'Article');
  assert.equal(ld.url, `${SITE_URL}${FLAT_PRICE_PATH}`);
  assert.equal(ld.headline, FLAT_PRICE.hero.headline);
  assert.equal(ld.dateModified, FLAT_PRICE.meta.modified);
});

test('jsonLdScript never lets a value close the script tag, and stays valid JSON', () => {
  const s = jsonLdScript(faqJsonLd([{ q: 'a</script><script>x', a: 'b' }]));
  assert.doesNotMatch(s, /<\/script>/i);
  assert.equal((JSON.parse(s) as { mainEntity: Array<{ name: string }> }).mainEntity[0].name, 'a</script><script>x');
});

test('the page is in the sitemap list and the home page links to it', () => {
  assert.ok((INDEXED_PATHS as readonly string[]).includes(FLAT_PRICE_PATH));
  assert.ok(LANDING.footerLinks.some((l) => l.href === FLAT_PRICE_PATH));
});

test('the route renders this copy through the shared article parts: one ask, tracked buttons, no form', () => {
  const file = new URL('../src/app/ai-automation-flat-price/page.tsx', import.meta.url);
  assert.ok(existsSync(file));
  const page = readFileSync(file, 'utf8');
  // The article parts render the home page's owner parts (steps, questions, close), so read both.
  const parts = ['article-parts', 'owner-parts']
    .map((f) => readFileSync(new URL(`../src/app/_landing/${f}.tsx`, import.meta.url), 'utf8'))
    .join('\n');
  assert.match(page, /FLAT_PRICE/);
  assert.match(page, /track="pricing"/); // the comparison has its own Book a call
  for (const use of ['articleMetadata(c)', '<ArticleJsonLd c={c} />', '<AnswerHero', '<BookingSteps c={c} />', '<ArticleFaq c={c}', '<ArticleClose c={c} />']) {
    assert.ok(page.includes(use), `page is missing ${use}`);
  }
  // The shared parts carry the canonical, the FAQ JSON-LD, every tracked button and both offer views.
  assert.match(parts, /alternates: \{ canonical \}/);
  assert.match(parts, /faqJsonLd\(c\.faq\.items\)/);
  for (const t of ['hero', 'offer', 'faq', 'footer']) assert.match(parts, new RegExp(`track="${t}"`));
  for (const p of ['hero', 'lower']) assert.match(parts, new RegExp(`OfferViewed\\s+position="${p}"`));
  for (const src of [page, parts]) assert.doesNotMatch(src, /<form|<input|<textarea|<select/);
});

test('the side-by-side table says the same as the sentences it shortens', () => {
  for (const r of FLAT_PRICE.compare.rows) {
    assert.equal(r.short.built, r.builtForYou.startsWith('Yes'), r.tool);
    if (r.short.month !== 'Ask sales') {
      const price = r.short.month.replace(/ a user$/, '');
      assert.ok(r.pays.startsWith(price), `${r.tool}: ${r.pays} vs ${r.short.month}`);
    } else {
      assert.match(r.pays, /No public price/);
    }
    assert.equal(r.short.kept, Boolean('ours' in r && r.ours), r.tool);
  }
});
