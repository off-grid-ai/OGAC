import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { LANDING } from '../src/lib/landing-copy.ts';
import { ALL_SPOTS, REASON_SPOTS, stepSpot } from '../src/lib/landing-visuals.ts';
import { copyViolations } from '../src/lib/owner-copy-rules.ts';

test('every reason has its own drawing, in the same order', () => {
  assert.equal(REASON_SPOTS.length, LANDING.reasons.items.length);
  assert.ok(REASON_SPOTS.every(Boolean));
  assert.equal(new Set(REASON_SPOTS.map((s) => s.src)).size, REASON_SPOTS.length);
});

test('each of the three offer steps has a drawing, and nothing past the third or off the index', () => {
  for (const i of [0, 1, 2]) assert.ok(stepSpot(i), `step ${i + 1}`);
  for (const bad of [3, -1, 1.5]) assert.equal(stepSpot(bad), undefined);
});

test('every drawing file exists and is light enough for a phone', () => {
  for (const s of ALL_SPOTS) {
    const file = path.join(process.cwd(), 'public', s.src);
    assert.ok(fs.existsSync(file), `${s.src} is missing`);
    assert.ok(fs.statSync(file).size < 120_000, `${s.src} is over 120 KB`);
  }
});

test('alt text describes each drawing and follows the owner copy rules', () => {
  for (const s of ALL_SPOTS) assert.ok(s.alt.length > 20, s.src);
  assert.deepEqual(copyViolations(ALL_SPOTS.map((s) => s.alt)), {});
});
