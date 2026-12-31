export type InsightCategory =
  | 'ZIMRA Deadlines'
  | 'Payroll & NSSA'
  | 'Multi-Currency'
  | 'SME Finance';

export const INSIGHT_CATEGORIES: readonly InsightCategory[] = [
  'ZIMRA Deadlines',
  'Payroll & NSSA',
  'Multi-Currency',
  'SME Finance',
] as const;

export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightStatutoryDate {
  dateLabel: string;
  obligation: string;
  detail: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: InsightCategory;
  publishedAt: string; // ISO date
  publishedDisplay: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  bookingTopic: string;
  keyTakeaways: string[];
  statutoryDates: InsightStatutoryDate[];
  sections: InsightSection[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'itf263-tax-clearance-renewal-checklist-harare-smes',
    title: 'Keeping Your ITF263 Tax Clearance Active Without Last-Minute ZIMRA Holds',
    excerpt:
      'A practical ledger-by-ledger checklist to stop withholding tax deductions on corporate invoices and pass TaRMS renewal checks on the first submission.',
    category: 'ZIMRA Deadlines',
    publishedAt: '2026-11-18',
    publishedDisplay: '18 Nov 2026',
    readTime: '5 min read',
    author: {
      name: 'Farai Mupfumi, CA(Z)',
      role: 'Managing Partner, Tax & Advisory',
    },
    bookingTopic: 'Tax Clearance / Filing Rescue',
    keyTakeaways: [
      'A lapsed ITF263 forces corporate clients to withhold 30% of gross invoice value immediately.',
      'TaRMS automatically blocks clearance renewals whenever a single P2, VAT 7, or QPD return is unfiled or carries an unreconciled interest balance.',
      'Running a 10-day pre-expiry ledger audit across USD and ZiG tax accounts prevents payment bottlenecks during peak tender cycles.',
    ],
    statutoryDates: [
      {
        dateLabel: '10th of each month',
        obligation: 'PAYE (P2) & NSSA P4A',
        detail: 'Must show filed and settled status before clearance renewal clears.',
      },
      {
        dateLabel: '25th of each month',
        obligation: 'ZIMRA VAT 7 Return',
        detail: 'Fiscalised sales totals must agree to declared output VAT.',
      },
      {
        dateLabel: '25 Mar / Jun / Sep / Dec',
        obligation: 'QPD Corporate Tax',
        detail: 'Provisional tax splits (10%, 25%, 30%, 35%) must be current.',
      },
    ],
    sections: [
      {
        heading: 'Why ITF263 delays cost far more than penalties',
        paragraphs: [
          'For wholesale distributors, civil contractors, and logistics firms supplying corporate accounts in Harare, an expired ITF263 Tax Clearance Certificate stalls working capital within days. Under Section 80 of the Income Tax Act, paying entities are legally obliged to withhold 30% of payments above threshold when a valid certificate is not on file.',
          'Recovering that withheld cash through tax offsets takes months. In almost every rescue engagement we take on, the root cause is not unpaid tax—it is an unallocated payment receipt on TaRMS or a nil return that was never filed during a quiet trading month.',
        ],
      },
      {
        heading: 'The four ledger checks we run before renewal',
        paragraphs: [
          'Rather than waiting for the renewal window to fail, our tax desk reconciles four specific schedules ten business days prior to expiry.',
        ],
        bullets: [
          'Compare TaRMS statement balances line by line against bank remittance proofs in both USD and ZiG.',
          'Verify that every monthly P2 and VAT 7 return for the trailing 12 months displays a confirmed assessment number.',
          'Check fiscal device Z-reports against declared VAT output so automated discrepancy flags do not suspend the certificate.',
          'Confirm the prior year Income Tax Return (ITF12C) and all current-year QPD installments are accurately posted.',
        ],
      },
      {
        heading: 'Structuring monthly filings so clearance stays automatic',
        paragraphs: [
          'When bookkeeping closes by the 5th and statutory schedules are prepared by the 8th, ITF263 renewals cease to be an administrative crisis. Clients on fixed monthly retainers keep a continuous compliance pack ready for procurement portals, banks, and PRAZ tender submissions.',
        ],
      },
    ],
  },
  {
    slug: 'dual-currency-usd-zig-reconciliation-discipline',
    title: 'Dual-Currency USD and ZiG Bookkeeping Without Distorted Gross Margins',
    excerpt:
      'How to structure your chart of accounts, inter-bank rate tables, and VAT splits in Xero or QuickBooks so directors see real USD profitability every month.',
    category: 'Multi-Currency',
    publishedAt: '2026-11-04',
    publishedDisplay: '4 Nov 2026',
    readTime: '6 min read',
    author: {
      name: 'Tariro Sibanda, ACCA',
      role: 'Partner, Outsourced Accounting',
    },
    bookingTopic: 'Monthly Retainer',
    keyTakeaways: [
      'Mixing USD cash receipts and ZiG bank swipe inflows into a single unsegmented revenue ledger makes gross margin reports unreliable.',
      'Separate currency clearing accounts and daily RBZ official rate logs protect your VAT input claims during ZIMRA desk audits.',
      'Monthly unrealised exchange gain/loss journals should sit below operating EBITDA so management can judge true trading performance.',
    ],
    statutoryDates: [
      {
        dateLabel: 'Day 1–5 monthly',
        obligation: 'Dual-Currency Bank Close',
        detail: 'Match USD Nostro, ZiG RTGS, EcoCash, and petty cash statements.',
      },
      {
        dateLabel: '25th of each month',
        obligation: 'Currency-Split VAT 7',
        detail: 'VAT must be remitted in the currency of trade per fiscal invoices.',
      },
    ],
    sections: [
      {
        heading: 'Where dual-currency ledgers break down',
        paragraphs: [
          'Most Zimbabwean SMEs trade in USD for fuel, imported spares, and rent while still receiving ZiG via local bank transfers, POS swipes, or institutional contracts. When bookkeepers convert ZiG sales once a quarter using a rough average rate, inventory costs drift away from revenue and VAT liabilities no longer match fiscalised receipts.',
          'The result is a profit-and-loss statement that looks healthy on paper while the USD Nostro account runs dry.',
        ],
      },
      {
        heading: 'Clean chart-of-accounts architecture',
        paragraphs: [
          'We configure multi-currency cloud ledgers with distinct bank feeds for USD Nostro, ZiG local accounts, and USD vault cash, paired with segregated VAT control accounts per currency.',
        ],
        bullets: [
          'Record every ZiG invoice at the prevailing RBZ interbank rate on transaction date rather than month-end estimates.',
          'Isolate realised and unrealised foreign exchange movements below operating profit so gross margins remain comparable month to month.',
          'Reconcile fiscal tax invoice summaries separately for USD and ZiG before drafting the monthly VAT 7 return.',
        ],
      },
      {
        heading: 'What directors receive by the 15th',
        paragraphs: [
          'A disciplined dual-currency close gives business owners a concise USD-denominated management pack showing real cash conversion, currency exposure on receivables, and net margin by product line or project.',
        ],
      },
    ],
  },
  {
    slug: 'zimbabwe-qpd-corporate-tax-schedule-explained',
    title: 'Managing Zimbabwe QPD Installments Without Year-End Cash Shocks',
    excerpt:
      'Understanding the 10%, 25%, 30%, and 35% Quarterly Payment Date cycle and when to revise your annual profit forecast before the 25th.',
    category: 'ZIMRA Deadlines',
    publishedAt: '2026-10-21',
    publishedDisplay: '21 Oct 2026',
    readTime: '4 min read',
    author: {
      name: 'Farai Mupfumi, CA(Z)',
      role: 'Managing Partner, Tax & Advisory',
    },
    bookingTopic: 'Monthly Retainer',
    keyTakeaways: [
      'QPD payments fall due on 25 March (10%), 25 June (25%), 25 September (30%), and 25 December (35%) of estimated annual taxable income.',
      'Underestimating annual taxable profit by more than 10% exposes the company to statutory interest on the shortfall.',
      'Updating your ITF12B forecast each quarter using live management accounts prevents both overpayment and surprise December liabilities.',
    ],
    statutoryDates: [
      {
        dateLabel: '25 March',
        obligation: '1st QPD — 10%',
        detail: 'First provisional corporate income tax installment.',
      },
      {
        dateLabel: '25 June',
        obligation: '2nd QPD — 25%',
        detail: 'Mid-year forecast review and second installment.',
      },
      {
        dateLabel: '25 September',
        obligation: '3rd QPD — 30%',
        detail: 'Third-quarter adjustment ahead of year-end.',
      },
      {
        dateLabel: '25 December',
        obligation: '4th QPD — 35%',
        detail: 'Final provisional installment closing the tax year.',
      },
    ],
    sections: [
      {
        heading: 'How the 10 / 25 / 30 / 35 split affects working capital',
        paragraphs: [
          'Because 65% of a company’s annual corporate income tax falls due in September and December, businesses that only look at their books at financial year-end often face a severe liquidity squeeze in Q4. The Statutory Instrument schedule expects companies to estimate taxable profit proactively rather than waiting for final audited accounts.',
        ],
      },
      {
        heading: 'Re-forecasting before every QPD cutoff',
        paragraphs: [
          'Two weeks before each QPD deadline, we review year-to-date net profit, add back non-deductible expenses (such as passenger motor vehicle caps and unapproved provisions), and deduct legitimate capital allowances on equipment acquired during the quarter.',
          'If trading slowed in Q2 or Q3, revising the ITF12B downward immediately protects cash flow. If revenue accelerated after winning a large contract, topping up early avoids ZIMRA underestimation interest.',
        ],
      },
    ],
  },
  {
    slug: 'payroll-paye-nssa-zimdef-compliance-checklist',
    title: 'Payroll Compliance by the 10th and 15th: PAYE, NSSA, and ZIMDEF in Order',
    excerpt:
      'How to align USD and ZiG payroll runs, AIDS Levy calculations, NSSA insurable earnings ceilings, and ZIMDEF schedules without employee disputes.',
    category: 'Payroll & NSSA',
    publishedAt: '2026-10-08',
    publishedDisplay: '8 Oct 2026',
    readTime: '5 min read',
    author: {
      name: 'Blessing Nyamunda, RPAcc(Z)',
      role: 'Head of Payroll & Statutory Compliance',
    },
    bookingTopic: 'Monthly Retainer',
    keyTakeaways: [
      'Both ZIMRA P2 (PAYE plus 3% AIDS Levy) and NSSA P4A schedules must be submitted and remitted on or before the 10th of the following month.',
      'ZIMDEF (1% of gross wage bill) and applicable NEC dues follow on the 15th.',
      'Split-currency remuneration requires separate USD and ZiG tax table checks so staff are neither over-taxed nor left with year-end FDS adjustments.',
    ],
    statutoryDates: [
      {
        dateLabel: '10th of each month',
        obligation: 'ZIMRA P2 & AIDS Levy',
        detail: 'PAYE return and remittance covering all taxable allowances.',
      },
      {
        dateLabel: '10th of each month',
        obligation: 'NSSA P4A Return',
        detail: 'POBS and WCIF contributions reconciled to current ceilings.',
      },
      {
        dateLabel: '15th of each month',
        obligation: 'ZIMDEF 1% Levy',
        detail: 'Manpower development levy based on gross monthly payroll.',
      },
    ],
    sections: [
      {
        heading: 'Common payroll mistakes that trigger ZIMRA audits',
        paragraphs: [
          'Taxable benefits are the most frequent source of payroll assessments in Harare SMEs. Fuel coupons, school fees paid directly by the company, housing allowances, and soft staff loans are frequently processed outside the formal payroll register, leaving employers exposed to back-dated PAYE, 100% penalties, and interest.',
        ],
      },
      {
        heading: 'Running a predictable monthly payroll cycle',
        paragraphs: [
          'Our payroll desk locks attendance, commissions, and overtime inputs by the 24th, issues encrypted payslips and bank upload schedules by the 26th, and files P2, NSSA P4A, and ZIMDEF returns well ahead of statutory cutoffs.',
        ],
        bullets: [
          'Apply Final Deduction System (FDS) cumulative tax tables accurately across every pay period.',
          'Track NSSA insurable earnings ceilings whenever statutory gazettes revise USD or ZiG thresholds.',
          'Maintain clean employee onboarding and termination files so P4A headcount matches ZIMRA P2 schedules exactly.',
        ],
      },
    ],
  },
  {
    slug: 'bank-and-tender-ready-management-accounts-zimbabwe',
    title: 'What Harare Banks and Tender Boards Actually Check in Your Financials',
    excerpt:
      'Why tidy monthly management accounts, clean debtor ageing, and reconciled statutory schedules decide credit facilities and PRAZ tender outcomes.',
    category: 'SME Finance',
    publishedAt: '2026-09-24',
    publishedDisplay: '24 Sep 2026',
    readTime: '5 min read',
    author: {
      name: 'Tariro Sibanda, ACCA',
      role: 'Partner, Outsourced Accounting',
    },
    bookingTopic: 'Tender & CFO Advisory',
    keyTakeaways: [
      'Commercial credit committees scrutinise debtor ageing, inventory turnover, and debt-service coverage far more than top-line revenue alone.',
      'Unreconciled director loan accounts and missing NSSA or ITF263 certificates stall bank facility approvals even for profitable companies.',
      'Maintaining monthly management packs lets you produce a credible 12-month cash-flow forecast within 48 hours of an RFP or bank request.',
    ],
    statutoryDates: [
      {
        dateLabel: '15th of each month',
        obligation: 'Monthly Management Pack',
        detail: 'Income statement, balance sheet, cash flow, and aged ledgers.',
      },
      {
        dateLabel: 'Annual Renewal',
        obligation: 'PRAZ & Financial Pack',
        detail: 'Current financial statements paired with valid ITF263 and NSSA clearance.',
      },
    ],
    sections: [
      {
        heading: 'Closing the gap between trading reality and credit files',
        paragraphs: [
          'Many growing logistics, solar, and medical practices in Zimbabwe generate healthy monthly cash flow yet struggle to secure asset finance or working-capital overdrafts. When bank relationship managers request trailing 12-month management accounts and receive a shoebox spreadsheet three weeks later, credit pricing increases or applications stall.',
        ],
      },
      {
        heading: 'The four schedules credit committees ask for first',
        paragraphs: [
          'Every Growth and Multi-Currency retainer client receives a structured monthly reporting pack built around the exact metrics banks and corporate procurement teams review.',
        ],
        bullets: [
          'Trailing 12-month Income Statement comparing gross margin percentage across months.',
          'Clean Balance Sheet with reconciled bank accounts, fixed asset register, and transparent shareholder loan balances.',
          '30 / 60 / 90+ day Aged Receivables and Payables summaries identifying concentration risk.',
          'Rolling 13-week USD cash-flow projection showing capacity to service facility repayments alongside QPD and VAT dates.',
        ],
      },
    ],
  },
  {
    slug: 'switching-accountants-mid-year-without-disruption',
    title: 'Switching Accountants Mid-Year Without Missing a Single ZIMRA Filing',
    excerpt:
      'A step-by-step handover protocol covering professional clearance, TaRMS access transfer, opening trial balances, and opening payroll continuity.',
    category: 'SME Finance',
    publishedAt: '2026-09-09',
    publishedDisplay: '9 Sep 2026',
    readTime: '4 min read',
    author: {
      name: 'Blessing Nyamunda, RPAcc(Z)',
      role: 'Head of Payroll & Statutory Compliance',
    },
    bookingTopic: 'Switching Accountants',
    keyTakeaways: [
      'You do not have to wait for December financial year-end to leave an unresponsive bookkeeper or accounting firm.',
      'A structured 14-day handover transfers Xero/QuickBooks/Pastel ledgers, TaRMS credentials, and cumulative FDS payroll records cleanly.',
      'We verify opening trial balances against prior submitted tax returns before taking over the next monthly filing cycle.',
    ],
    statutoryDates: [
      {
        dateLabel: 'Days 1–5 of Handover',
        obligation: 'Clearance & Data Extraction',
        detail: 'Ethical clearance letter, trial balance export, and TaRMS status audit.',
      },
      {
        dateLabel: 'Days 6–14 of Handover',
        obligation: 'Ledger Verification & Cutoff',
        detail: 'Verify payroll YTD totals and lock opening balances for next filing.',
      },
    ],
    sections: [
      {
        heading: 'Why waiting until year-end compounds cleanup fees',
        paragraphs: [
          'Directors often stay with an unreliable accounting provider for months out of concern that changing mid-year will disrupt payroll or delay VAT returns. In practice, every extra quarter of unreconciled bank statements and unfiled nil returns adds compounding clean-up hours and statutory penalty risk.',
        ],
      },
      {
        heading: 'How Bramwell manages the handover for you',
        paragraphs: [
          'Once you sign our fixed-fee engagement letter, our partners coordinate directly with your outgoing accountant under ICAZ/PAAB professional clearance etiquette so you are never stuck mediating technical requests.',
        ],
        bullets: [
          'Issue formal professional clearance notice and collect the current trial balance, fixed asset schedule, and general ledger export.',
          'Audit TaRMS and NSSA portals immediately to flag any historic returns or unallocated payments.',
          'Import cumulative year-to-date employee earnings so PAYE FDS calculations remain accurate from your first month with us.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((article) => article.slug === slug);
}
