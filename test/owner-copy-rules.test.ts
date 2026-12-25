import assert from 'node:assert/strict';
import test from 'node:test';
import { allStrings, copyViolations, offendersOf, wordCount } from '../src/lib/owner-copy-rules.ts';
import { absoluteUrl, INDEXED_PATHS, SITE_URL } from '../src/lib/site-meta.ts';

test('allStrings walks nested objects and arrays, ignoring non-strings', () => {
  assert.deepEqual(allStrings({ a: 'x', b: ['y', { c: 'z', n: 3, f: null }], t: true }), ['x', 'y', 'z']);
});

test('copyViolations catches each kind of bad copy and names the rule', () => {
  const bad = {
    a: 'Our platform has a gateway',
    b: 'Drag nodes into a workflow',
    c: 'Unlock seamless power',
    d: 'Prices checked as of today',
    e: 'Get started free',
    f: 'Off Grid is great',
    g: 'Hello — there',
  };
  const v = copyViolations(bad);
  assert.deepEqual(Object.keys(v).sort(), ['bareBrand', 'builder', 'defensive', 'emDash', 'enterprise', 'hype', 'otherAsks']);
  assert.deepEqual(v.hype, ['Unlock seamless power']);
});

test('copyViolations is empty for clean copy, and a skipped rule is not reported', () => {
  assert.deepEqual(copyViolations({ a: 'Book a call and get your evenings back.' }), {});
  assert.deepEqual(copyViolations({ a: 'Hello — there' }, ['emDash']), {});
});

test('offendersOf returns only the strings that break that rule', () => {
  assert.deepEqual(offendersOf(['fine', 'one workflow', 'also fine'], 'builder'), ['one workflow']);
  assert.deepEqual(offendersOf(['as often as you like'], 'defensive'), []);
});

test('wordCount counts the words a reader sees, prices and contractions included', () => {
  assert.equal(wordCount(["It's $149.50 a month, flat."]), 5);
  assert.equal(wordCount(['', '  ']), 0);
  assert.equal(wordCount(['one two', 'three']), 3);
});

test('absoluteUrl builds canonical URLs on the public origin', () => {
  assert.equal(absoluteUrl('/'), `${SITE_URL}/`);
  assert.equal(absoluteUrl('/ai-automation-flat-price'), `${SITE_URL}/ai-automation-flat-price`);
  assert.equal(absoluteUrl('sitemap.xml'), `${SITE_URL}/sitemap.xml`);
  assert.equal(INDEXED_PATHS[0], '/');
});

test('creditClaim: the AI runs on Boost credits, so "no credits" and a bill that never moves are banned', () => {
  for (const bad of [
    'One flat price, no credits.',
    'No credits, no tasks, no per-run fees.',
    'Then one flat price. No credits, no surprises.',
    'The bill never moves.',
    'Private AI on Boost included.',
    'Included, on Boost with zero data retention',
  ])
    assert.deepEqual(offendersOf([bad], 'creditClaim'), [bad], bad);
  for (const ok of [
    'The AI runs on Boost credits.',
    'Top up at $10 per 1,000 credits, or your agents pause until next month.',
    'The monthly fee stays the same, and the AI uses more Boost credits.',
  ])
    assert.deepEqual(offendersOf([ok], 'creditClaim'), [], ok);
});
