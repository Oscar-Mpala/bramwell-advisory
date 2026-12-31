import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { EditorialImage } from '../components/EditorialImage';
import { WHATSAPP_NUMBER } from '../components/Layout';
import {
  CLIENT_REVIEWS,
  INDUSTRIES_SERVED,
  MONTHLY_CLOSE_RHYTHM,
  PRACTICE_PILLARS,
  RETAINER_TIERS,
  SOFTWARE_SUPPORTED,
} from '../data/practiceData';
import { INSIGHT_ARTICLES } from '../data/insights';
import { formatUsd } from '../utils/retainerEstimator';

export const HomePage: React.FC = () => {
  const [showAllMobileReviews, setShowAllMobileReviews] = useState(false);

  const latestInsights = INSIGHT_ARTICLES.slice(0, 3);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Bramwell Advisory, I would like to discuss a monthly accounting retainer or ZIMRA cleanup for our company.'
  )}`;

  return (
    <div>
      {/* 1. Full-Viewport Editorial Hero */}
      <section className="relative min-h-[calc(100dvh-4rem)] flex items-center overflow-hidden bg-[#F3EFE6] border-b border-[#DDD6C8]">
        {/* Crisp 0.06 architectural ledger grid masked away from the left headline */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(18, 38, 32, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(18, 38, 32, 0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            WebkitMaskImage:
              'radial-gradient(ellipse 82% 85% at 74% 50%, #000 35%, transparent 92%)',
            maskImage:
              'radial-gradient(ellipse 82% 85% at 74% 50%, #000 35%, transparent 92%)',
          }}
        />

        <div className="relative max-w-[1240px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center">
            {/* Left Column: Staggered Editorial Entrance */}
            <div className="space-y-6 lg:space-y-7">
              <div className="hero-enter space-y-5">
                <h1 className="font-display font-bold text-[#122620] text-[clamp(2.35rem,4.35vw,3.9rem)] leading-[1.05] tracking-[-0.03em] max-w-[38rem]">
                  Books that stay ready for the bank, ZIMRA, and{' '}
                  <span className="font-editorial italic font-normal text-[#122620]">
                    the boardroom.
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-[#4E5A55] leading-relaxed max-w-[34rem] text-pretty">
                  Fixed-fee monthly accounting, on-time ZIMRA &amp; NSSA filings, and
                  dual-currency USD/ZiG reconciliation for Harare SMEs.
                </p>
              </div>

              {/* Hero CTAs: full-width stacked on mobile */}
              <div className="hero-enter hero-enter-delay-1 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <Link
                  to="/book"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#122620] text-[#F5F3EE] px-7 py-3.5 text-sm font-medium shadow-[0_2px_10px_rgba(18,38,32,0.16)] hover:bg-[#1B362E] transition-colors whitespace-nowrap"
                >
                  <span>Book a Discovery Call</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/retainers"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-[#122620]/30 bg-[#FFFFFF] text-[#122620] px-7 py-3.5 text-sm font-medium hover:border-[#122620] transition-colors whitespace-nowrap"
                >
                  See Monthly Retainers
                </Link>
              </div>

              {/* 3-Column Horizontal Metric Strip — single baseline at 390px + quiet brass anchor */}
              <div className="hero-enter hero-enter-delay-2 relative pt-6 border-t border-[#DDD6C8] max-w-[34rem]">
                <span
                  className="absolute top-[-1px] left-0 w-8 h-[2px] bg-[#A87B36]"
                  aria-hidden="true"
                />
                <dl className="grid grid-cols-3 divide-x divide-[#DDD6C8]">
                  <div className="pr-3 sm:pr-6">
                    <dt className="sr-only">Active SMEs</dt>
                    <dd className="font-display font-bold text-[#122620] text-lg sm:text-2xl tracking-tight whitespace-nowrap tabular-nums">
                      140+ SMEs
                    </dd>
                    <p className="text-[11px] sm:text-xs text-[#55615C] mt-1 leading-snug">
                      Active retainers
                    </p>
                  </div>
                  <div className="px-3 sm:px-6">
                    <dt className="sr-only">Filing track record</dt>
                    <dd className="font-display font-bold text-[#122620] text-lg sm:text-2xl tracking-tight whitespace-nowrap tabular-nums">
                      100%
                    </dd>
                    <p className="text-[11px] sm:text-xs text-[#55615C] mt-1 leading-snug">
                      On-time filings
                    </p>
                  </div>
                  <div className="pl-3 sm:pl-6">
                    <dt className="sr-only">Starter monthly tier</dt>
                    <dd className="font-display font-bold text-[#122620] text-lg sm:text-2xl tracking-tight whitespace-nowrap tabular-nums">
                      $280/mo
                    </dd>
                    <p className="text-[11px] sm:text-xs text-[#55615C] mt-1 leading-snug">
                      Fixed starter tier
                    </p>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Column: Gallery-Matted Editorial Photography + Grounded Credential Bar */}
            <div className="hero-enter hero-enter-delay-2 flex lg:justify-end">
              <div className="w-full lg:max-w-[445px] bg-[#FFFFFF] p-2.5 border border-[#D8D1C2] border-t-2 border-t-[#A87B36] shadow-[8px_8px_0_rgba(18,38,32,0.07)]">
                <div className="ring-1 ring-[#122620]/8">
                  <EditorialImage
                    src="/images/hero-advisory.webp"
                    alt="Bramwell Advisory private financial advisory conference table in Harare"
                    aspectClassName="aspect-[4/4.6] lg:aspect-[4/4.5]"
                    fallbackLabel="Bramwell Advisory · Harare CBD"
                    priority
                  />
                </div>
                <div className="px-3 pt-3 pb-1.5 bg-[#FFFFFF] flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#122620]">
                    ZIMRA Registered Tax Agents · Harare CBD
                  </span>
                  <span
                    className="w-7 h-[1.5px] bg-[#A87B36] shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Client Industries & Software Ledger Strip (2-Row Architectural Ledger) */}
      <section className="bg-[#FFFFFF] border-b border-[#DDD6C8]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#EAE4D8]">
          {/* Row 1: Industries Served */}
          <div className="py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-8">
            <span className="text-xs font-medium text-[#55615C] lg:w-36 shrink-0">
              Industries served
            </span>

            {/* Mobile & Tablet: clean architectural tags (zero dangling slashes) */}
            <div className="flex flex-wrap gap-2 lg:hidden">
              {INDUSTRIES_SERVED.map((industry) => (
                <span
                  key={industry}
                  className="rounded-md bg-[#F3EFE6]/75 border border-[#DDD6C8] px-3 py-1.5 text-xs font-medium text-[#122620]"
                >
                  {industry}
                </span>
              ))}
            </div>

            {/* Desktop: single crisp horizontal baseline with hairline dividers */}
            <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-between gap-4">
              {INDUSTRIES_SERVED.map((industry, idx) => (
                <React.Fragment key={industry}>
                  <span className="text-[13.5px] font-medium text-[#122620] whitespace-nowrap">
                    {industry}
                  </span>
                  {idx < INDUSTRIES_SERVED.length - 1 && (
                    <span
                      className="h-3.5 w-px bg-[#DDD6C8] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Row 2: Ledgers Supported */}
          <div className="py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-8">
            <span className="text-xs font-medium text-[#55615C] lg:w-36 shrink-0">
              Ledgers supported
            </span>

            {/* Mobile & Tablet: crisp bordered ledger marks (zero orphan dots) */}
            <div className="flex flex-wrap gap-2 lg:hidden">
              {SOFTWARE_SUPPORTED.map((software) => (
                <span
                  key={software}
                  className="rounded-md bg-[#FFFFFF] border border-[#122620]/20 px-3 py-1.5 text-xs font-display font-semibold text-[#122620]"
                >
                  {software}
                </span>
              ))}
            </div>

            {/* Desktop: single crisp horizontal baseline with brass-tinted hairlines */}
            <div className="hidden lg:flex lg:items-center lg:gap-7">
              {SOFTWARE_SUPPORTED.map((software, idx) => (
                <React.Fragment key={software}>
                  <span className="font-display text-sm font-semibold tracking-tight text-[#122620] whitespace-nowrap">
                    {software}
                  </span>
                  {idx < SOFTWARE_SUPPORTED.length - 1 && (
                    <span
                      className="h-3.5 w-px bg-[#A87B36]/45 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Practice Pillars (4-Card Architectural Grid) */}
      <section className="py-16 sm:py-24 bg-[#F3EFE6]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DDD6C8]">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-display font-bold text-[#122620] text-3xl sm:text-4xl tracking-[-0.025em]">
                  Four disciplines under one monthly retainer.
                </h2>
                <p className="text-base text-[#55615C] leading-relaxed">
                  Every client works with a named Harare account lead supported by specialist
                  tax and payroll desks—no handoffs to anonymous junior pools.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#122620] hover:text-[#A87B36] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore all services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRACTICE_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.id} delayMs={index * 60}>
                <article className="h-full bg-[#FFFFFF] border border-[#DDD6C8] p-6 sm:p-8 flex flex-col justify-between hover:border-[#122620]/35 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#DDD6C8]">
                      <span className="font-display text-sm font-semibold text-[#A87B36] tabular-nums">
                        {pillar.number}.
                      </span>
                      <Link
                        to={pillar.anchor}
                        className="text-xs font-medium text-[#55615C] hover:text-[#122620] inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Scope details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                    <h3 className="mt-5 font-display font-bold text-xl text-[#122620] tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#55615C] leading-relaxed">
                      {pillar.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[#DDD6C8] pt-5">
                      {pillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#1C2522]"
                        >
                          <Check
                            className="w-4 h-4 text-[#A87B36] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#DDD6C8]">
                    <Link
                      to={pillar.anchor}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#122620] hover:text-[#A87B36] transition-colors"
                    >
                      <span>View deliverables</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Full-Bleed Dark Contrast Section: Your Monthly Close Rhythm */}
      <section className="relative bg-[#122620] text-[#F5F3EE] py-16 sm:py-24 border-y border-[#A87B36]/30 overflow-hidden">
        <div
          className="absolute inset-0 ledger-grid-dark pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-3 pb-10 border-b border-[#F5F3EE]/15">
              <h2 className="font-display font-bold text-[#F5F3EE] text-3xl sm:text-4xl tracking-[-0.025em]">
                Your monthly close rhythm.
              </h2>
              <p className="text-base text-[#F5F3EE]/80 leading-relaxed">
                How we run your books every month so ZIMRA deadlines, NSSA schedules, and
                management reports clear on a fixed calendar—without last-minute panic.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MONTHLY_CLOSE_RHYTHM.map((step, idx) => (
              <Reveal key={step.dayRange} delayMs={idx * 70}>
                <div className="h-full border border-[#F5F3EE]/15 bg-[#122620]/70 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-[#F5F3EE]/12">
                      <span className="font-display font-semibold text-sm text-[#C69C57] tabular-nums">
                        {step.dayRange}
                      </span>
                      <span className="text-xs text-[#F5F3EE]/45 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display font-bold text-lg text-[#F5F3EE] tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#F5F3EE]/75 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Retainer Tiers Preview */}
      <section className="py-16 sm:py-24 bg-[#F3EFE6] border-b border-[#DDD6C8]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DDD6C8]">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-display font-bold text-[#122620] text-3xl sm:text-4xl tracking-[-0.025em]">
                  Transparent monthly USD retainers.
                </h2>
                <p className="text-base text-[#55615C] leading-relaxed">
                  Fixed monthly pricing anchored to headcount, transaction volume, and
                  statutory scope—never unpredictable hourly timesheets.
                </p>
              </div>
              <Link
                to="/retainers#estimator"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#122620] hover:text-[#A87B36] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Configure in live estimator</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {RETAINER_TIERS.map((tier, idx) => (
              <Reveal key={tier.id} delayMs={idx * 70}>
                <div
                  className={`h-full bg-[#FFFFFF] border flex flex-col justify-between p-6 sm:p-7 ${
                    tier.highlight
                      ? 'border-[#122620] border-t-2 border-t-[#A87B36] shadow-[4px_4px_0px_rgba(18,38,32,0.08)]'
                      : 'border-[#DDD6C8]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display font-bold text-xl text-[#122620] tracking-tight">
                        {tier.name}
                      </h3>
                      {tier.badgeText && (
                        <span className="rounded-md bg-[#F3EFE6] border border-[#A87B36]/40 px-2.5 py-1 text-xs font-medium text-[#122620]">
                          {tier.badgeText}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#122620] tracking-tight tabular-nums">
                        {formatUsd(tier.priceMonthly)}
                      </span>
                      <span className="text-sm text-[#55615C]">/ month USD</span>
                    </div>

                    <p className="mt-3 text-sm text-[#55615C] leading-relaxed">
                      {tier.subtitle}
                    </p>
                    <p className="mt-4 py-2.5 border-y border-[#DDD6C8] text-xs font-medium text-[#122620]">
                      {tier.limits}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {tier.features.slice(0, 4).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#1C2522]"
                        >
                          <Check
                            className="w-4 h-4 text-[#A87B36] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#DDD6C8] flex flex-col gap-2.5">
                    <Link
                      to={`/retainers#${tier.id}`}
                      className={`w-full inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                        tier.highlight
                          ? 'bg-[#122620] text-[#F5F3EE] hover:bg-[#1B362E]'
                          : 'border border-[#122620]/25 text-[#122620] hover:border-[#122620]'
                      }`}
                    >
                      Compare {tier.name} Tier
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Client Outcomes & Reviews (3x2 Desktop Grid, Mobile capped to 3 with Show All) */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#DDD6C8]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-3 pb-10 border-b border-[#DDD6C8]">
              <h2 className="font-display font-bold text-[#122620] text-3xl sm:text-4xl tracking-[-0.025em]">
                Trusted by Harare business owners.
              </h2>
              <p className="text-base text-[#55615C] leading-relaxed">
                Long-term retainer relationships across logistics, clinics, wholesale trade,
                and engineering contractors.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLIENT_REVIEWS.map((review, index) => {
              const hiddenOnMobile = !showAllMobileReviews && index >= 3;
              return (
                <article
                  key={review.id}
                  className={`${
                    hiddenOnMobile ? 'hidden md:flex' : 'flex'
                  } flex-col justify-between bg-[#F3EFE6]/65 border border-[#DDD6C8] p-6`}
                >
                  <blockquote className="text-sm sm:text-[15px] text-[#1C2522] leading-relaxed">
                    “{review.quote}”
                  </blockquote>
                  <div className="mt-6 pt-4 border-t border-[#DDD6C8]">
                    <p className="font-display font-bold text-sm text-[#122620]">
                      {review.author}
                    </p>
                    <p className="text-xs text-[#55615C] mt-0.5">
                      {review.role}, {review.company}
                    </p>
                    <p className="text-xs text-[#A87B36] mt-2 font-medium">
                      {review.sector} · {review.tenure}
                    </p>
                  </div>
                </article>
              );
            })}

            {/* 6th Architectural Proof Card: balances 2x3 tablet & 3x2 desktop grid */}
            <aside className="hidden md:flex flex-col justify-between bg-[#122620] text-[#F5F3EE] border border-[#122620] p-6 relative overflow-hidden">
              <div
                className="absolute inset-0 ledger-grid-dark pointer-events-none opacity-60"
                aria-hidden="true"
              />
              <div className="relative space-y-4">
                <div className="pb-4 border-b border-[#F5F3EE]/15">
                  <p className="font-display font-extrabold text-3xl text-[#F5F3EE] tracking-tight tabular-nums">
                    96%
                  </p>
                  <p className="text-xs text-[#C69C57] font-medium mt-1">
                    Annual retainer client retention
                  </p>
                </div>
                <p className="text-sm text-[#F5F3EE]/80 leading-relaxed">
                  Every new client follows a structured 14-day handover from their current
                  accountant—covering professional clearance, TaRMS review, and opening
                  balances with zero missed statutory dates.
                </p>
              </div>
              <div className="relative mt-6 pt-4 border-t border-[#F5F3EE]/15">
                <Link
                  to="/book?topic=Switching+Accountants"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F3EE] hover:text-[#C69C57] transition-colors"
                >
                  <span>Plan a clean mid-year handover</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          <div className="mt-6 md:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobileReviews((prev) => !prev)}
              className="w-full inline-flex items-center justify-center rounded-md border border-[#122620]/25 bg-[#FFFFFF] text-[#122620] px-4 py-3 text-sm font-medium hover:border-[#122620] transition-colors"
            >
              {showAllMobileReviews
                ? 'Show Fewer Reviews'
                : `Show All ${CLIENT_REVIEWS.length} Reviews`}
            </button>
          </div>
        </div>
      </section>

      {/* 7. Latest Statutory Briefings (3-Card Editorial Strip) */}
      <section className="py-16 sm:py-24 bg-[#F3EFE6] border-b border-[#DDD6C8]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DDD6C8]">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-display font-bold text-[#122620] text-3xl sm:text-4xl tracking-[-0.025em]">
                  Latest statutory briefings.
                </h2>
                <p className="text-base text-[#55615C] leading-relaxed">
                  Practical guidance on ZIMRA compliance, dual-currency ledgers, QPD dates,
                  and payroll schedules written by our partners.
                </p>
              </div>
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#122620] hover:text-[#A87B36] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Tax Calendar &amp; All Briefings</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestInsights.map((article, idx) => (
              <Reveal key={article.slug} delayMs={idx * 60}>
                <article className="h-full bg-[#FFFFFF] border border-[#DDD6C8] p-6 flex flex-col justify-between hover:border-[#122620]/40 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-md bg-[#F3EFE6] border border-[#DDD6C8] px-2.5 py-1 text-xs font-medium text-[#122620]">
                        {article.category}
                      </span>
                      <span className="text-xs text-[#55615C] tabular-nums">
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="mt-5 font-editorial font-medium text-xl sm:text-[22px] leading-snug text-[#122620]">
                      <Link
                        to={`/insights/${article.slug}`}
                        className="hover:text-[#A87B36] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm text-[#55615C] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#DDD6C8] flex items-center justify-between text-xs text-[#55615C]">
                    <span className="tabular-nums">{article.publishedDisplay}</span>
                    <Link
                      to={`/insights/${article.slug}`}
                      className="font-medium text-[#122620] hover:text-[#A87B36] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Read briefing</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Closing Conversion Band */}
      <section className="py-16 sm:py-24 bg-[#F3EFE6]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-[#FFFFFF] border border-[#122620] shadow-[6px_6px_0px_rgba(18,38,32,0.08)] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <h2 className="font-display font-bold text-[#122620] text-2xl sm:text-3xl lg:text-4xl tracking-[-0.025em]">
                  Switching accountants or clearing a ZIMRA backlog?
                </h2>
                <p className="text-base text-[#55615C] leading-relaxed max-w-2xl">
                  Book a 30-minute discovery call with a senior partner. We review your
                  current ledger status, confirm your fixed USD retainer, and map out a clean
                  handover date.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  to="/book"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#122620] text-[#F5F3EE] px-6 py-3.5 text-sm font-medium hover:bg-[#1B362E] transition-colors whitespace-nowrap"
                >
                  <span>Book 30-Minute Call</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#122620]/25 bg-[#F3EFE6] text-[#122620] px-6 py-3.5 text-sm font-medium hover:border-[#122620] transition-colors whitespace-nowrap"
                >
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 text-[#A87B36]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
