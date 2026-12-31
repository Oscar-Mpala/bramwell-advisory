import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { EditorialImage } from '../components/EditorialImage';

interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  summary: string;
  topicQuery: string;
  whoItIsFor: string;
  deliverables: string[];
  cadence: string;
}

const SERVICE_SECTIONS: ServiceDetail[] = [
  {
    id: 'bookkeeping',
    number: '01',
    title: 'Monthly Bookkeeping & Management Accounts',
    summary:
      'Clean, audit-ready cloud ledgers closed on a strict monthly calendar so business owners never wait until financial year-end to understand cash flow and gross margins.',
    topicQuery: 'Monthly Retainer',
    whoItIsFor:
      'Owner-managed trading companies, private medical practices, distributors, and service agencies operating in USD or dual USD/ZiG currencies.',
    cadence: 'Bank feeds reconciled Days 1–5; Management Pack delivered by the 15th.',
    deliverables: [
      'Monthly bank, Nostro, ZiG RTGS, POS, and petty cash reconciliations',
      'Customer invoicing support, accounts receivable ageing, and supplier ledger matching',
      'USD and ZiG dual-currency transaction coding using daily official RBZ interbank rates',
      'Monthly Income Statement, Balance Sheet, Cash-Flow Summary, and margin commentary',
      'Fixed asset register maintenance and monthly depreciation journals',
      'Xero, QuickBooks Online, Sage Business Cloud, and Pastel administration',
    ],
  },
  {
    id: 'tax-compliance',
    number: '02',
    title: 'ZIMRA Tax & ITF263 Compliance',
    summary:
      'Continuous TaRMS ledger monitoring and accurate statutory filings so your ITF263 Tax Clearance Certificate stays active and corporate clients never withhold 30% on invoices.',
    topicQuery: 'Tax Clearance / Filing Rescue',
    whoItIsFor:
      'VAT-registered SMEs, tender contractors, and growing companies resolving unallocated TaRMS balances or historic filing gaps.',
    cadence: 'VAT 7 filed ahead of the 25th; QPD forecasts issued 14 days prior to cutoff.',
    deliverables: [
      'Monthly ZIMRA VAT 7 preparation reconciled against fiscalised sales Z-reports',
      'Quarterly Payment Date (QPD) corporate tax forecasts for 25 March, June, September, and December',
      'ITF263 Tax Clearance monitoring, pre-expiry ledger audits, and renewal submissions',
      'Annual Corporate Income Tax Returns (ITF12C) with full tax computation schedules',
      'Withholding tax (non-resident, contract, and director fees) compliance and remittances',
      'Direct ZIMRA query correspondence, TaRMS ledger cleanups, and penalty mitigation requests',
    ],
  },
  {
    id: 'payroll',
    number: '03',
    title: 'Payroll, PAYE & NSSA Administration',
    summary:
      'Confidential, on-time payroll processing covering USD and split-currency remuneration, ensuring employees receive clean payslips and statutory returns clear before penalties accrue.',
    topicQuery: 'Monthly Retainer',
    whoItIsFor:
      'Harare SMEs with 3 to 75 staff across office, logistics, clinic, or field contractor teams.',
    cadence: 'Payroll locked 24th; Payslips 26th; P2 & NSSA filed by 10th; ZIMDEF by 15th.',
    deliverables: [
      'Monthly payroll calculation in USD or split USD/ZiG using current FDS tax tables',
      'Encrypted individual employee payslips and bank batch upload schedules',
      'ZIMRA P2 (PAYE and 3% AIDS Levy) preparation and submission by the 10th',
      'NSSA P4A return and WCIF contribution schedules reconciled to active ceilings by the 10th',
      'ZIMDEF (1% gross wage bill) and applicable NEC statutory schedules by the 15th',
      'Employee onboarding, termination FDS adjustments, leave registers, and annual P6 tax certificates',
    ],
  },
  {
    id: 'advisory',
    number: '04',
    title: 'Fractional CFO & Tender Financials',
    summary:
      'Commercial financial leadership for companies applying for bank credit lines, bidding on institutional tenders, or consolidating multiple Zimbabwean operating entities.',
    topicQuery: 'Tender & CFO Advisory',
    whoItIsFor:
      'Established SMEs preparing $50k–$2M bank facilities, PRAZ tenders, investor reporting, or multi-branch expansions.',
    cadence: 'Monthly executive review call + on-demand lender and tender pack turnaround.',
    deliverables: [
      'Rolling 13-week USD cash-flow models factoring VAT, QPD, and supplier payment cycles',
      'Bank-ready credit facility and asset finance packs with sensitivity scenarios',
      'PRAZ tender financial compliance packs paired with current management accounts',
      'Multi-entity group consolidations and intercompany account eliminations',
      'Unit-economics, pricing margin audits, and working-capital debtor collection reviews',
      'Partner attendance at bank relationship meetings and quarterly board reviews',
    ],
  },
];

const HANDOVER_STEPS = [
  {
    step: 'Step 01 · Days 1–3',
    title: 'Ethical Clearance & Portal Audit',
    detail:
      'We issue formal ICAZ/PAAB clearance to your outgoing firm, collect your latest trial balance, and run an immediate health check on your TaRMS and NSSA portals.',
  },
  {
    step: 'Step 02 · Days 4–10',
    title: 'Opening Balances & Payroll Continuity',
    detail:
      'We verify opening trial balances against prior tax submissions and migrate year-to-date employee FDS payroll totals so no staff tax adjustments are lost.',
  },
  {
    step: 'Step 03 · Day 11 Onward',
    title: 'First Live Close on Calendar',
    detail:
      'Your bank feeds connect to our Harare accounting desk, and your first monthly close, statutory filings, and management pack run smoothly on our standard schedule.',
  },
];

export const ServicesPage: React.FC = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F5F3EE] border-b border-[#E3DFD5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="font-display font-bold text-[#122620] text-4xl sm:text-5xl tracking-[-0.03em] leading-[1.08]">
                Accounting, tax, and payroll built around fixed monthly dates.
              </h1>
              <p className="text-base sm:text-lg text-[#55615C] leading-relaxed max-w-2xl">
                Every service operates inside a documented monthly close cycle—led by senior
                Harare accountants who understand ZIMRA, NSSA, and dual-currency trade.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-[#FFFFFF] p-2 border border-[#E3DFD5] shadow-[4px_4px_0px_rgba(18,38,32,0.08)]">
                <EditorialImage
                  src="/images/office-desk.webp"
                  alt="Senior chartered accountant desk with bound reports in Harare office"
                  aspectClassName="aspect-[3/2]"
                  fallbackLabel="Bramwell Advisory Practice Desk"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Quick Anchor Navigation */}
          <nav
            aria-label="Service sections"
            className="mt-10 pt-6 border-t border-[#E3DFD5] flex flex-nowrap overflow-x-auto no-scrollbar gap-2.5"
          >
            {SERVICE_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="shrink-0 whitespace-nowrap rounded-lg border border-[#E3DFD5] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#122620] hover:border-[#122620] transition-colors"
              >
                {sec.number}. {sec.title.split(' ')[0]} {sec.title.split(' ')[1]}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* First Two Service Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#E3DFD5]">
        {SERVICE_SECTIONS.slice(0, 2).map((service) => (
          <section
            key={service.id}
            id={service.id}
            className="scroll-mt-24 py-14 sm:py-20"
          >
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                <div className="lg:col-span-5 space-y-4">
                  <span className="font-display text-sm font-semibold text-[#A87B36] tabular-nums">
                    {service.number}.
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#122620] tracking-[-0.02em]">
                    {service.title}
                  </h2>
                  <p className="text-base text-[#55615C] leading-relaxed">
                    {service.summary}
                  </p>
                  <div className="pt-4 border-t border-[#E3DFD5] space-y-3 text-sm">
                    <div>
                      <span className="font-semibold text-[#122620]">Best suited for: </span>
                      <span className="text-[#55615C]">{service.whoItIsFor}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#122620]">Operating cadence: </span>
                      <span className="text-[#55615C]">{service.cadence}</span>
                    </div>
                  </div>
                  <div className="pt-4">
                    <Link
                      to={`/book?topic=${encodeURIComponent(service.topicQuery)}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#122620] text-[#F5F3EE] px-5 py-2.5 text-sm font-medium hover:bg-[#1B362E] transition-colors whitespace-nowrap"
                    >
                      <span>Discuss {service.title.split('&')[0].trim()}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-[#FFFFFF] border border-[#E3DFD5] p-6 sm:p-8">
                    <h3 className="font-display font-semibold text-sm text-[#122620] pb-4 border-b border-[#E3DFD5]">
                      Included deliverables
                    </h3>
                    <ul className="mt-5 grid grid-cols-1 gap-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-[15px] text-[#1C2522] leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-[#A87B36] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        ))}
      </div>

      {/* Full-Bleed Dark Onboarding Workflow Band */}
      <section className="relative bg-[#122620] text-[#F5F3EE] py-16 sm:py-24 border-y border-[#A87B36]/30 overflow-hidden">
        <div
          className="absolute inset-0 ledger-grid-dark pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#F5F3EE]/15">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F3EE] tracking-[-0.025em]">
                  Switching accountants without disruption.
                </h2>
                <p className="text-base text-[#F5F3EE]/80 leading-relaxed">
                  Our 3-step handover protocol lets you move off an unresponsive bookkeeper
                  mid-year without missing a PAYE, NSSA, or VAT filing cutoff.
                </p>
              </div>
              <Link
                to="/book?topic=Switching%20Accountants"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F3EE] text-[#122620] px-6 py-3 text-sm font-medium hover:bg-[#E9E4D9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Plan Your Handover</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {HANDOVER_STEPS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 70}>
                <div className="h-full border border-[#F5F3EE]/15 bg-[#122620]/70 p-6 sm:p-7">
                  <span className="font-display font-semibold text-sm text-[#C69C57] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display font-bold text-xl text-[#F5F3EE] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#F5F3EE]/75 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Remaining Two Service Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#E3DFD5]">
        {SERVICE_SECTIONS.slice(2, 4).map((service) => (
          <section
            key={service.id}
            id={service.id}
            className="scroll-mt-24 py-14 sm:py-20"
          >
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                <div className="lg:col-span-5 space-y-4">
                  <span className="font-display text-sm font-semibold text-[#A87B36] tabular-nums">
                    {service.number}.
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#122620] tracking-[-0.02em]">
                    {service.title}
                  </h2>
                  <p className="text-base text-[#55615C] leading-relaxed">
                    {service.summary}
                  </p>
                  <div className="pt-4 border-t border-[#E3DFD5] space-y-3 text-sm">
                    <div>
                      <span className="font-semibold text-[#122620]">Best suited for: </span>
                      <span className="text-[#55615C]">{service.whoItIsFor}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#122620]">Operating cadence: </span>
                      <span className="text-[#55615C]">{service.cadence}</span>
                    </div>
                  </div>
                  <div className="pt-4">
                    <Link
                      to={`/book?topic=${encodeURIComponent(service.topicQuery)}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#122620] text-[#F5F3EE] px-5 py-2.5 text-sm font-medium hover:bg-[#1B362E] transition-colors whitespace-nowrap"
                    >
                      <span>Book a Scope Call</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-[#FFFFFF] border border-[#E3DFD5] p-6 sm:p-8">
                    <h3 className="font-display font-semibold text-sm text-[#122620] pb-4 border-b border-[#E3DFD5]">
                      Included deliverables
                    </h3>
                    <ul className="mt-5 grid grid-cols-1 gap-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-[15px] text-[#1C2522] leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-[#A87B36] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        ))}
      </div>

      {/* Bottom Retainer Bridge */}
      <section className="py-14 bg-[#FFFFFF] border-t border-[#E3DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display font-bold text-2xl text-[#122620] tracking-tight">
              Want to price your monthly retainer right now?
            </h2>
            <p className="text-sm sm:text-base text-[#55615C]">
              Configure your staff count, transaction volume, and statutory add-ons for an
              instant USD estimate.
            </p>
          </div>
          <Link
            to="/retainers#estimator"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#122620] text-[#F5F3EE] px-6 py-3.5 text-sm font-medium hover:bg-[#1B362E] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open Retainer Estimator</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};
