import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../components/Layout';
import {
  COMPARISON_GROUPS,
  RETAINER_FAQS,
  RETAINER_TIERS,
} from '../data/practiceData';
import {
  ADDON_OPTIONS,
  AddonId,
  DEFAULT_ESTIMATOR_CONFIG,
  EstimatorConfig,
  STAFF_OPTIONS,
  VOLUME_OPTIONS,
  buildWhatsAppScopeUrl,
  calculateRetainerEstimate,
  formatUsd,
  serializeScopeToQuery,
} from '../utils/retainerEstimator';

type MobileTierTab = 'essential' | 'growth' | 'multiCurrency';

const MOBILE_TIER_TABS: { id: MobileTierTab; label: string; price: string }[] = [
  { id: 'essential', label: 'Essential', price: '$280' },
  { id: 'growth', label: 'Growth', price: '$550' },
  { id: 'multiCurrency', label: 'Multi-Currency', price: '$980' },
];

export const RetainersPage: React.FC = () => {
  const navigate = useNavigate();
  const [config, setConfig] = useState<EstimatorConfig>(DEFAULT_ESTIMATOR_CONFIG);
  const [mobileTierTab, setMobileTierTab] = useState<MobileTierTab>('growth');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Track estimator section visibility & inline summary visibility for floating mobile bar
  const estimatorSectionRef = useRef<HTMLElement | null>(null);
  const inlineSummaryRef = useRef<HTMLDivElement | null>(null);
  const [estimatorActive, setEstimatorActive] = useState(false);
  const [summaryVisible, setSummaryVisible] = useState(false);

  const estimate = useMemo(() => calculateRetainerEstimate(config), [config]);
  const bookUrl = useMemo(() => `/book?${serializeScopeToQuery(config)}`, [config]);
  const whatsappUrl = useMemo(
    () => buildWhatsAppScopeUrl(config, WHATSAPP_NUMBER),
    [config]
  );

  useEffect(() => {
    const estimatorEl = estimatorSectionRef.current;
    const summaryEl = inlineSummaryRef.current;
    if (!estimatorEl || !summaryEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setEstimatorActive(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    const summaryObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setSummaryVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.15 }
    );

    sectionObserver.observe(estimatorEl);
    summaryObserver.observe(summaryEl);

    return () => {
      sectionObserver.disconnect();
      summaryObserver.disconnect();
    };
  }, []);

  const toggleAddon = (id: AddonId) => {
    setConfig((prev) => {
      const exists = prev.addons.includes(id);
      return {
        ...prev,
        addons: exists ? prev.addons.filter((a) => a !== id) : [...prev.addons, id],
      };
    });
  };

  const showFloatingMobileBar = estimatorActive && !summaryVisible;

  return (
    <div className="pb-16 md:pb-0">
      {/* Page Header */}
      <section className="bg-[#F5F3EE] border-b border-[#E3DFD5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display font-bold text-[#122620] text-4xl sm:text-5xl tracking-[-0.03em] leading-[1.08]">
              Fixed-fee monthly USD retainers, priced clearly upfront.
            </h1>
            <p className="text-base sm:text-lg text-[#55615C] leading-relaxed">
              Choose a standard monthly package below or configure your exact staff count,
              transaction volume, and ZIMRA statutory add-ons in our live estimator.
            </p>
          </div>

          {/* 1. Three Transparent Fixed-Fee USD Retainer Cards */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {RETAINER_TIERS.map((tier) => {
              const tierBookQuery = serializeScopeToQuery({
                staff: tier.defaultStaff,
                volume: tier.defaultVolume,
                addons: tier.defaultAddons,
              });
              // Preserve exact advertised fixed package price in URL when selecting card directly
              const directParams = new URLSearchParams(tierBookQuery);
              directParams.set('tier', tier.name);
              directParams.set('estimate', String(tier.priceMonthly));

              return (
                <article
                  key={tier.id}
                  id={tier.id}
                  className={`scroll-mt-24 bg-[#FFFFFF] border p-6 sm:p-7 flex flex-col justify-between ${
                    tier.highlight
                      ? 'border-[#122620] border-t-2 border-t-[#A87B36] shadow-[4px_4px_0px_rgba(18,38,32,0.08)]'
                      : 'border-[#E3DFD5]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-display font-bold text-xl text-[#122620] tracking-tight">
                        {tier.name}
                      </h2>
                      {tier.badgeText && (
                        <span className="rounded-md bg-[#F5F3EE] border border-[#A87B36]/40 px-2.5 py-1 text-xs font-medium text-[#122620]">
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
                    <p className="mt-4 py-2.5 border-y border-[#E3DFD5] text-xs font-medium text-[#122620]">
                      {tier.limits}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {tier.features.map((feat) => (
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

                  <div className="mt-7 pt-5 border-t border-[#E3DFD5]">
                    <Link
                      to={`/book?${directParams.toString()}`}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                        tier.highlight
                          ? 'bg-[#122620] text-[#F5F3EE] hover:bg-[#1B362E]'
                          : 'border border-[#122620]/25 text-[#122620] hover:border-[#122620]'
                      }`}
                    >
                      <span>Select Tier &amp; Book Call</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Interactive Monthly Retainer Estimator */}
      <section
        id="estimator"
        ref={estimatorSectionRef}
        className="scroll-mt-24 py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E3DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-10 border-b border-[#E3DFD5]">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#122620] tracking-[-0.025em]">
                Interactive monthly retainer estimator.
              </h2>
              <p className="text-base text-[#55615C] leading-relaxed">
                Adjust your payroll headcount, monthly bank/invoice activity, and statutory
                filings to see your monthly USD retainer and pass the full brief straight to
                our booking calendar.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Compact Segmented Inputs */}
            <div className="lg:col-span-7 space-y-8">
              {/* Step A: Staff Headcount */}
              <fieldset className="space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <legend className="font-display font-bold text-base text-[#122620]">
                    1. Staff Headcount (Payroll &amp; NSSA)
                  </legend>
                  <span className="text-xs text-[#55615C] tabular-nums whitespace-nowrap shrink-0">
                    {estimate.staffAdjustment === 0
                      ? 'Included in base'
                      : `+${formatUsd(estimate.staffAdjustment)}/mo`}
                  </span>
                </div>
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                  role="radiogroup"
                  aria-label="Staff Headcount"
                >
                  {STAFF_OPTIONS.map((opt) => {
                    const active = config.staff === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setConfig((prev) => ({ ...prev, staff: opt.id }))}
                        className={`rounded-lg border px-3 py-3 text-left transition-colors duration-150 ${
                          active
                            ? 'bg-[#122620] text-[#F5F3EE] border-[#122620]'
                            : 'bg-[#F5F3EE]/60 text-[#122620] border-[#E3DFD5] hover:border-[#122620]/40'
                        }`}
                      >
                        <span className="block font-display font-bold text-sm whitespace-nowrap">
                          {opt.shortLabel} staff
                        </span>
                        <span
                          className={`block text-xs mt-0.5 tabular-nums ${
                            active ? 'text-[#C69C57]' : 'text-[#55615C]'
                          }`}
                        >
                          {opt.adjustment === 0 ? '+$0' : `+$${opt.adjustment}/mo`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Step B: Monthly Bank & Invoice Volume */}
              <div className="pt-6 border-t border-[#E3DFD5]">
                <fieldset className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <legend className="font-display font-bold text-base text-[#122620]">
                      2. Monthly Bank &amp; Invoice Volume
                    </legend>
                    <span className="text-xs text-[#55615C] tabular-nums whitespace-nowrap shrink-0">
                      {formatUsd(estimate.basePrice)}/mo base
                    </span>
                  </div>
                  <div
                    className="grid grid-cols-3 gap-2"
                    role="radiogroup"
                    aria-label="Monthly Bank and Invoice Volume"
                  >
                    {VOLUME_OPTIONS.map((opt) => {
                      const active = config.volume === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setConfig((prev) => ({ ...prev, volume: opt.id }))}
                          className={`rounded-lg border px-3 py-3 text-left transition-colors duration-150 ${
                            active
                              ? 'bg-[#122620] text-[#F5F3EE] border-[#122620]'
                              : 'bg-[#F5F3EE]/60 text-[#122620] border-[#E3DFD5] hover:border-[#122620]/40'
                          }`}
                        >
                          <span className="block font-display font-bold text-sm whitespace-nowrap">
                            {opt.label}
                          </span>
                          <span
                            className={`block text-xs mt-0.5 tabular-nums ${
                              active ? 'text-[#C69C57]' : 'text-[#55615C]'
                            }`}
                          >
                            ${opt.basePrice} base
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              {/* Step C: Statutory & Advisory Add-ons */}
              <div className="pt-6 border-t border-[#E3DFD5]">
                <fieldset className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <legend className="font-display font-bold text-base text-[#122620]">
                      3. Statutory &amp; Advisory Add-ons
                    </legend>
                    <span className="text-xs text-[#55615C] tabular-nums whitespace-nowrap shrink-0">
                      {config.addons.length} selected
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {ADDON_OPTIONS.map((addon) => {
                      const checked = config.addons.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleAddon(addon.id)}
                          className={`rounded-lg border px-4 py-3.5 text-left flex items-start justify-between gap-3 transition-colors duration-150 ${
                            checked
                              ? 'bg-[#F5F3EE] border-[#122620] text-[#122620]'
                              : 'bg-[#FFFFFF] border-[#E3DFD5] text-[#1C2522] hover:border-[#122620]/40'
                          }`}
                        >
                          <span className="flex items-start gap-2.5">
                            <span
                              className={`mt-0.5 w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 transition-colors ${
                                checked
                                  ? 'bg-[#122620] border-[#122620] text-[#F5F3EE]'
                                  : 'border-[#55615C]/50 bg-[#FFFFFF]'
                              }`}
                              aria-hidden="true"
                            >
                              {checked && <Check className="w-3 h-3" />}
                            </span>
                            <span className="text-sm font-medium leading-snug">
                              {addon.label}
                            </span>
                          </span>
                          <span className="text-xs font-display font-semibold text-[#A87B36] whitespace-nowrap tabular-nums shrink-0">
                            +${addon.monthlyPrice}/mo
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
            </div>

            {/* Right Column: Sticky Live Summary Card (NEVER inside Reveal / transform) */}
            <div
              ref={inlineSummaryRef}
              className="lg:col-span-5 lg:sticky lg:top-24"
            >
              <div className="bg-[#FFFFFF] border border-[#122620] border-t-2 border-t-[#A87B36] shadow-[4px_4px_0px_rgba(18,38,32,0.08)] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E3DFD5]">
                  <span className="text-xs font-medium text-[#55615C]">
                    Estimated monthly retainer
                  </span>
                  <span className="rounded-md bg-[#F5F3EE] border border-[#E3DFD5] px-2.5 py-1 text-xs font-medium text-[#122620]">
                    Match: {estimate.recommendedTier}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span
                    data-testid="estimator-total"
                    className="font-display font-extrabold text-4xl sm:text-5xl text-[#122620] tracking-tight tabular-nums transition-opacity duration-150"
                  >
                    {formatUsd(estimate.total)}
                  </span>
                  <span className="text-sm text-[#55615C]">/ month USD</span>
                </div>

                {/* Itemized Breakdown */}
                <dl className="mt-6 pt-5 border-t border-[#E3DFD5] space-y-2.5 text-sm">
                  {estimate.breakdown.map((line) => (
                    <div
                      key={line.label}
                      className="flex items-center justify-between gap-4"
                    >
                      <dt className="text-[#55615C]">{line.label}</dt>
                      <dd className="font-display font-semibold text-[#122620] tabular-nums whitespace-nowrap">
                        {formatUsd(line.amount)}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 pt-5 border-t border-[#E3DFD5] space-y-3">
                  <button
                    type="button"
                    onClick={() => navigate(bookUrl)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#122620] text-[#F5F3EE] px-5 py-3.5 text-sm font-medium hover:bg-[#1B362E] transition-colors whitespace-nowrap"
                  >
                    <span>Lock This Retainer &amp; Book Call</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#122620]/25 bg-[#F5F3EE] text-[#122620] px-5 py-3 text-sm font-medium hover:border-[#122620] transition-colors whitespace-nowrap"
                  >
                    <span>Send Scope on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 text-[#A87B36]" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-4 text-xs text-[#55615C] leading-relaxed">
                  Final fixed fee is confirmed after a 15-minute review of your current
                  trial balance and TaRMS account. 30-day rolling agreement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full Retainer Inclusion Matrix (Desktop Table + Mobile 3-Tab Switcher) */}
      <section className="py-16 sm:py-24 bg-[#F5F3EE] border-b border-[#E3DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 pb-8">
            <h2 className="font-display font-bold text-3xl text-[#122620] tracking-[-0.025em]">
              Full retainer inclusion matrix.
            </h2>
            <p className="text-base text-[#55615C]">
              Line-by-line deliverables across bookkeeping, ZIMRA statutory filings,
              payroll, and partner advisory.
            </p>
          </div>

          {/* Desktop 4-Column Ledger Table */}
          <div className="hidden md:block bg-[#FFFFFF] border border-[#E3DFD5] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#122620]/15 bg-[#F5F3EE]/60">
                  <th className="py-4 px-6 font-display font-bold text-sm text-[#122620] w-[38%]">
                    Deliverable
                  </th>
                  <th className="py-4 px-5 font-display font-bold text-sm text-[#122620] tabular-nums">
                    Essential ($280)
                  </th>
                  <th className="py-4 px-5 font-display font-bold text-sm text-[#122620] bg-[#F5F3EE] border-x border-[#E3DFD5] tabular-nums">
                    Growth ($550)
                  </th>
                  <th className="py-4 px-5 font-display font-bold text-sm text-[#122620] tabular-nums">
                    Multi-Currency ($980)
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_GROUPS.map((group) => (
                  <React.Fragment key={group.category}>
                    <tr className="bg-[#122620]/[0.03] border-y border-[#E3DFD5]">
                      <th
                        colSpan={4}
                        className="py-3 px-6 font-display font-semibold text-xs text-[#A87B36]"
                      >
                        {group.category}
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr
                        key={row.feature}
                        className="border-b border-[#E3DFD5] last:border-b-0 text-sm"
                      >
                        <td className="py-3.5 px-6 text-[#1C2522] font-medium">
                          {row.feature}
                        </td>
                        <td className="py-3.5 px-5 text-[#55615C]">{row.essential}</td>
                        <td className="py-3.5 px-5 text-[#122620] font-medium bg-[#F5F3EE]/45 border-x border-[#E3DFD5]">
                          {row.growth}
                        </td>
                        <td className="py-3.5 px-5 text-[#55615C]">
                          {row.multiCurrency}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile 3-Tab Segmented Switcher (Zero horizontal scroll) */}
          <div className="block md:hidden space-y-4">
            <div
              role="tablist"
              aria-label="Compare retainer tiers"
              className="grid grid-cols-3 gap-1 p-1 bg-[#E9E4D9]/70 border border-[#E3DFD5] rounded-lg"
            >
              {MOBILE_TIER_TABS.map((tab) => {
                const active = mobileTierTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMobileTierTab(tab.id)}
                    className={`rounded-md py-2.5 px-2 text-center transition-colors ${
                      active
                        ? 'bg-[#122620] text-[#F5F3EE]'
                        : 'text-[#122620] hover:bg-[#FFFFFF]/60'
                    }`}
                  >
                    <span className="block text-xs font-display font-bold whitespace-nowrap">
                      {tab.label}
                    </span>
                    <span
                      className={`block text-[11px] tabular-nums mt-0.5 ${
                        active ? 'text-[#C69C57]' : 'text-[#55615C]'
                      }`}
                    >
                      {tab.price}/mo
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-[#FFFFFF] border border-[#E3DFD5] divide-y divide-[#E3DFD5]">
              {COMPARISON_GROUPS.map((group) => (
                <div key={group.category} className="p-4">
                  <h3 className="font-display font-semibold text-xs text-[#A87B36] pb-3 border-b border-[#E3DFD5]">
                    {group.category}
                  </h3>
                  <dl className="divide-y divide-[#E3DFD5]">
                    {group.rows.map((row) => (
                      <div
                        key={row.feature}
                        className="py-3 flex items-start justify-between gap-4 text-sm"
                      >
                        <dt className="text-[#55615C] leading-snug">{row.feature}</dt>
                        <dd className="font-medium text-[#122620] text-right shrink-0">
                          {row[mobileTierTab]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Retainer FAQ Accordion */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 pb-8 border-b border-[#E3DFD5]">
            <h2 className="font-display font-bold text-3xl text-[#122620] tracking-[-0.025em]">
              Common retainer questions.
            </h2>
            <p className="text-base text-[#55615C]">
              Direct answers on agreements, switching accountants, software ownership, and
              USD/ZiG billing.
            </p>
          </div>

          <div className="divide-y divide-[#E3DFD5] border-b border-[#E3DFD5]">
            {RETAINER_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-[#122620]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#A87B36] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-[15px] text-[#55615C] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Floating Mobile Summary Bar (only active on mobile when estimator is in view & summary is below the fold) */}
      {showFloatingMobileBar && (
        <div
          data-testid="mobile-estimator-bar"
          className="fixed bottom-3 inset-x-3 z-40 md:hidden bg-[#122620] text-[#F5F3EE] border border-[#A87B36]/50 rounded-lg px-4 py-2.5 shadow-lg flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="text-[11px] text-[#F5F3EE]/70 leading-tight truncate">
              {estimate.recommendedTier}
            </p>
            <p className="font-display font-bold text-lg text-[#F5F3EE] leading-tight tabular-nums whitespace-nowrap">
              {formatUsd(estimate.total)}/mo
            </p>
          </div>
          <Link
            to={bookUrl}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F5F3EE] text-[#122620] px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
          >
            <span>Book Call</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
};
