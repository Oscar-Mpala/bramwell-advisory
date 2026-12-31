import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleCalendarUrl,
  getNextStatutoryDeadline,
  getUpcomingWeekdays,
  isQpdMonth,
} from './statutoryCalendar';

test('selects 10th PAYE & NSSA when before the 10th', () => {
  const { nextDeadline, monthlySchedule } = getNextStatutoryDeadline(
    new Date(2026, 3, 4) // 4 April 2026
  );
  assert.equal(nextDeadline.id, 'paye-nssa');
  assert.equal(nextDeadline.dayOfMonth, 10);
  assert.equal(nextDeadline.daysRemaining, 6);
  assert.equal(nextDeadline.dueLabel, 'Due in 6 days');
  assert.equal(monthlySchedule[0].isNext, true);
  assert.equal(monthlySchedule[1].isNext, false);
});

test('shows Due Today on exact statutory deadline date', () => {
  const { nextDeadline } = getNextStatutoryDeadline(
    new Date(2026, 4, 15) // 15 May 2026
  );
  assert.equal(nextDeadline.id, 'zimdef');
  assert.equal(nextDeadline.daysRemaining, 0);
  assert.equal(nextDeadline.dueLabel, 'Due Today');
});

test('adds QPD Corporate Tax Installment on 25th in March, June, September, December', () => {
  assert.equal(isQpdMonth(2), true); // Mar
  assert.equal(isQpdMonth(5), true); // Jun
  assert.equal(isQpdMonth(8), true); // Sep
  assert.equal(isQpdMonth(11), true); // Dec
  assert.equal(isQpdMonth(3), false); // Apr

  const june = getNextStatutoryDeadline(new Date(2026, 5, 18)); // 18 June 2026
  assert.equal(june.nextDeadline.id, 'vat-qpd');
  assert.equal(june.nextDeadline.isQpdMonth, true);
  assert.match(june.nextDeadline.title, /QPD/);
  assert.equal(june.nextDeadline.daysRemaining, 7);

  const april = getNextStatutoryDeadline(new Date(2026, 3, 18)); // 18 April 2026
  assert.equal(april.nextDeadline.id, 'vat-qpd');
  assert.equal(april.nextDeadline.isQpdMonth, false);
  assert.doesNotMatch(april.nextDeadline.title, /QPD/);
});

test('rolls over after the 25th of December to 10 January next year', () => {
  const { nextDeadline } = getNextStatutoryDeadline(
    new Date(2026, 11, 30) // 30 December 2026
  );
  assert.equal(nextDeadline.id, 'paye-nssa');
  assert.equal(nextDeadline.formattedDate, '10 January 2027');
  assert.equal(nextDeadline.daysRemaining, 11);
  assert.equal(nextDeadline.dueLabel, 'Due in 11 days');
});

test('getUpcomingWeekdays skips Saturdays and Sundays and returns exact count', () => {
  const days = getUpcomingWeekdays(10, new Date(2026, 11, 30)); // Wed 30 Dec 2026
  assert.equal(days.length, 10);
  for (const d of days) {
    assert.notEqual(d.weekdayShort, 'Sat');
    assert.notEqual(d.weekdayShort, 'Sun');
  }
  assert.equal(days[0].isoDate, '2026-12-31'); // Thu
  assert.equal(days[1].isoDate, '2027-01-01'); // Fri
  assert.equal(days[2].isoDate, '2027-01-04'); // Mon (skips Sat/Sun)
});

test('buildGoogleCalendarUrl formats UTC timestamps accurately from Harare CAT (+2)', () => {
  const url = buildGoogleCalendarUrl({
    title: 'Bramwell Advisory — Monthly Retainer',
    isoDate: '2027-01-04',
    timeSlot: '10:00',
    durationMinutes: 30,
    details: 'Ref: BA-2027-1234',
    location: 'Google Meet',
  });
  assert.match(url, /^https:\/\/calendar\.google\.com\/calendar\/render\?/);
  assert.match(url, /dates=20270104T080000Z%2F20270104T083000Z/);
});
