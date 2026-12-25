import assert from 'node:assert/strict';
import test from 'node:test';
import { LANDING } from '../src/lib/landing-copy.ts';
import { HERO_RUN_LABELS, HERO_RUNS, heroRunAt } from '../src/lib/landing-hero-runs.ts';
import { copyViolations } from '../src/lib/owner-copy-rules.ts';

test('one run for every chore the hero names, in the same order', () => {
  assert.deepEqual(
    HERO_RUNS.map((r) => r.chore),
    [...LANDING.hero.examples],
  );
});

test('every run says when it runs, what it did and the time it gave back', () => {
  for (const r of HERO_RUNS) {
    assert.ok(r.when.length > 0, r.chore);
    assert.ok(r.steps.length >= 3 && r.steps.length <= 5, `${r.chore}: 3 to 5 steps fit the hero`);
    for (const s of r.steps) assert.match(s.at, /^\d{1,2}:\d{2}$/, `${r.chore}: times read as clock times`);
    assert.match(r.gave, /back$/);
  }
});

test('the run text follows the same owner copy rules as the rest of the page', () => {
  assert.deepEqual(copyViolations({ HERO_RUNS, HERO_RUN_LABELS }, ['consoleName']), {});
});

test('the run is marked as an example', () => {
  assert.equal(HERO_RUN_LABELS.example, 'Example run');
});

test('heroRunAt picks by index and falls back to the first for anything out of range', () => {
  assert.equal(heroRunAt(2).chore, LANDING.hero.examples[2]);
  for (const bad of [-1, 99, 1.5, Number.NaN]) assert.equal(heroRunAt(bad).chore, LANDING.hero.examples[0]);
});
