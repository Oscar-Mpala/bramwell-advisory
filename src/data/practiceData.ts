export interface PracticePillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  anchor: string;
}

export interface MonthlyCloseStep {
  dayRange: string;
  title: string;
  detail: string;
}

export interface RetainerTier {
  id: 'essential' | 'growth' | 'multi-currency';
  name: string;
  priceMonthly: number;
  highlight?: boolean;
  badgeText?: string;
  subtitle: string;
  limits: string;
  features: string[];
  defaultStaff: '1-5' | '6-20' | '21-40';
  defaultVolume: 'up-to-120' | '121-350' | '351-700';
  defaultAddons: ('vat' | 'dual-currency' | 'itf263' | 'cfo-call')[];
}

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  sector: string;
  tenure: string;
}

export interface ComparisonRow {
  feature: string;
  essential: string;
  growth: string;
  multiCurrency: string;
}

export interface ComparisonGroup {
  category: string;
  rows: ComparisonRow[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PartnerProfile {
  name: string;
  credentials: string;
  role: string;
  image: string;
  bio: string;
  focus: string[];
}

export const INDUSTRIES_SERVED = [
  'Logistics & Clearing',
  'Private Clinics',
  'Wholesale & Distribution',
  'Civil Contractors',
  'Agencies & Tech',
];

export const SOFTWARE_SUPPORTED = [
  'Xero',
  'QuickBooks Online',
  'Sage Business Cloud',
  'Pastel',
];

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    id: 'bookkeeping',
    number: '01',
    title: 'Monthly Bookkeeping & Management Accounts',
    summary:
      'Disciplined monthly bank reconciliations, supplier ledgers, USD/ZiG multi-currency tracking, and director-ready management accounts delivered by the 15th.',
    deliverables: [
      'Monthly Nostro, ZiG & cash reconciliations',
      'Income statement, balance sheet & aged ledgers',
      'Xero, QuickBooks, Sage & Pastel ledger control',
    ],
    anchor: '/services#bookkeeping',
  },
  {
    id: 'tax-compliance',
    number: '02',
    title: 'ZIMRA Tax & ITF263 Compliance',
    summary:
      'On-time VAT 7 returns, quarterly QPD corporate tax forecasts, annual ITF12C submissions, and continuous TaRMS monitoring to keep your ITF263 active.',
    deliverables: [
      'Monthly USD & ZiG VAT 7 preparation and filing',
      'QPD estimates (25 Mar, Jun, Sep, Dec)',
      'ITF263 clearance renewals & backlog resolution',
    ],
    anchor: '/services#tax-compliance',
  },
  {
    id: 'payroll',
    number: '03',
    title: 'Payroll, PAYE & NSSA Administration',
    summary:
      'Accurate monthly payroll runs in USD or split currencies, encrypted employee payslips, and timely P2, NSSA P4A, and ZIMDEF statutory submissions.',
    deliverables: [
      'FDS PAYE & 3% AIDS Levy filed by the 10th',
      'NSSA P4A schedules & ZIMDEF 1% levy by the 15th',
      'Bank upload files, leave tracking & tax certificates',
    ],
    anchor: '/services#payroll',
  },
  {
    id: 'advisory',
    number: '04',
    title: 'Fractional CFO & Tender Financials',
    summary:
      'Senior commercial finance support for Harare SMEs preparing bank credit facilities, PRAZ tender packs, 13-week cash-flow models, and board decks.',
    deliverables: [
      'Monthly margin & cash-flow review calls',
      'Bank credit & asset finance financial packs',
      'Group consolidation across operating entities',
    ],
    anchor: '/services#advisory',
  },
];

export const MONTHLY_CLOSE_RHYTHM: MonthlyCloseStep[] = [
  {
    dayRange: 'Day 1–5',
    title: 'Bank & USD/ZiG Feeds Reconciled',
    detail:
      'All Nostro, ZiG RTGS, POS, petty cash, and supplier invoice feeds are coded, matched, and verified against source statements.',
  },
  {
    dayRange: 'By the 10th',
    title: 'PAYE & NSSA Filed',
    detail:
      'ZIMRA P2 employee tax schedules and NSSA P4A returns are reviewed by a senior partner and submitted ahead of cutoff.',
  },
  {
    dayRange: 'By the 15th',
    title: 'Management Pack Delivered',
    detail:
      'ZIMDEF levies clear and directors receive clean USD management accounts covering P&L, balance sheet, cash position, and debtor ageing.',
  },
  {
    dayRange: 'By the 25th',
    title: 'VAT & QPD Filings Cleared',
    detail:
      'Fiscalised sales agree to VAT 7 returns and quarterly QPD corporate tax forecasts are filed in time to protect your ITF263 status.',
  },
];

export const RETAINER_TIERS: RetainerTier[] = [
  {
    id: 'essential',
    name: 'Essential',
    priceMonthly: 280,
    subtitle: 'For lean owner-managed companies needing clean books and dependable monthly filings.',
    limits: 'Up to 5 staff · Up to 120 monthly transactions · Single-currency USD',
    features: [
      'Monthly USD bank & cash bookkeeping',
      'Monthly Income Statement & Balance Sheet',
      'Payroll run for up to 5 staff + payslips',
      'Monthly ZIMRA PAYE (P2) & NSSA P4A filing',
      'ZIMDEF & standard levy schedule preparation',
      'Dedicated Harare account lead via email & WhatsApp',
    ],
    defaultStaff: '1-5',
    defaultVolume: 'up-to-120',
    defaultAddons: [],
  },
  {
    id: 'growth',
    name: 'Growth',
    priceMonthly: 550,
    highlight: true,
    badgeText: 'Most Selected',
    subtitle: 'For trading SMEs with VAT registration, growing teams, and active corporate accounts.',
    limits: 'Up to 20 staff · Up to 350 monthly transactions · Full VAT & ITF263',
    features: [
      'Everything in Essential, scaled to 20 staff & 350 lines',
      'Monthly ZIMRA VAT 7 preparation & fiscal reconciliation',
      'ITF263 tax clearance tracking & renewal management',
      'Quarterly QPD corporate tax computation & filing',
      'Xero or QuickBooks Online setup & monthly review',
      'Quarterly partner financial review call',
    ],
    defaultStaff: '6-20',
    defaultVolume: '121-350',
    defaultAddons: ['vat', 'itf263'],
  },
  {
    id: 'multi-currency',
    name: 'Multi-Currency / Group',
    priceMonthly: 980,
    subtitle: 'For established multi-currency or multi-entity operations needing CFO-grade visibility.',
    limits: 'Up to 50 staff · Dual USD/ZiG & ZAR books · Monthly CFO deck',
    features: [
      'Dual-currency USD/ZiG & ZAR ledger reconciliation',
      'Multi-entity consolidation & intercompany elimination',
      'Payroll, PAYE, NSSA & ZIMDEF for up to 50 staff',
      'Monthly CFO cash-flow, margin & debtor review call',
      'Bank credit facility & PRAZ tender financial packs',
      'Priority ZIMRA query handling & audit readiness pack',
    ],
    defaultStaff: '21-40',
    defaultVolume: '351-700',
    defaultAddons: ['vat', 'dual-currency', 'itf263', 'cfo-call'],
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    quote:
      'Before moving to Bramwell, we lost two weeks every quarter chasing an active ITF263 while corporate clients held back 30% on freight invoices. Our VAT and PAYE have now cleared early for 19 consecutive months.',
    author: 'Kudakwashe Ncube',
    role: 'Managing Director',
    company: 'Msasa Corridor Freight & Clearing',
    sector: 'Logistics & Clearing',
    tenure: 'Retainer client · 22 months',
  },
  {
    id: 'rev-2',
    quote:
      'Our practice takes USD medical aid payouts, cash co-payments, and ZiG swipes across four chairs. Tariro’s team rebuilt our Xero accounts so I see true net surplus per practitioner by the 15th of each month.',
    author: 'Dr. Chiedza Masuku',
    role: 'Founder & Principal',
    company: 'Avenues Dental & Implant Studio',
    sector: 'Private Clinic',
    tenure: 'Retainer client · 16 months',
  },
  {
    id: 'rev-3',
    quote:
      'We needed clean management accounts and a 12-month cash-flow pack to secure a $180,000 working-capital facility with our Harare bank. Bramwell had the full credit file ready in four days and joined the bank meeting with us.',
    author: 'Panashe Zvobgo',
    role: 'Commercial Director',
    company: 'Graniteside Hardware Wholesale',
    sector: 'Wholesale & Distribution',
    tenure: 'Retainer client · 28 months',
  },
  {
    id: 'rev-4',
    quote:
      'Switching accountants mid-year felt risky with 32 site technicians on payroll. Blessing handled the handover directly with our previous firm—zero missed NSSA filings and clean FDS continuity from month one.',
    author: 'Rufaro Chigumba',
    role: 'Operations Director',
    company: 'Highveld Solar & Electrical Engineering',
    sector: 'Civil & Energy Contractor',
    tenure: 'Retainer client · 14 months',
  },
  {
    id: 'rev-5',
    quote:
      'What stands out is the fixed monthly fee and zero surprises. When QPD dates arrive in June and September, we already know our exact tax provision weeks ahead instead of scrambling on the 24th.',
    author: 'Tatenda Moyo',
    role: 'Managing Partner',
    company: 'Borrowdale Clearing & Customs Agency',
    sector: 'Customs & Logistics',
    tenure: 'Retainer client · 31 months',
  },
];

export const COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    category: 'Bookkeeping & Reporting',
    rows: [
      {
        feature: 'Monthly bank & cash transactions',
        essential: 'Up to 120 lines',
        growth: 'Up to 350 lines',
        multiCurrency: 'Up to 700+ lines',
      },
      {
        feature: 'Currencies supported',
        essential: 'Single currency (USD)',
        growth: 'USD + secondary log',
        multiCurrency: 'Full USD / ZiG / ZAR',
      },
      {
        feature: 'Monthly management accounts (by 15th)',
        essential: 'P&L & Balance Sheet',
        growth: 'Full pack + aged ledgers',
        multiCurrency: 'Consolidated CFO pack',
      },
      {
        feature: 'Cloud ledger management (Xero / QBO / Sage)',
        essential: 'Maintained monthly',
        growth: 'Setup + monthly close',
        multiCurrency: 'Multi-entity architecture',
      },
    ],
  },
  {
    category: 'ZIMRA & Statutory Compliance',
    rows: [
      {
        feature: 'Monthly ZIMRA VAT 7 returns',
        essential: 'Optional add-on',
        growth: 'Included',
        multiCurrency: 'Included (USD & ZiG)',
      },
      {
        feature: 'ITF263 Tax Clearance renewal management',
        essential: 'Optional add-on',
        growth: 'Included',
        multiCurrency: 'Priority monitoring',
      },
      {
        feature: 'Quarterly QPD tax forecasts (Mar/Jun/Sep/Dec)',
        essential: 'Annual summary',
        growth: 'Included quarterly',
        multiCurrency: 'Included + tax planning',
      },
      {
        feature: 'Annual Income Tax Return (ITF12C)',
        essential: 'Quoted separately',
        growth: 'Included',
        multiCurrency: 'Included (all entities)',
      },
    ],
  },
  {
    category: 'Payroll, PAYE & NSSA',
    rows: [
      {
        feature: 'Monthly payroll headcount',
        essential: 'Up to 5 staff',
        growth: 'Up to 20 staff',
        multiCurrency: 'Up to 50 staff',
      },
      {
        feature: 'ZIMRA P2 (PAYE + AIDS Levy) by the 10th',
        essential: 'Included',
        growth: 'Included',
        multiCurrency: 'Included',
      },
      {
        feature: 'NSSA P4A & ZIMDEF 1% levy schedules',
        essential: 'Included',
        growth: 'Included',
        multiCurrency: 'Included',
      },
      {
        feature: 'Split-currency USD/ZiG payroll tables',
        essential: '—',
        growth: 'Optional add-on',
        multiCurrency: 'Included',
      },
    ],
  },
  {
    category: 'Advisory & Senior Access',
    rows: [
      {
        feature: 'Partner financial review calls',
        essential: 'Bi-annual check-in',
        growth: 'Quarterly 45-min call',
        multiCurrency: 'Monthly CFO call',
      },
      {
        feature: '13-week cash-flow & margin deck',
        essential: '—',
        growth: 'Optional add-on',
        multiCurrency: 'Included',
      },
      {
        feature: 'Bank credit & PRAZ tender financials',
        essential: 'Quoted per pack',
        growth: 'Discounted retainer rate',
        multiCurrency: 'Included',
      },
    ],
  },
];

export const RETAINER_FAQS: FaqItem[] = [
  {
    question: 'Are we locked into a 12-month contract?',
    answer:
      'No. All monthly retainers operate on a simple 30-day rolling notice agreement. We prefer to keep clients through reliable monthly close dates and clean filings rather than restrictive lock-in clauses.',
  },
  {
    question: 'Can we switch from our current accountant mid-year?',
    answer:
      'Yes. We manage the entire transition directly—issuing professional clearance, collecting your trial balance and historical returns, auditing your TaRMS portal, and loading cumulative year-to-date payroll figures so your next filing runs on schedule.',
  },
  {
    question: 'Are Xero, QuickBooks, or Sage subscription fees included in the retainer?',
    answer:
      'Software subscriptions are billed directly to your company (or passed through at partner wholesale rates) so you always retain 100% ownership of your financial database and historical records.',
  },
  {
    question: 'What if we have backlogged ZIMRA returns or an expired ITF263?',
    answer:
      'We separate historical cleanup from ongoing monthly retainers. During discovery, we review your TaRMS and NSSA portals and issue a fixed once-off rescue quote to clear backlogged filings while onboarding you onto a clean monthly cycle.',
  },
  {
    question: 'How do you invoice retainers—USD or ZiG?',
    answer:
      'Retainers are contracted and invoiced transparently in USD on the 1st of each month, payable via USD Nostro transfer or cash deposit. Where clients settle selected statutory services in ZiG, we invoice at the prevailing RBZ official interbank rate on the date of billing.',
  },
];

export const PARTNERS: PartnerProfile[] = [
  {
    name: 'Farai Mupfumi',
    credentials: 'CA(Z), RPAcc(Z)',
    role: 'Managing Partner — Tax & Advisory',
    image: '/images/partner-farai.webp',
    bio: 'Twelve years advising Zimbabwean owner-managed groups across logistics, wholesale distribution, and construction. Farai leads ZIMRA tax dispute resolution, QPD structuring, and corporate restructuring.',
    focus: ['ZIMRA Tax Disputes', 'QPD Structuring', 'ITF263 Backlogs'],
  },
  {
    name: 'Tariro Sibanda',
    credentials: 'ACCA, BAcc (Hons)',
    role: 'Partner — Outsourced Accounting & Multi-Currency Systems',
    image: '/images/partner-tariro.webp',
    bio: 'Former finance manager for a regional distribution group in Southern Africa. Tariro oversees monthly management reporting quality, Xero and QuickBooks dual-currency migrations, and bank credit packs.',
    focus: ['USD/ZiG Systems', 'Management Accounts', 'Bank & Tender Packs'],
  },
  {
    name: 'Blessing Nyamunda',
    credentials: 'RPAcc(Z), Dip. Payroll & Tax',
    role: 'Head of Payroll & Statutory Compliance',
    image: '/images/partner-blessing.webp',
    bio: 'Specialises in high-accuracy SME payroll administration across multi-site teams. Blessing ensures every client P2, NSSA P4A, ZIMDEF, and NEC filing clears ahead of statutory cutoffs.',
    focus: ['Split-Currency Payroll', 'NSSA & ZIMDEF', 'Mid-Year Handovers'],
  },
];
