import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { EditorialImage } from '../components/EditorialImage';
import {
  OFFICE_ADDRESS,
  OFFICE_EMAIL,
  OFFICE_HOURS,
  WHATSAPP_NUMBER,
} from '../components/Layout';
import { PARTNERS } from '../data/practiceData';

const OPERATING_PRINCIPLES = [
  {
    number: '01',
    title: 'Fixed Monthly Close Dates',
    body: 'Every client ledger follows an explicit schedule: bank reconciliations by Day 5, PAYE and NSSA by the 10th, management accounts by the 15th, and VAT/QPDs by the 25th.',
  },
  {
    number: '02',
    title: 'Senior Review on Every Set of Books',
    body: 'No statutory return or management pack leaves our office without sign-off from a qualified CA(Z), ACCA, or RPAcc(Z) partner who knows your business.',
  },
  {
    number: '03',
    title: 'Transparent USD Retainers',
    body: 'Scope is agreed upfront in plain English with clear monthly fees—no surprise billing for routine partner phone calls or ZIMRA status checks.',
  },
];

const AFFILIATIONS = [
  {
    code: 'ZIMRA',
    label: 'ZIMRA Registered Tax Agents',
    note: 'Direct TaRMS filing & compliance representation',
  },
  {
    code: 'PAAB',
    label: 'Public Accountants & Auditors Board',
    note: 'Registered Zimbabwe public accounting practice',
  },
  {
    code: 'ICAZ',
    label: 'Institute of Chartered Accountants of Zimbabwe',
    note: 'Chartered partner governance & ethics',
  },
  {
    code: 'Xero',
    label: 'Xero Certified Advisors',
    note: 'Multi-currency cloud accounting implementation',
  },
];

export const AboutPage: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Bramwell Advisory, I would like to arrange an introductory meeting at your Harare CBD office.'
  )}`;

  return (
    <div>
      {/* Firm Overview Hero */}
      <section className="bg-[#F5F3EE] border-b border-[#E3DFD5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <h1 className="font-display font-bold text-[#122620] text-4xl sm:text-5xl tracking-[-0.03em] leading-[1.08]">
              A Harare accounting practice built for owners who expect disciplined books.
            </h1>
            <p className="text-base sm:text-lg text-[#55615C] leading-relaxed">
              Bramwell Advisory was founded to give Zimbabwean SMEs the financial rigour
              usually reserved for listed groups—combining partner-level ZIMRA oversight,
              accurate dual-currency systems, and dependable monthly reporting under one
              predictable USD retainer.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {OPERATING_PRINCIPLES.map((item, idx) => (
              <Reveal key={item.number} delayMs={idx * 60}>
                <div className="h-full bg-[#FFFFFF] border border-[#E3DFD5] p-6 sm:p-7">
                  <span className="font-display font-semibold text-sm text-[#A87B36] tabular-nums">
                    {item.number}.
                  </span>
                  <h2 className="mt-4 font-display font-bold text-xl text-[#122620] tracking-tight">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#55615C] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Senior Partners */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E3DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E3DFD5]">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#122620] tracking-[-0.025em]">
                Leadership &amp; senior partners.
              </h2>
              <p className="text-base text-[#55615C] leading-relaxed">
                Every retainer client is directly overseen by one of our three senior leads
                in Harare.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {PARTNERS.map((partner, idx) => (
              <Reveal key={partner.name} delayMs={idx * 70}>
                <article className="h-full bg-[#F5F3EE]/50 border border-[#E3DFD5] flex flex-col">
                  <div className="p-2 bg-[#FFFFFF] border-b border-[#E3DFD5]">
                    <EditorialImage
                      src={partner.image}
                      alt={`${partner.name}, ${partner.role} at Bramwell Advisory`}
                      aspectClassName="aspect-[3/4]"
                      fallbackLabel={`${partner.name} · ${partner.credentials}`}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="pb-4 border-b border-[#E3DFD5]">
                      <h3 className="font-display font-bold text-xl text-[#122620] tracking-tight leading-snug">
                        {partner.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#55615C]">
                        {partner.credentials}
                      </p>
                      <p className="mt-2 text-sm font-medium text-[#A87B36] md:min-h-[2.5rem] leading-snug">
                        {partner.role}
                      </p>
                    </div>
                    <p className="mt-4 text-sm text-[#55615C] leading-relaxed flex-1">
                      {partner.bio}
                    </p>
                    <div className="mt-6 pt-4 border-t border-[#E3DFD5] flex flex-wrap gap-1.5">
                      {partner.focus.map((area) => (
                        <span
                          key={area}
                          className="rounded-md bg-[#FFFFFF] border border-[#E3DFD5] px-2.5 py-1 text-xs text-[#122620] whitespace-nowrap"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Affiliations (Pure Typographic Architectural Layout) */}
      <section className="relative bg-[#122620] text-[#F5F3EE] py-16 sm:py-20 border-b border-[#A87B36]/30 overflow-hidden">
        <div
          className="absolute inset-0 ledger-grid-dark pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-8 border-b border-[#F5F3EE]/15">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F5F3EE] tracking-tight">
              Regulatory standing &amp; affiliations.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AFFILIATIONS.map((aff) => (
              <div
                key={aff.code}
                className="border-t border-[#A87B36]/70 pt-5 space-y-2"
              >
                <p className="font-display font-bold text-xl text-[#F5F3EE] tracking-tight">
                  {aff.code}
                </p>
                <p className="text-sm font-medium text-[#F5F3EE]/90">{aff.label}</p>
                <p className="text-xs text-[#F5F3EE]/65 leading-relaxed">{aff.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Harare CBD Office Details & Consultation CTA */}
      <section className="py-16 sm:py-24 bg-[#F5F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFFFFF] border border-[#E3DFD5] shadow-[4px_4px_0px_rgba(18,38,32,0.08)] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#122620] tracking-tight">
                Visit our Harare CBD practice or meet online.
              </h2>
              <p className="text-sm sm:text-base text-[#55615C] leading-relaxed">
                We welcome in-person discovery meetings for directors who prefer to review
                prior financial statements and TaRMS profiles face to face.
              </p>
              <dl className="pt-4 border-t border-[#E3DFD5] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="font-semibold text-[#122620]">Office Address</dt>
                  <dd className="text-[#55615C] mt-1">{OFFICE_ADDRESS}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#122620]">Hours &amp; Desk</dt>
                  <dd className="text-[#55615C] mt-1">
                    {OFFICE_HOURS}
                    <br />
                    {OFFICE_EMAIL}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-3">
              <Link
                to="/book"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#122620] text-[#F5F3EE] px-6 py-3.5 text-sm font-medium hover:bg-[#1B362E] transition-colors whitespace-nowrap"
              >
                <span>Schedule a Partner Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#122620]/25 bg-[#F5F3EE] text-[#122620] px-6 py-3.5 text-sm font-medium hover:border-[#122620] transition-colors whitespace-nowrap"
              >
                <span>Message on WhatsApp Desk</span>
                <ArrowUpRight className="w-4 h-4 text-[#A87B36]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
