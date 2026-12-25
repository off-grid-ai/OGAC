import assert from 'node:assert/strict';
import test from 'node:test';
import { headerCtaEmphasis, PAGE_CTA_CLASS } from '../src/lib/one-primary.ts';

test('the header Book a call stays quiet while a page Book a call is on screen', () => {
  assert.equal(headerCtaEmphasis(1), 'secondary');
  assert.equal(headerCtaEmphasis(3), 'secondary');
});

test('the header Book a call becomes the primary once no page one is on screen', () => {
  assert.equal(headerCtaEmphasis(0), 'default');
});

test('page buttons carry one marker class the header looks for', () => {
  assert.match(PAGE_CTA_CLASS, /^[a-z-]+$/);
});
