import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { FIRST_FIVE } from '../src/lib/first-five-copy.ts';
import { allStrings } from '../src/lib/owner-copy-rules.ts';
import { fillPrice, MANAGED_PRICE, SELF_INSTALL_FREE_UP_TO } from '../src/lib/price.ts';

// The price changes later, so it is written out in exactly one file: src/lib/price.ts.

test('no copy file writes the Managed price out by hand', () => {
  // The copy files in src/lib, and the guides kept as JSON in src/lib/guides.
  const writers = ['../src/lib/', '../src/lib/guides/'].flatMap((d) => {
    const dir = new URL(d, import.meta.url);
    return readdirSync(dir)
      .filter((f) => /\.(ts|json)$/.test(f) && f !== 'price.ts')
      .filter((f) => readFileSync(new URL(f, dir), 'utf8').includes(MANAGED_PRICE))
      .map((f) => `${d}${f}`);
  });
  assert.deepEqual(writers, []);
});

test('copy kept as JSON gets the price filled in, with no token left for a reader to see', () => {
  const strings = allStrings(FIRST_FIVE);
  assert.ok(strings.some((s) => s.includes(MANAGED_PRICE)));
  assert.ok(strings.every((s) => !s.includes('{managedPrice}')));
  assert.deepEqual(fillPrice({ a: ['x {managedPrice} y'] }), { a: [`x ${MANAGED_PRICE} y`] });
});

test('the price is the one Mac set', () => {
  assert.equal(MANAGED_PRICE, '$149.50');
  assert.equal(SELF_INSTALL_FREE_UP_TO, 25);
});
