import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, Check, Clock } from 'lucide-react';
import {
  OFFICE_ADDRESS,
  OFFICE_HOURS,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../components/Layout';
import {
  HydratedBookingScope,
  formatUsd,
  parseScopeFromSearch,
} from '../utils/retainerEstimator';
import {
  buildGoogleCalendarUrl,
  getUpcomingWeekdays,
} from '../utils/statutoryCalendar';

/**
 * Drop in a live Cal.com or Calendly embed URL below to switch from the
 * native consultation slot booker to an embedded external scheduler.
 */
export const EXTERNAL_CALENDAR_EMBED_URL = '';

const ZIMBABWE_FIXED_HOLIDAYS = new Set([
  '01-01', // New Year's Day
  '02-21', // National Youth Day
  '04-18', // Independence Day
  '05-01', // Workers' Day
  '05-25', // Africa Day
  '12-22', // National Unity Day
  '12-25', // Christmas Day
  '12-26', // Boxing Day
]);

type ConsultationTopic =
  | 'Monthly Retainer'
  | 'Switching Accountants'
  | 'Tax Clearance / Filing Rescue'
  | 'Tender & CFO Advisory';

type ConsultationFormat = 'Google Meet' | 'Harare CBD Office' | 'Phone Call';

const TOPICS: ConsultationTopic[] = [
  'Monthly Retainer',
  'Switching Accountants',
  'Tax Clearance / Filing Rescue',
  'Tender & CFO Advisory',
];

const FORMATS: ConsultationFormat[] = [
  'Google Meet',
  'Harare CBD Office',
  'Phone Call',
];

const TIME_SLOTS = ['09:00', '10:00', '11:30', '14:00', '15:30'];

function resolveInitialTopic(scope: HydratedBookingScope | null): ConsultationTopic {
  if (!scope) return 'Monthly Retainer';
  const raw = (scope.topic || '').toLowerCase();
  if (raw.includes('switch')) return 'Switching Accountants';
  if (raw.includes('filing') || raw.includes('rescue') || raw.includes('tax') || raw.includes('itf')) {
    return 'Tax Clearance / Filing Rescue';
  }
  if (raw.includes('tender') || raw.includes('cfo')) return 'Tender & CFO Advisory';
  if (scope.tier || scope.estimate) return 'Monthly Retainer';
  return 'Monthly Retainer';
}

interface BookingConfirmation {
  reference: string;
  topic: ConsultationTopic;
  format: ConsultationFormat;
  dateLabel: string;
  isoDate: string;
  timeSlot: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  notes: string;
  scope: HydratedBookingScope | null;
}

export const BookPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const hydratedScope = useMemo(
    () => parseScopeFromSearch(location.search),
    [location.search]
  );

  const hasRetainerBrief = Boolean(
    hydratedScope &&
      (hydratedScope.tier ||
        hydratedScope.staffLabel ||
        hydratedScope.volumeLabel ||
        hydratedScope.estimate ||
        hydratedScope.addonLabels.length > 0)
  );

  const upcomingDays = useMemo(
    () =>
      getUpcomingWeekdays(15, new Date())
        .filter((day) => !ZIMBABWE_FIXED_HOLIDAYS.has(day.isoDate.slice(5)))
        .slice(0, 10),
    []
  );

  const [topic, setTopic] = useState<ConsultationTopic>(() =>
    resolveInitialTopic(hydratedScope)
  );
  const [format, setFormat] = useState<ConsultationFormat>('Google Meet');
  const [selectedIsoDate, setSelectedIsoDate] = useState<string>(
    () => upcomingDays[0]?.isoDate ?? ''
  );
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1]);

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const selectedDayObj =
    upcomingDays.find((d) => d.isoDate === selectedIsoDate) ?? upcomingDays[0];

  const handleClearScope = () => {
    navigate('/book', { replace: true });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!companyName.trim()) {
      nextErrors.companyName = 'Please enter your company or practice name.';
    }
    const emailTrimmed = email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!selectedDayObj) {
      nextErrors.date = 'Please select an upcoming weekday.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    const year = new Date().getFullYear();

    setConfirmation({
      reference: `BA-${year}-${suffix}`,
      topic,
      format,
      dateLabel: selectedDayObj.fullLabel,
      isoDate: selectedDayObj.isoDate,
      timeSlot: selectedTime,
      fullName: fullName.trim(),
      companyName: companyName.trim(),
      email: emailTrimmed,
      phone: phone.trim(),
      notes: notes.trim(),
      scope: hasRetainerBrief ? hydratedScope : null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Confirmation View
  if (confirmation) {
    const scopeSummaryLines = confirmation.scope
      ? [
          confirmation.scope.tier ? `Retainer Tier: ${confirmation.scope.tier}` : null,
          confirmation.scope.estimate
            ? `Estimated Retainer: ${formatUsd(confirmation.scope.estimate)} / month USD`
            : null,
          confirmation.scope.staffLabel
            ? `Staff Headcount: ${confirmation.scope.staffLabel}`
            : null,
          confirmation.scope.volumeLabel
            ? `Monthly Volume: ${confirmation.scope.volumeLabel} lines/month`
            : null,
          confirmation.scope.addonLabels.length > 0
            ? `Add-ons: ${confirmation.scope.addonLabels.join(', ')}`
            : null,
        ].filter((line): line is string => Boolean(line))
      : [];

    const calendarDetails = [
      `Reference: ${confirmation.reference}`,
      `Topic: ${confirmation.topic}`,
      `Format: ${confirmation.format}`,
      `Client: ${confirmation.fullName} (${confirmation.companyName})`,
      ...scopeSummaryLines,
      confirmation.notes ? `Notes: ${confirmation.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const calendarLocation =
      confirmation.format === 'Harare CBD Office'
        ? OFFICE_ADDRESS
        : confirmation.format === 'Google Meet'
        ? 'Google Meet (link sent by Bramwell Advisory)'
        : `Phone Call (${confirmation.phone})`;

    const googleCalendarUrl = buildGoogleCalendarUrl({
      title: `Bramwell Advisory — ${confirmation.topic} (${confirmation.companyName})`,
      isoDate: confirmation.isoDate,
      timeSlot: confirmation.timeSlot,
      durationMinutes: 30,
      details: calendarDetails,
      location: calendarLocation,
    });

    const whatsappConfirmText = [
      `Hello Bramwell Advisory, I just booked a discovery consultation (Ref: ${confirmation.reference}).`,
      `• Name & Company: ${confirmation.fullName} — ${confirmation.companyName}`,
      `• Topic: ${confirmation.topic}`,
      `• Slot: ${confirmation.dateLabel} at ${confirmation.timeSlot} CAT (${confirmation.format})`,
      ...scopeSummaryLines.map((line) => `• ${line}`),
      confirmation.notes ? `• Notes: ${confirmation.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappConfirmUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappConfirmText
    )}`;

    return (
      <section className="py-14 sm:py-20 bg-[#F5F3EE]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-testid="booking-confirmation"
            className="bg-[#FFFFFF] border border-[#122620] border-t-2 border-t-[#A87B36] shadow-[6px_6px_0px_rgba(18,38,32,0.08)] p-6 sm:p-10 space-y-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E3DFD5]">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#A87B36]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Consultation Slot Reserved</span>
                </div>
                <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#122620] tracking-tight">
                  Your discovery call is scheduled.
                </h1>
              </div>
              <div className="rounded-md bg-[#F5F3EE] border border-[#E3DFD5] px-3.5 py-2 self-start sm:self-auto">
                <span className="block text-[11px] text-[#55615C]">Reference</span>
                <span className="font-display font-bold text-sm text-[#122620] tabular-nums">
                  {confirmation.reference}
                </span>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
              <div>
                <dt className="text-xs text-[#55615C]">Date &amp; Time</dt>
                <dd className="mt-1 font-display font-bold text-[#122620] tabular-nums">
                  {confirmation.dateLabel} · {confirmation.timeSlot} CAT
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#55615C]">Consultation Format</dt>
                <dd className="mt-1 font-display font-bold text-[#122620]">
                  {confirmation.format}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#55615C]">Topic</dt>
                <dd className="mt-1 font-medium text-[#122620]">{confirmation.topic}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#55615C]">Contact</dt>
                <dd className="mt-1 font-medium text-[#122620]">
                  {confirmation.fullName} · {confirmation.companyName}
                  <span className="block text-xs text-[#55615C] font-normal mt-0.5">
                    {confirmation.email} · {confirmation.phone}
                  </span>
                </dd>
              </div>
            </dl>

            {confirmation.scope && (
              <div className="bg-[#F5F3EE] border border-[#E3DFD5] p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E3DFD5]">
                  <h2 className="font-display font-bold text-sm text-[#122620]">
                    Attached Retainer Scope
                  </h2>
                  {confirmation.scope.estimate && (
                    <span className="font-display font-extrabold text-lg text-[#122620] tabular-nums">
                      {formatUsd(confirmation.scope.estimate)}/mo
                    </span>
                  )}
                </div>
                <ul className="space-y-1.5 text-sm text-[#1C2522]">
                  {scopeSummaryLines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#122620] text-[#F5F3EE] px-6 py-3.5 text-sm font-medium hover:bg-[#1B362E] transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Add to Google Calendar</span>
              </a>
              <a
                href={whatsappConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#122620]/25 bg-[#F5F3EE] text-[#122620] px-6 py-3.5 text-sm font-medium hover:border-[#122620] transition-colors whitespace-nowrap"
              >
                <span>Confirm via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 text-[#A87B36]" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-4 border-t border-[#E3DFD5] flex flex-wrap items-center justify-between gap-4 text-xs text-[#55615C]">
              <span>
                Need to adjust timing? Message our desk directly on {WHATSAPP_DISPLAY}.
              </span>
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="font-medium text-[#122620] underline underline-offset-4 hover:text-[#A87B36]"
              >
                Book another time
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-10 border-b border-[#E3DFD5]">
          <div className="max-w-3xl space-y-3">
            <h1 className="font-display font-bold text-[#122620] text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08]">
              Book a 30-minute partner discovery call.
            </h1>
            <p className="text-base sm:text-lg text-[#55615C] leading-relaxed">
              Speak directly with a Harare partner about your monthly books, ZIMRA filing
              status, or switching accountants cleanly.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Scheduler (External Embed OR Native Working Slot Booker) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {EXTERNAL_CALENDAR_EMBED_URL ? (
              <div className="bg-[#FFFFFF] border border-[#E3DFD5] p-3">
                <iframe
                  src={EXTERNAL_CALENDAR_EMBED_URL}
                  title="Bramwell Advisory Consultation Calendar"
                  className="w-full min-h-[680px] border-0"
                />
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#FFFFFF] border border-[#E3DFD5] p-5 sm:p-8 space-y-7"
              >
                {/* Step 1: Consultation Topic (Compact 2x2 Segmented Grid) */}
                <fieldset className="space-y-3">
                  <legend className="font-display font-bold text-base text-[#122620]">
                    1. Consultation Topic
                  </legend>
                  <div
                    className="grid grid-cols-2 gap-2.5"
                    role="radiogroup"
                    aria-label="Consultation Topic"
                  >
                    {TOPICS.map((item) => {
                      const active = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setTopic(item)}
                          className={`rounded-lg border px-3 sm:px-4 py-3 text-left text-xs sm:text-sm font-medium leading-snug transition-colors duration-150 ${
                            active
                              ? 'bg-[#122620] text-[#F5F3EE] border-[#122620]'
                              : 'bg-[#F5F3EE]/55 text-[#122620] border-[#E3DFD5] hover:border-[#122620]/40'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Step 2: Format (3-Column Segmented Control — safe at 390px) */}
                <div className="pt-6 border-t border-[#E3DFD5]">
                  <fieldset className="space-y-3">
                    <legend className="font-display font-bold text-base text-[#122620]">
                      2. Meeting Format
                    </legend>
                    <div
                      className="grid grid-cols-3 gap-2"
                      role="radiogroup"
                      aria-label="Meeting Format"
                    >
                      {FORMATS.map((fmt) => {
                        const active = format === fmt;
                        return (
                          <button
                            key={fmt}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            aria-label={fmt}
                            onClick={() => setFormat(fmt)}
                            className={`rounded-lg border px-2 py-3 text-center text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap overflow-hidden text-ellipsis ${
                              active
                                ? 'bg-[#122620] text-[#F5F3EE] border-[#122620]'
                                : 'bg-[#F5F3EE]/55 text-[#122620] border-[#E3DFD5] hover:border-[#122620]/40'
                            }`}
                          >
                            {fmt === 'Harare CBD Office' ? (
                              <>
                                <span className="sm:hidden">Harare Office</span>
                                <span className="hidden sm:inline">Harare CBD Office</span>
                              </>
                            ) : (
                              fmt
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>

                {/* Step 3: Interactive Upcoming Business-Day Picker + 30-Min Time Slots */}
                <div className="space-y-5 pt-6 border-t border-[#E3DFD5]">
                  <fieldset className="space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <legend className="font-display font-bold text-base text-[#122620]">
                        3. Date &amp; Time (CAT)
                      </legend>
                      <span className="text-xs text-[#55615C] whitespace-nowrap shrink-0">
                        Business days
                      </span>
                    </div>
                    <div
                      className="grid grid-cols-5 gap-1.5 sm:gap-2"
                      role="radiogroup"
                      aria-label="Upcoming consultation dates"
                    >
                      {upcomingDays.map((day) => {
                        const active = selectedIsoDate === day.isoDate;
                        return (
                          <button
                            key={day.isoDate}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            aria-label={day.fullLabel}
                            onClick={() => setSelectedIsoDate(day.isoDate)}
                            className={`rounded-lg border py-2.5 px-1 text-center transition-colors duration-150 ${
                              active
                                ? 'bg-[#122620] text-[#F5F3EE] border-[#122620]'
                                : 'bg-[#F5F3EE]/55 text-[#122620] border-[#E3DFD5] hover:border-[#122620]/40'
                            }`}
                          >
                            <span
                              className={`block text-[11px] ${
                                active ? 'text-[#C69C57]' : 'text-[#55615C]'
                              }`}
                            >
                              {day.weekdayShort}
                            </span>
                            <span className="block font-display font-bold text-base tabular-nums leading-tight mt-0.5">
                              {day.dayNumber}
                            </span>
                            <span
                              className={`block text-[11px] ${
                                active ? 'text-[#F5F3EE]/80' : 'text-[#55615C]'
                              }`}
                            >
                              {day.monthShort}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.date && (
                      <p className="text-xs text-red-700" role="alert">
                        {errors.date}
                      </p>
                    )}
                  </fieldset>

                  <fieldset className="space-y-2.5">
                    <legend className="text-xs font-medium text-[#55615C]">
                      30-Minute Time Slots ({selectedDayObj?.fullLabel})
                    </legend>
                    <div
                      className="grid grid-cols-3 sm:grid-cols-5 gap-2"
                      role="radiogroup"
                      aria-label="Available time slots"
                    >
                      {TIME_SLOTS.map((slot) => {
                        const active = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setSelectedTime(slot)}
                            className={`rounded-lg border py-2.5 px-2 text-center font-display font-semibold text-xs sm:text-sm tabular-nums whitespace-nowrap transition-colors duration-150 ${
                              active
                                ? 'bg-[#122620] text-[#F5F3EE] border-[#122620]'
                                : 'bg-[#FFFFFF] text-[#122620] border-[#E3DFD5] hover:border-[#122620]/40'
                            }`}
                          >
                            {slot} CAT
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>

                {/* Step 4: Business Details */}
                <div className="space-y-4 pt-6 border-t border-[#E3DFD5]">
                  <h2 className="font-display font-bold text-base text-[#122620]">
                    4. Your Business Details
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-full-name"
                        className="block text-xs font-medium text-[#122620] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-full-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Kudakwashe Ncube"
                        className="w-full rounded-md border border-[#E3DFD5] bg-[#F5F3EE]/40 px-3.5 py-2.5 text-sm text-[#122620] placeholder:text-[#55615C]/60 focus:border-[#122620] focus:bg-[#FFFFFF] transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-company"
                        className="block text-xs font-medium text-[#122620] mb-1.5"
                      >
                        Company / Practice Name *
                      </label>
                      <input
                        id="booking-company"
                        type="text"
                        autoComplete="organization"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Msasa Corridor Logistics"
                        className="w-full rounded-md border border-[#E3DFD5] bg-[#F5F3EE]/40 px-3.5 py-2.5 text-sm text-[#122620] placeholder:text-[#55615C]/60 focus:border-[#122620] focus:bg-[#FFFFFF] transition-colors"
                      />
                      {errors.companyName && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-medium text-[#122620] mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.co.zw"
                        className="w-full rounded-md border border-[#E3DFD5] bg-[#F5F3EE]/40 px-3.5 py-2.5 text-sm text-[#122620] placeholder:text-[#55615C]/60 focus:border-[#122620] focus:bg-[#FFFFFF] transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium text-[#122620] mb-1.5"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+263 79 ..."
                        className="w-full rounded-md border border-[#E3DFD5] bg-[#F5F3EE]/40 px-3.5 py-2.5 text-sm text-[#122620] placeholder:text-[#55615C]/60 focus:border-[#122620] focus:bg-[#FFFFFF] transition-colors"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-medium text-[#122620] mb-1.5"
                    >
                      Optional Notes (Current accounting software, ZIMRA status, or handover date)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Currently on QuickBooks with 14 staff; ITF263 renews next month."
                      className="w-full rounded-md border border-[#E3DFD5] bg-[#F5F3EE]/40 px-3.5 py-2.5 text-sm text-[#122620] placeholder:text-[#55615C]/60 focus:border-[#122620] focus:bg-[#FFFFFF] transition-colors"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#122620] text-[#F5F3EE] px-7 py-3.5 text-sm font-medium hover:bg-[#1B362E] transition-colors whitespace-nowrap"
                  >
                    <span>Confirm Discovery Call</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Hydrated Retainer Scope Card + Practice Info */}
          <aside
            className={`lg:col-span-5 space-y-6 ${
              hasRetainerBrief ? 'order-1 lg:order-2' : 'order-2 lg:order-2'
            }`}
          >
            {hasRetainerBrief && hydratedScope && (
              <div
                data-testid="hydrated-scope-card"
                className="bg-[#FFFFFF] border border-[#122620] border-t-2 border-t-[#A87B36] shadow-[4px_4px_0px_rgba(18,38,32,0.08)] p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E3DFD5]">
                  <div>
                    <p className="text-xs font-medium text-[#A87B36]">
                      Configured Retainer Brief
                    </p>
                    <h2 className="mt-1 font-display font-bold text-lg text-[#122620]">
                      {hydratedScope.tier || 'Custom Monthly Retainer'}
                    </h2>
                  </div>
                  {hydratedScope.estimate && (
                    <div className="text-right shrink-0">
                      <span className="font-display font-extrabold text-2xl text-[#122620] tabular-nums">
                        {formatUsd(hydratedScope.estimate)}
                      </span>
                      <span className="block text-[11px] text-[#55615C]">/ month USD</span>
                    </div>
                  )}
                </div>

                <dl className="space-y-2.5 text-sm">
                  {hydratedScope.staffLabel && (
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#55615C]">Staff Headcount</dt>
                      <dd className="font-medium text-[#122620]">
                        {hydratedScope.staffLabel}
                      </dd>
                    </div>
                  )}
                  {hydratedScope.volumeLabel && (
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#55615C]">Monthly Volume</dt>
                      <dd className="font-medium text-[#122620]">
                        {hydratedScope.volumeLabel} lines/mo
                      </dd>
                    </div>
                  )}
                  <div className="pt-2 border-t border-[#E3DFD5]">
                    <dt className="text-xs text-[#55615C] mb-1.5">
                      Statutory &amp; Advisory Add-ons
                    </dt>
                    {hydratedScope.addonLabels.length > 0 ? (
                      <dd className="space-y-1">
                        {hydratedScope.addonLabels.map((label) => (
                          <span
                            key={label}
                            className="flex items-center gap-2 text-sm text-[#122620]"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#A87B36] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{label}</span>
                          </span>
                        ))}
                      </dd>
                    ) : (
                      <dd className="text-sm text-[#55615C]">Core monthly scope only</dd>
                    )}
                  </div>
                </dl>

                <div className="pt-4 border-t border-[#E3DFD5] flex items-center justify-between gap-3 text-xs">
                  <Link
                    to="/retainers#estimator"
                    className="font-medium text-[#122620] underline underline-offset-4 hover:text-[#A87B36]"
                  >
                    Clear / Edit Scope
                  </Link>
                  <button
                    type="button"
                    onClick={handleClearScope}
                    className="text-[#55615C] hover:text-[#122620]"
                  >
                    Dismiss brief
                  </button>
                </div>
              </div>
            )}

            {/* Live Selection Recap */}
            <div className="bg-[#FFFFFF] border border-[#E3DFD5] p-6 space-y-4">
              <h2 className="font-display font-bold text-base text-[#122620] pb-3 border-b border-[#E3DFD5]">
                Your selected slot
              </h2>
              <dl className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar
                    className="w-4 h-4 text-[#A87B36] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#55615C]">Date</dt>
                    <dd className="font-medium text-[#122620]">
                      {selectedDayObj?.fullLabel}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#A87B36] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#55615C]">Time &amp; Format</dt>
                    <dd className="font-medium text-[#122620] tabular-nums">
                      {selectedTime} CAT · {format} (30 mins)
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="pt-4 border-t border-[#E3DFD5] space-y-2 text-xs text-[#55615C] leading-relaxed">
                <p className="font-medium text-[#122620]">What we cover on the call:</p>
                <p>
                  1. Current ledger software, bank volume, and USD/ZiG currency split.
                </p>
                <p>
                  2. Immediate ZIMRA TaRMS, ITF263, and NSSA filing priorities.
                </p>
                <p>
                  3. Fixed monthly USD fee confirmation and handover start date.
                </p>
              </div>
            </div>

            {/* Harare Office Reference */}
            <div className="bg-[#122620] text-[#F5F3EE] p-6 space-y-2">
              <p className="font-display font-semibold text-sm text-[#C69C57]">
                Harare CBD Office
              </p>
              <p className="text-sm text-[#F5F3EE]/85 leading-relaxed">{OFFICE_ADDRESS}</p>
              <p className="text-xs text-[#F5F3EE]/65">{OFFICE_HOURS}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
