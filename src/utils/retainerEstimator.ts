export type StaffBandId = '1-5' | '6-20' | '21-40' | '41-75';
export type VolumeBandId = 'up-to-120' | '121-350' | '351-700';
export type AddonId = 'vat' | 'dual-currency' | 'itf263' | 'cfo-call';
export type TierName = 'Essential' | 'Growth' | 'Multi-Currency / Group';

export interface StaffOption {
  id: StaffBandId;
  label: string;
  shortLabel: string;
  adjustment: number;
}

export interface VolumeOption {
  id: VolumeBandId;
  label: string;
  sublabel: string;
  basePrice: number;
}

export interface AddonOption {
  id: AddonId;
  label: string;
  shortLabel: string;
  monthlyPrice: number;
}

export const STAFF_OPTIONS: StaffOption[] = [
  { id: '1-5', label: '1–5 staff', shortLabel: '1–5', adjustment: 0 },
  { id: '6-20', label: '6–20 staff', shortLabel: '6–20', adjustment: 80 },
  { id: '21-40', label: '21–40 staff', shortLabel: '21–40', adjustment: 160 },
  { id: '41-75', label: '41–75 staff', shortLabel: '41–75', adjustment: 280 },
];

export const VOLUME_OPTIONS: VolumeOption[] = [
  { id: 'up-to-120', label: 'Up to 120', sublabel: 'lines / month', basePrice: 280 },
  { id: '121-350', label: '121–350', sublabel: 'lines / month', basePrice: 350 },
  { id: '351-700', label: '351–700', sublabel: 'lines / month', basePrice: 480 },
];

export const ADDON_OPTIONS: AddonOption[] = [
  {
    id: 'vat',
    label: 'Monthly ZIMRA VAT Filing',
    shortLabel: 'ZIMRA VAT Filing',
    monthlyPrice: 75,
  },
  {
    id: 'dual-currency',
    label: 'Dual-Currency USD/ZiG Reconciliation',
    shortLabel: 'USD/ZiG Reconciliation',
    monthlyPrice: 100,
  },
  {
    id: 'itf263',
    label: 'ITF263 Clearance & Backlog Monitoring',
    shortLabel: 'ITF263 Monitoring',
    monthlyPrice: 45,
  },
  {
    id: 'cfo-call',
    label: 'Monthly CFO Cash-Flow Call',
    shortLabel: 'CFO Cash-Flow Call',
    monthlyPrice: 120,
  },
];

export interface EstimatorConfig {
  staff: StaffBandId;
  volume: VolumeBandId;
  addons: AddonId[];
}

export interface BreakdownLine {
  label: string;
  amount: number;
}

export interface RetainerEstimate {
  total: number;
  basePrice: number;
  staffAdjustment: number;
  addonsTotal: number;
  recommendedTier: TierName;
  breakdown: BreakdownLine[];
}

export interface HydratedBookingScope {
  tier?: string;
  staff?: StaffBandId;
  staffLabel?: string;
  volume?: VolumeBandId;
  volumeLabel?: string;
  addons: AddonId[];
  addonLabels: string[];
  estimate?: number;
  topic?: string;
}

export const DEFAULT_ESTIMATOR_CONFIG: EstimatorConfig = {
  staff: '6-20',
  volume: '121-350',
  addons: ['vat', 'itf263'],
};

export function calculateRetainerEstimate(config: EstimatorConfig): RetainerEstimate {
  const staffOpt =
    STAFF_OPTIONS.find((s) => s.id === config.staff) ?? STAFF_OPTIONS[0];
  const volumeOpt =
    VOLUME_OPTIONS.find((v) => v.id === config.volume) ?? VOLUME_OPTIONS[0];

  const uniqueAddons = Array.from(new Set(config.addons));
  const selectedAddonOpts = ADDON_OPTIONS.filter((a) =>
    uniqueAddons.includes(a.id)
  );

  const basePrice = volumeOpt.basePrice;
  const staffAdjustment = staffOpt.adjustment;
  const addonsTotal = selectedAddonOpts.reduce((sum, a) => sum + a.monthlyPrice, 0);
  const total = basePrice + staffAdjustment + addonsTotal;

  let recommendedTier: TierName = 'Essential';
  if (
    uniqueAddons.includes('dual-currency') ||
    total >= 780 ||
    staffOpt.id === '41-75'
  ) {
    recommendedTier = 'Multi-Currency / Group';
  } else if (
    total >= 430 ||
    staffOpt.id === '6-20' ||
    staffOpt.id === '21-40' ||
    volumeOpt.id === '121-350' ||
    volumeOpt.id === '351-700' ||
    uniqueAddons.includes('vat')
  ) {
    recommendedTier = 'Growth';
  }

  const breakdown: BreakdownLine[] = [
    { label: `Core Bookkeeping (${volumeOpt.label} lines/mo)`, amount: basePrice },
    { label: `Payroll & NSSA Band (${staffOpt.label})`, amount: staffAdjustment },
    ...selectedAddonOpts.map((a) => ({ label: a.label, amount: a.monthlyPrice })),
  ];

  return {
    total,
    basePrice,
    staffAdjustment,
    addonsTotal,
    recommendedTier,
    breakdown,
  };
}

export function serializeScopeToQuery(config: EstimatorConfig): string {
  const estimate = calculateRetainerEstimate(config);
  const params = new URLSearchParams();
  params.set('tier', estimate.recommendedTier);
  params.set('staff', config.staff);
  params.set('volume', config.volume);
  if (config.addons.length > 0) {
    params.set('addons', config.addons.join(','));
  }
  params.set('estimate', String(estimate.total));
  return params.toString();
}

const VALID_STAFF = new Set<string>(STAFF_OPTIONS.map((s) => s.id));
const VALID_VOLUMES = new Set<string>(VOLUME_OPTIONS.map((v) => v.id));
const VALID_ADDONS = new Set<string>(ADDON_OPTIONS.map((a) => a.id));

export function parseScopeFromSearch(search: string): HydratedBookingScope | null {
  const params = new URLSearchParams(search);
  const tier = params.get('tier')?.trim() || undefined;
  const staffRaw = params.get('staff')?.trim();
  const volumeRaw = params.get('volume')?.trim();
  const addonsRaw = params.get('addons')?.trim();
  const estimateRaw = params.get('estimate')?.trim();
  const topic = params.get('topic')?.trim() || undefined;

  const staff =
    staffRaw && VALID_STAFF.has(staffRaw) ? (staffRaw as StaffBandId) : undefined;
  const volume =
    volumeRaw && VALID_VOLUMES.has(volumeRaw)
      ? (volumeRaw as VolumeBandId)
      : undefined;

  const addons: AddonId[] = addonsRaw
    ? (addonsRaw
        .split(',')
        .map((s) => s.trim())
        .filter((s) => VALID_ADDONS.has(s)) as AddonId[])
    : [];

  const parsedEst = estimateRaw ? Number(estimateRaw) : NaN;
  const estimate = Number.isFinite(parsedEst) && parsedEst > 0 ? parsedEst : undefined;

  if (!tier && !staff && !volume && addons.length === 0 && !estimate && !topic) {
    return null;
  }

  const staffLabel = STAFF_OPTIONS.find((s) => s.id === staff)?.label;
  const volumeLabel = VOLUME_OPTIONS.find((v) => v.id === volume)?.label;
  const addonLabels = ADDON_OPTIONS.filter((a) => addons.includes(a.id)).map(
    (a) => a.label
  );

  return {
    tier,
    staff,
    staffLabel,
    volume,
    volumeLabel,
    addons,
    addonLabels,
    estimate,
    topic,
  };
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function buildWhatsAppScopeUrl(
  config: EstimatorConfig,
  whatsappNumber: string = '263790912255'
): string {
  const est = calculateRetainerEstimate(config);
  const staffLabel =
    STAFF_OPTIONS.find((s) => s.id === config.staff)?.label ?? config.staff;
  const volumeLabel =
    VOLUME_OPTIONS.find((v) => v.id === config.volume)?.label ?? config.volume;
  const addonLabels = ADDON_OPTIONS.filter((a) => config.addons.includes(a.id)).map(
    (a) => a.label
  );

  const lines = [
    'Hello Bramwell Advisory, I configured a monthly retainer estimate on your website:',
    `• Estimated Monthly Retainer: ${formatUsd(est.total)} / month USD`,
    `• Recommended Tier: ${est.recommendedTier}`,
    `• Staff Headcount: ${staffLabel}`,
    `• Monthly Transaction Volume: ${volumeLabel} lines/month`,
    `• Statutory & Advisory Add-ons: ${
      addonLabels.length > 0 ? addonLabels.join(', ') : 'None selected'
    }`,
    'Could we schedule a brief discovery call to confirm scope?',
  ];

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}
