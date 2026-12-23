import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fullscreenStrategy } from '../src/lib/fullscreen-strategy.ts';

test('desktop and Android use the standard Fullscreen API', () => {
  assert.equal(
    fullscreenStrategy({ fullscreenEnabled: true, hasRequest: true, hasWebkitRequest: false }),
    'native',
  );
});

test('iPad Safari falls back to the webkit-prefixed API', () => {
  assert.equal(
    fullscreenStrategy({ webkitFullscreenEnabled: true, hasRequest: false, hasWebkitRequest: true }),
    'webkit',
  );
});

test('iPhone Safari (no element fullscreen) gets the CSS overlay, not a silent no-op', () => {
  assert.equal(fullscreenStrategy({ hasRequest: false, hasWebkitRequest: false }), 'overlay');
  // A method that exists but is disabled (fullscreenEnabled false) must not be trusted either.
  assert.equal(
    fullscreenStrategy({ fullscreenEnabled: false, webkitFullscreenEnabled: false, hasRequest: true, hasWebkitRequest: true }),
    'overlay',
  );
});
