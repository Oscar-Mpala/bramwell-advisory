export interface StatutoryDeadline {
  id: 'paye-nssa' | 'zimdef' | 'vat-qpd';
  dayOfMonth: 10 | 15 | 25;
  title: string;
  shortLabel: string;
  description: string;
  date: Date;
  formattedDate: string;
  daysRemaining: number;
  dueLabel: string;
  isQpdMonth: boolean;
}

export interface MonthlyStatutoryItem {
  id: 'paye-nssa' | 'zimdef' | 'vat-qpd';
  dayLabel: string;
  dayOfMonth: 10 | 15 | 25;
  shortLabel: string;
  title: string;
  detail: string;
  isNext: boolean;
}

export interface StatutorySnapshot {
  nextDeadline: StatutoryDeadline;
  monthlySchedule: MonthlyStatutoryItem[];
}

export interface UpcomingWeekday {
  isoDate: string; // YYYY-MM-DD
  weekdayShort: string; // e.g., Mon
  dayNumber: string; // e.g., 14
  monthShort: string; // e.g., Jan
  fullLabel: string; // e.g., Wednesday, 14 Jan 2027
}

const QPD_MONTH_INDICES = new Set([2, 5, 8, 11]); // Mar, Jun, Sep, Dec

const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const MONTHS_LONG = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAYS_LONG = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
];

export function isQpdMonth(monthIndex: number): boolean {
  return QPD_MONTH_INDICES.has(monthIndex);
}

function startOfLocalDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function formatLongDate(date: Date): string {
  return `${date.getDate()} ${MONTHS_LONG[date.getMonth()]} ${date.getFullYear()}`;
}

export function getDueLabel(daysRemaining: number): string {
  if (daysRemaining <= 0) return 'Due Today';
  if (daysRemaining === 1) return 'Due Tomorrow';
  return `Due in ${daysRemaining} days`;
}

export function getNextStatutoryDeadline(now: Date = new Date()): StatutorySnapshot {
  const today = startOfLocalDay(now);
  const year = today.getFullYear();
  const month = today.getMonth();
  const day = today.getDate();

  let targetYear = year;
  let targetMonth = month;
  let targetDay: 10 | 15 | 25;
  let targetId: 'paye-nssa' | 'zimdef' | 'vat-qpd';

  if (day <= 10) {
    targetDay = 10;
    targetId = 'paye-nssa';
  } else if (day <= 15) {
    targetDay = 15;
    targetId = 'zimdef';
  } else if (day <= 25) {
    targetDay = 25;
    targetId = 'vat-qpd';
  } else {
    // Roll over to the 10th of next month
    targetDay = 10;
    targetId = 'paye-nssa';
    if (month === 11) {
      targetYear = year + 1;
      targetMonth = 0;
    } else {
      targetMonth = month + 1;
    }
  }

  const targetDate = new Date(targetYear, targetMonth, targetDay);
  const msPerDay = 24 * 60 * 60 * 1000;
  const daysRemaining = Math.max(
    0,
    Math.round((targetDate.getTime() - today.getTime()) / msPerDay)
  );

  const qpdApplies = targetDay === 25 && isQpdMonth(targetMonth);

  const definitions: Record<
    'paye-nssa' | 'zimdef' | 'vat-qpd',
    { title: string; shortLabel: string; description: string }
  > = {
    'paye-nssa': {
      title: 'ZIMRA PAYE & NSSA Remittance',
      shortLabel: 'PAYE & NSSA',
      description:
        'Monthly employee tax (P2 return) and NSSA P4A contribution schedule due on the 10th of each month.',
    },
    zimdef: {
      title: 'ZIMDEF & Manpower Levies',
      shortLabel: 'ZIMDEF & Levies',
      description:
        '1% gross wage bill training levy and applicable NEC/standard industry levies due on the 15th.',
    },
    'vat-qpd': qpdApplies
      ? {
          title: 'ZIMRA VAT Return & QPD Corporate Tax Installment',
          shortLabel: 'VAT & QPD Installment',
          description:
            'Monthly VAT 7 return plus Quarterly Payment Date (QPD) provisional corporate income tax installment due on the 25th.',
        }
      : {
          title: 'ZIMRA VAT Return (VAT 7)',
          shortLabel: 'ZIMRA VAT Return',
          description:
            'Monthly USD and ZiG fiscalised VAT output/input return and settlement due on the 25th.',
        },
  };

  const chosen = definitions[targetId];
  const nextDeadline: StatutoryDeadline = {
    id: targetId,
    dayOfMonth: targetDay,
    title: chosen.title,
    shortLabel: chosen.shortLabel,
    description: chosen.description,
    date: targetDate,
    formattedDate: formatLongDate(targetDate),
    daysRemaining,
    dueLabel: getDueLabel(daysRemaining),
    isQpdMonth: qpdApplies,
  };

  const active25IsQpd =
    targetId === 'vat-qpd' ? qpdApplies : isQpdMonth(targetMonth);

  const monthlySchedule: MonthlyStatutoryItem[] = [
    {
      id: 'paye-nssa',
      dayLabel: '10th',
      dayOfMonth: 10,
      shortLabel: 'PAYE & NSSA',
      title: 'ZIMRA PAYE & NSSA',
      detail: 'P2 return & P4A schedule',
      isNext: targetId === 'paye-nssa',
    },
    {
      id: 'zimdef',
      dayLabel: '15th',
      dayOfMonth: 15,
      shortLabel: 'ZIMDEF & Levies',
      title: 'ZIMDEF & Manpower Levies',
      detail: '1% wage bill & standard levies',
      isNext: targetId === 'zimdef',
    },
    {
      id: 'vat-qpd',
      dayLabel: '25th',
      dayOfMonth: 25,
      shortLabel: active25IsQpd ? 'VAT & QPD' : 'ZIMRA VAT',
      title: active25IsQpd ? 'ZIMRA VAT & QPD Tax' : 'ZIMRA VAT Returns',
      detail: active25IsQpd
        ? 'VAT 7 & quarterly corporate tax'
        : 'VAT 7 filing (QPDs in Mar/Jun/Sep/Dec)',
      isNext: targetId === 'vat-qpd',
    },
  ];

  return { nextDeadline, monthlySchedule };
}

export function getUpcomingWeekdays(
  count: number = 10,
  fromDate: Date = new Date()
): UpcomingWeekday[] {
  const results: UpcomingWeekday[] = [];
  const cursor = startOfLocalDay(fromDate);
  // Start from tomorrow so same-day past slots are avoided
  cursor.setDate(cursor.getDate() + 1);

  while (results.length < count) {
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, '0');
      const d = String(cursor.getDate()).padStart(2, '0');
      results.push({
        isoDate: `${y}-${m}-${d}`,
        weekdayShort: WEEKDAYS_SHORT[dayOfWeek],
        dayNumber: String(cursor.getDate()),
        monthShort: MONTHS_SHORT[cursor.getMonth()],
        fullLabel: `${WEEKDAYS_LONG[dayOfWeek]}, ${cursor.getDate()} ${MONTHS_SHORT[cursor.getMonth()]} ${y}`,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return results;
}

export function buildGoogleCalendarUrl(params: {
  title: string;
  isoDate: string; // YYYY-MM-DD
  timeSlot: string; // e.g., "09:00"
  durationMinutes?: number;
  details: string;
  location: string;
}): string {
  const [year, month, day] = params.isoDate.split('-').map(Number);
  const [hours, minutes] = params.timeSlot.split(':').map(Number);
  const duration = params.durationMinutes ?? 30;

  // Harare CAT is UTC+2 -> subtract 2 hours for UTC Z timestamp
  const startUtc = new Date(Date.UTC(year, month - 1, day, hours - 2, minutes));
  const endUtc = new Date(startUtc.getTime() + duration * 60 * 1000);

  const fmt = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: params.title,
    dates: `${fmt(startUtc)}/${fmt(endUtc)}`,
    details: params.details,
    location: params.location,
  });

  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}
