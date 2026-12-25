import assert from 'node:assert/strict';
import test from 'node:test';
import { LANDING } from '../src/lib/landing-copy.ts';

// Walk every string value in the copy tree so the rules hold across ALL copy, not a hand-picked sample.
// The rules come from the settled positioning (docs/POSITIONING.md): the owner's words, one ask.
function allStrings(v: unknown, out: string[] = []): string[] {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) for (const x of v) allStrings(x, out);
  else if (v && typeof v === 'object') for (const x of Object.values(v)) allStrings(x, out);
  return out;
}
const STRINGS = allStrings(LANDING);
const offenders = (re: RegExp) => STRINGS.filter((s) => re.test(s));

test('no em dashes (plain punctuation)', () => {
  assert.deepEqual(offenders(/—/), []);
});

test('no enterprise or infrastructure words: the buyer is an owner with a team under 10', () => {
  const enterprise =
    /control plane|gateway|governance|govern(ed)?\b|orchestrat|platform|self-hosted|on-prem|\bGPUs?\b|inference|open-weight|intelligent enterprise|compliance-first|enterprise/i;
  assert.deepEqual(offenders(enterprise), []);
});

test('no builder words', () => {
  assert.deepEqual(offenders(/\bnodes?\b|workflows?|triggers?|integrations?|no-code|low-code/i), []);
});

test('no hype words', () => {
  assert.deepEqual(
    offenders(/revolutionary|\bunlock|supercharge|seamless|game-?chang|leverage|empower|robust|cutting-edge|best-in-class/i),
    [],
  );
});

test('the company that runs it in production is never named or hinted at', () => {
  assert.deepEqual(offenders(/europe/i), []);
});

test('never names the underlying open-source engines', () => {
  const oss =
    /\b(onyx|qdrant|litellm|kestra|openbao|clickhouse|lancedb|airbyte|marquez|superset|fleetdm|unleash|opensearch|langfuse|ragas|evidently|presidio|keycloak|redpanda|temporal|seaweedfs)\b/i;
  assert.deepEqual(offenders(oss), []);
});

test('one ask: the CTA is "Book a call", with no form or "Get started" anywhere', () => {
  assert.equal(LANDING.cta, 'Book a call');
  assert.deepEqual(offenders(/get started|sign up|start (your )?free trial|request a demo/i), []);
});

test('the settled headline and offer are present verbatim', () => {
  assert.equal(LANDING.hero.headline, "Describe your busywork. It's built and running by tomorrow.");
  assert.match(LANDING.hero.offer, /first five .*in 14 days, at no cost/);
  assert.equal(LANDING.hero.forWho, 'For owners with a team under 10');
});

test('the four reasons are the settled four, in order', () => {
  const names = LANDING.reasons.items.map((r) => r.name);
  assert.deepEqual(names, [
    'Done for you in 14 days',
    'One flat price, no credits',
    'Private all the way to the AI',
    "Describe it and it's built",
  ]);
  assert.match(LANDING.reasons.items[2].body, /Boost/);
  assert.match(LANDING.reasons.items[2].body, /zero data retention/);
});

test('price: Managed is a flat $149.50 a month with no credits; self-install is free for up to 25', () => {
  assert.equal(LANDING.price.managed.price, '$149.50');
  assert.equal(LANDING.price.managed.suffix, 'a month');
  assert.match(LANDING.price.intro, /No credits/);
  assert.equal(LANDING.price.selfInstall.price, 'Free');
  assert.match(LANDING.price.selfInstall.suffix, /25 people/);
  // Every place that states the Managed price states the same number.
  const prices = STRINGS.flatMap((s) => s.match(/\$\d[\d,.]*/g) ?? []);
  assert.ok(prices.length > 0);
  assert.deepEqual([...new Set(prices)], ['$149.50']);
});

test('the objections the buyer raises are all answered', () => {
  const qs = LANDING.questions.items.map((i) => i.q).join(' | ');
  for (const q of [/server/i, /really work/i, /move everything/i, /behind this/i]) assert.match(qs, q);
});

test('the product is "Off Grid AI Console"; the company is "Off Grid AI", never bare "Off Grid"', () => {
  assert.equal(LANDING.brand, 'Off Grid AI');
  assert.equal(LANDING.product, 'Off Grid AI Console');
  assert.deepEqual(offenders(/Off Grid(?! AI)/), []);
});
