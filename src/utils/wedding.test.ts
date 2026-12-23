import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleCalendarUrl,
  buildGoogleMapsUrl,
  buildIcsContent,
  formatWishTimestamp,
  getCountdown,
  getInitials,
  padTwo,
  validateWish,
} from './wedding';

test('padTwo pads single digits and clamps negatives', () => {
  assert.equal(padTwo(0), '00');
  assert.equal(padTwo(7), '07');
  assert.equal(padTwo(18), '18');
  assert.equal(padTwo(-3), '00');
});

test('getCountdown counts down before the wedding date', () => {
  const target = '2027-01-10T12:00:00+05:30';
  const targetMs = Date.parse(target);
  const nowMs = targetMs - (18 * 86400 + 2 * 3600 + 15 * 60 + 9) * 1000;
  const result = getCountdown(target, nowMs);

  assert.equal(result.isPast, false);
  assert.equal(result.label, 'Counting Down');
  assert.equal(result.days, '18');
  assert.equal(result.hours, '02');
  assert.equal(result.mins, '15');
  assert.equal(result.secs, '09');
});

test('getCountdown switches to Together For after the wedding date', () => {
  const target = '2027-01-10T12:00:00+05:30';
  const targetMs = Date.parse(target);
  const nowMs = targetMs + (5 * 86400 + 3600) * 1000;
  const result = getCountdown(target, nowMs);

  assert.equal(result.isPast, true);
  assert.equal(result.label, 'Together For');
  assert.equal(result.days, '05');
  assert.equal(result.hours, '01');
  assert.equal(result.mins, '00');
  assert.equal(result.secs, '00');
});

test('getInitials handles single, multi-word, and empty names', () => {
  assert.equal(getInitials('Shibin B.R.'), 'SB');
  assert.equal(getInitials('Najmi'), 'N');
  assert.equal(getInitials('  isha   mehrin '), 'IM');
  assert.equal(getInitials('   '), '?');
});

test('validateWish rejects empty inputs and accepts valid blessings', () => {
  const emptyRes = validateWish('   ', '');
  assert.equal(emptyRes.valid, false);
  assert.ok(emptyRes.nameError.length > 0);
  assert.ok(emptyRes.messageError.length > 0);

  const tooLongName = validateWish('A'.repeat(61), 'Best wishes!');
  assert.equal(tooLongName.valid, false);
  assert.ok(tooLongName.nameError.length > 0);

  const validRes = validateWish('Ameen', 'May Allah bless you both.');
  assert.equal(validRes.valid, true);
  assert.equal(validRes.nameError, '');
  assert.equal(validRes.messageError, '');
});

test('formatWishTimestamp produces clean readable date and time', () => {
  const sample = new Date(2026, 11, 20, 14, 5).getTime();
  assert.equal(formatWishTimestamp(sample), '20 Dec, 2:05 PM');
});

test('maps, calendar URL, and ICS generator encode fields properly', () => {
  const mapsUrl = buildGoogleMapsUrl('Kings Convention Centre Varkala Kerala');
  assert.ok(mapsUrl.includes('Kings%20Convention%20Centre'));

  const calEvent = {
    title: 'Nikkah & Wedding',
    startUtc: '20270110T050000Z',
    endUtc: '20270110T090000Z',
    location: 'Kings Convention Centre, Varkala',
    details: 'Party at 10:30 AM, Nikkah at 12:00 Noon.',
  };

  const calUrl = buildGoogleCalendarUrl(calEvent);
  assert.ok(calUrl.startsWith('https://www.google.com/calendar/render?'));
  assert.ok(calUrl.includes('20270110T050000Z%2F20270110T090000Z'));

  const ics = buildIcsContent(calEvent);
  assert.ok(ics.includes('BEGIN:VCALENDAR'));
  assert.ok(ics.includes('DTSTART:20270110T050000Z'));
  assert.ok(ics.includes('LOCATION:Kings Convention Centre\\, Varkala'));
  assert.ok(ics.includes('END:VCALENDAR'));
});
