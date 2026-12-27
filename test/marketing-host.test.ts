import assert from 'node:assert/strict';
import test from 'node:test';
import { isMarketingHost } from '../src/lib/site-meta.ts';

// /journey and /fleet-control are for the on-prem host's buyers; the marketing host sends owners to /features.
test('isMarketingHost: the public marketing host, with any port or case', () => {
  assert.equal(isMarketingHost('console.getoffgridai.co'), true);
  assert.equal(isMarketingHost('Console.GetOffGridAI.co:443'), true);
});

test('isMarketingHost: the on-prem host, other hosts and no host stay put', () => {
  assert.equal(isMarketingHost('onprem-console.getoffgridai.co'), false);
  assert.equal(isMarketingHost('localhost:3000'), false);
  assert.equal(isMarketingHost(''), false);
  assert.equal(isMarketingHost(null), false);
  assert.equal(isMarketingHost(undefined), false);
});
