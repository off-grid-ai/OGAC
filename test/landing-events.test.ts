import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BOOK_CALL_BUTTONS,
  isBookingConfirmed,
  isCalOrigin,
  LANDING_EVENTS,
  OFFER_POSITIONS,
  pageOf,
  sendEvent,
  trackBookCallClicked,
  trackCallBooked,
  trackOfferViewed,
  utmSourceOf,
  withUtm,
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

test('call_booked carries page, utm_source and the button that opened the calendar', () => {
  const ph = recorder();
  assert.equal(LANDING_EVENTS.callBooked, 'call_booked');
  trackCallBooked(ph, '/', '?utm_source=x&utm_campaign=launch', 'hero');
  trackCallBooked(ph, '/', '', 'unknown');
  assert.deepEqual(ph.sent, [
    { event: 'call_booked', props: { page: '/', utm_source: 'x', button: 'hero' } },
    { event: 'call_booked', props: { page: '/', utm_source: '(none)', button: 'unknown' } },
  ]);
});

test('utmSourceOf reads utm_source and says (none) when it is missing or blank', () => {
  assert.equal(utmSourceOf('?utm_source=newsletter'), 'newsletter');
  assert.equal(utmSourceOf('utm_source=%20reddit%20'), 'reddit');
  assert.equal(utmSourceOf('?utm_source='), '(none)');
  assert.equal(utmSourceOf(''), '(none)');
  assert.equal(utmSourceOf(undefined), '(none)');
  assert.equal(utmSourceOf(null), '(none)');
});

test('only the cal.com embed may confirm a booking', () => {
  assert.equal(isCalOrigin('https://cal.com'), true);
  assert.equal(isCalOrigin('https://app.cal.com'), true);
  assert.equal(isCalOrigin('http://cal.com'), false);
  assert.equal(isCalOrigin('https://evilcal.com'), false);
  assert.equal(isCalOrigin('https://cal.com.evil.io'), false);
  assert.equal(isCalOrigin(undefined), false);
  assert.equal(isCalOrigin(null), false);
});

test('a booking counts only on the embed\'s success message', () => {
  assert.equal(isBookingConfirmed({ originator: 'CAL', type: 'CAL::bookingSuccessful' }), true);
  assert.equal(isBookingConfirmed({ originator: 'CAL', type: 'CAL:default:bookingSuccessfulV2' }), true);
  assert.equal(isBookingConfirmed({ originator: 'CAL', type: 'bookingSuccessful' }), true);
  assert.equal(isBookingConfirmed({ originator: 'CAL', type: 'CAL::linkReady' }), false);
  assert.equal(isBookingConfirmed({ originator: 'CAL', type: 'CAL::bookingSuccessfulish' }), false);
  assert.equal(isBookingConfirmed({ originator: 'OTHER', type: 'CAL::bookingSuccessful' }), false);
  assert.equal(isBookingConfirmed({ originator: 'CAL', type: 7 }), false);
  assert.equal(isBookingConfirmed('bookingSuccessful'), false);
  assert.equal(isBookingConfirmed(null), false);
});

test('the /start page has its own button name', () => {
  assert.ok((BOOK_CALL_BUTTONS as readonly string[]).includes('start'));
  const ph = recorder();
  assert.equal(trackBookCallClicked(ph, '/start?utm_source=x', 'start'), true);
  assert.deepEqual(ph.sent, [{ event: 'book_call_clicked', props: { page: '/start', button: 'start' } }]);
});

test('withUtm passes the visit utm_* parameters to the calendar, and nothing else', () => {
  const cal = 'https://cal.com/a/b?embed=true&theme=auto';
  const out = new URL(withUtm(cal, '?utm_source=getoffgridai&utm_campaign=start&book=1&email=x@y.z'));
  assert.equal(out.searchParams.get('utm_source'), 'getoffgridai');
  assert.equal(out.searchParams.get('utm_campaign'), 'start');
  assert.equal(out.searchParams.get('embed'), 'true');
  assert.equal(out.searchParams.get('book'), null);
  assert.equal(out.searchParams.get('email'), null);
  assert.equal(withUtm(cal, ''), new URL(cal).toString());
  assert.equal(withUtm(cal, null), new URL(cal).toString());
  assert.equal(withUtm('not a url', '?utm_source=x'), 'not a url');
});
