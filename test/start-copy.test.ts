import assert from 'node:assert/strict';
import test from 'node:test';
import { copyViolations } from '../src/lib/owner-copy-rules.ts';
import { MANAGED_PRICE } from '../src/lib/price.ts';
import { isPublicPath } from '../src/lib/route-access.ts';
import { INDEXED_PATHS } from '../src/lib/site-meta.ts';
import { START, START_PATH } from '../src/lib/start-copy.ts';

// /start: one screen where an owner books their 14 days (Alfred Maxxed, 25 Dec 2026).

test('the copy keeps every owner copy rule', () => {
  assert.deepEqual(copyViolations(START), {});
});

test('one ask, the settled headline, the offer and the price from price.ts', () => {
  assert.equal(START.cta, 'Book a call');
  assert.equal(START.headline, "Describe your busywork. It's built and running by tomorrow.");
  assert.match(START.offer, /first five automations in 14 days, at no cost/);
  assert.ok(START.offer.includes(MANAGED_PRICE));
  assert.match(START.privacy, /Boost/);
});

test('never promises "no credits", "flat" or "no surprises": the AI on Boost is paid in credits', () => {
  const all = JSON.stringify(START);
  assert.doesNotMatch(all, /no credits|\bflat\b|no surprises/i);
});

test('it is in the sitemap and public, with a title that fits a search result', () => {
  assert.equal(START_PATH, '/start');
  assert.ok((INDEXED_PATHS as readonly string[]).includes(START_PATH));
  assert.equal(isPublicPath(START_PATH), true);
  assert.ok(START.meta.title.length < 60);
  assert.ok(START.meta.description.length <= 160);
});
