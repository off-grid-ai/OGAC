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

test('before and after rows come from the runs: the time by hand and when it now runs', async () => {
  const { beforeAfterRows, timeByHand, HERO_RUNS } = await import('../src/lib/landing-hero-runs.ts');
  assert.equal(timeByHand('About 2 hours back'), 'About 2 hours');
  assert.equal(timeByHand('About 40 minutes Back '), 'About 40 minutes');
  assert.equal(timeByHand('Ten minutes'), 'Ten minutes');
  const rows = beforeAfterRows();
  assert.equal(rows.length, HERO_RUNS.length);
  rows.forEach((r, i) => {
    assert.equal(r.chore, HERO_RUNS[i].chore);
    assert.equal(r.onItsOwn, HERO_RUNS[i].when);
    assert.doesNotMatch(r.byHand, /back/i);
  });
  assert.deepEqual(beforeAfterRows([]), []);
});

test('a run plays step by step: done, then running, then waiting', async () => {
  const { runStepStatuses, runIsOver } = await import('../src/lib/landing-hero-runs.ts');
  assert.deepEqual(runStepStatuses(4, 0), ['running', 'pending', 'pending', 'pending']);
  assert.deepEqual(runStepStatuses(4, 2), ['done', 'done', 'running', 'pending']);
  assert.deepEqual(runStepStatuses(4, 4), ['done', 'done', 'done', 'done']);
  assert.deepEqual(runStepStatuses(3, 9), ['done', 'done', 'done']);
  assert.deepEqual(runStepStatuses(2, Number.NaN), ['running', 'pending']);
  assert.deepEqual(runStepStatuses(-1, 0), []);
  assert.equal(runIsOver(4, 3), false);
  assert.equal(runIsOver(4, 4), true);
  assert.equal(runIsOver(0, 0), true);
  assert.equal(runIsOver(4, Number.NaN), false);
});
