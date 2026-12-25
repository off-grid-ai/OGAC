import assert from 'node:assert/strict';
import test from 'node:test';
import { LANDING } from '../src/lib/landing-copy.ts';

import { allStrings, offendersOf, type OwnerCopyRule } from '../src/lib/owner-copy-rules.ts';

// The rules come from the settled positioning (docs/POSITIONING.md): the owner's words, one ask. They
// live in src/lib/owner-copy-rules.ts so the home page and the article pages share one definition.
const STRINGS = allStrings(LANDING);
const breaks = (rule: OwnerCopyRule) => offendersOf(STRINGS, rule);

const RULES: Array<[string, OwnerCopyRule]> = [
  ['no em dashes (plain punctuation)', 'emDash'],
  ['no enterprise or infrastructure words: the buyer is an owner with a team under 10', 'enterprise'],
  ['no builder words', 'builder'],
  ['no hype words', 'hype'],
  ['the company that runs it in production is never named or hinted at', 'namedCustomer'],
  ['never names the underlying open-source engines', 'ossEngines'],
  ['no defensive or dated copy', 'defensive'],
  ['never promises "no credits" or a bill that never moves: the AI runs on Boost credits', 'creditClaim'],
];
for (const [name, rule] of RULES) test(name, () => assert.deepEqual(breaks(rule), []));

test('one ask: the CTA is "Book a call", with no form or "Get started" anywhere', () => {
  assert.equal(LANDING.cta, 'Book a call');
  assert.deepEqual(breaks('otherAsks'), []);
});

test('the settled headline and offer are present verbatim', () => {
  assert.equal(LANDING.hero.headline, "Describe your busywork. It's built and running. Your clients' data stays confidential.");
  assert.match(LANDING.hero.offer, /first five .*in 14 days, at no cost/);
  assert.equal(LANDING.hero.forWho, 'For owners with a team under 10');
});

test('the four reasons are the settled four, in order', () => {
  const names = LANDING.reasons.items.map((r) => r.name);
  assert.deepEqual(names, [
    'Done for you in 14 days',
    'Nothing to look after',
    'Private all the way to the AI',
    "Describe it and it's built",
  ]);
  assert.match(LANDING.reasons.items[2].body, /Boost/);
  assert.match(LANDING.reasons.items[2].body, /zero data retention/);
  // The AI runs on Boost credits; the monthly fee covers the building and running (Mac, 25 Dec 2026).
  assert.match(LANDING.reasons.items[1].body, /Boost credits/);
});

test('price: Managed is $149.50 a month, the AI on Boost credits; self-install is free for up to 25', () => {
  assert.equal(LANDING.price.managed.price, '$149.50');
  assert.equal(LANDING.price.managed.suffix, 'a month');
  assert.equal(LANDING.price.selfInstall.price, 'Free');
  assert.match(LANDING.price.selfInstall.suffix, /25 people/);
  // Every place that states the Managed price states the same number.
  const prices = STRINGS.flatMap((s) => s.match(/\$\d[\d,.]*/g) ?? []);
  assert.ok(prices.length > 0);
  assert.deepEqual([...new Set(prices)], ['$149.50']);
});

test('price says why Managed beats doing it yourself, a tool you build and hiring help', () => {
  const why = LANDING.price.why.map((w) => w.instead).join(' | ');
  for (const alt of [/yourself/, /build/, /hiring/]) assert.match(why, alt);
  const covers = LANDING.price.managed.features.join(' ');
  for (const part of [/[Bb]uilt for you/, /running for you/, /Boost credits/, /zero data retention/]) assert.match(covers, part);
  assert.match(LANDING.price.offer, /first five/);
});

test('the objections the buyer raises are all answered', () => {
  const qs = LANDING.questions.items.map((i) => i.q).join(' | ');
  for (const q of [/server/i, /really work/i, /move everything/i, /behind this/i]) assert.match(qs, q);
});

test('the product is "OGAC", never "Off Grid AI Console" or "Console"; the company is "Off Grid AI", never bare "Off Grid"', () => {
  assert.equal(LANDING.brand, 'Off Grid AI');
  assert.equal(LANDING.product, 'OGAC');
  assert.deepEqual(breaks('bareBrand'), []);
  assert.deepEqual(breaks('consoleName'), []);
});

test('the README a GitHub visitor sees calls the product OGAC, never "Off Grid AI Console"', async () => {
  const { readFileSync } = await import('node:fs');
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  assert.equal(readme.split('\n')[0], '# OGAC');
  assert.doesNotMatch(readme, /Off Grid AI Console/);
});

test('the home page declares its canonical, like the article pages', async () => {
  const { readFileSync } = await import('node:fs');
  const { absoluteUrl } = await import('../src/lib/site-meta.ts');
  const home = readFileSync(new URL('../src/app/page.tsx', import.meta.url), 'utf8');
  assert.match(home, /alternates: \{ canonical: absoluteUrl\('\/'\) \}/);
  assert.equal(absoluteUrl('/'), 'https://console.getoffgridai.co/');
});

test('every footer link sits in a footer group, and every group has a link', () => {
  const groups = new Set(LANDING.footerGroups);
  for (const l of LANDING.footerLinks) assert.ok(groups.has(l.group), l.label);
  for (const g of groups) assert.ok(LANDING.footerLinks.some((l) => l.group === g), g);
});

test('the confidentiality promise in the headline is explained right under the button, in the same words the privacy reason proves', () => {
  assert.match(LANDING.hero.headline, /confidential/);
  assert.match(LANDING.trust.privacy, /keeps it or trains on it/);
  assert.ok(LANDING.reasons.items.some((r) => /keeps it or trains on it/.test(r.body ?? '')));
});
