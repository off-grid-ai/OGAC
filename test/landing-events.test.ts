import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BOOK_CALL_BUTTONS,
  LANDING_EVENTS,
  OFFER_POSITIONS,
  pageOf,
  sendEvent,
  trackBookCallClicked,
  trackOfferViewed,
} from '../src/lib/landing-events.ts';

// A real recorder standing in for PostHog's capture(): it keeps what was sent so we assert the payload.
function recorder() {
  const sent: Array<{ event: string; props: Record<string, string> }> = [];
  return { sent, capture: (event: string, props: Record<string, string>) => void sent.push({ event, props }) };
}

test('event names match the tracking plan exactly', () => {
  assert.equal(LANDING_EVENTS.offerViewed, 'offer_viewed');
  assert.equal(LANDING_EVENTS.bookCallClicked, 'book_call_clicked');
  assert.deepEqual([...OFFER_POSITIONS], ['hero', 'lower']);
  for (const b of ['hero', 'pricing', 'footer']) assert.ok((BOOK_CALL_BUTTONS as readonly string[]).includes(b));
});

test('offer_viewed carries page and position', () => {
  const ph = recorder();
  assert.equal(trackOfferViewed(ph, '/', 'hero'), true);
  assert.equal(trackOfferViewed(ph, '/', 'lower'), true);
  assert.deepEqual(ph.sent, [
    { event: 'offer_viewed', props: { page: '/', position: 'hero' } },
    { event: 'offer_viewed', props: { page: '/', position: 'lower' } },
  ]);
});

test('book_call_clicked carries page and button', () => {
  const ph = recorder();
  trackBookCallClicked(ph, '/features?x=1', 'pricing');
  assert.deepEqual(ph.sent, [{ event: 'book_call_clicked', props: { page: '/features', button: 'pricing' } }]);
});

test('pageOf strips query and hash and defaults to home', () => {
  assert.equal(pageOf('/'), '/');
  assert.equal(pageOf('/pricing#faq'), '/pricing');
  assert.equal(pageOf(''), '/');
  assert.equal(pageOf(undefined), '/');
  assert.equal(pageOf(null), '/');
});

test('analytics never breaks the page: no PostHog, a stub without capture, or a throwing capture', () => {
  assert.equal(sendEvent(undefined, 'offer_viewed', {}), false);
  assert.equal(sendEvent(null, 'offer_viewed', {}), false);
  assert.equal(sendEvent({} as never, 'offer_viewed', {}), false);
  const throwing = { capture: () => { throw new Error('blocked by an ad blocker'); } };
  assert.equal(trackBookCallClicked(throwing, '/', 'hero'), false);
});
