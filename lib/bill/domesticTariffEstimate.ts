/**
 * Illustrative domestic electricity cost estimate for Pakistan (DISCO / NEPRA-style slabs).
 * NEPRA revises tariffs frequently — this is NOT your official bill. Use only as a rough guide.
 */

export type DomesticTariffMode = "protected" | "unprotected";

export type BillEstimateBreakdown = {
  units: number;
  mode: DomesticTariffMode;
  energyCharge: number;
  fcSurcharge: number;
  /** FPA-style pass-through modeled as % of energy charge */
  fpaAmount: number;
  fpaPercent: number;
  fixedCharges: number;
  subtotalBeforeGst: number;
  gstAmount: number;
  gstPercent: number;
  estimatedTotal: number;
};

/** PKR per kWh for progressive slabs (units consumed in the month). */
const SLABS: Record<DomesticTariffMode, { ceiling: number; rate: number }[]> = {
  protected: [
    { ceiling: 100, rate: 8.0 },
    { ceiling: 200, rate: 12.5 },
    { ceiling: 300, rate: 16.0 },
    { ceiling: 700, rate: 20.0 },
    { ceiling: Infinity, rate: 24.0 },
  ],
  unprotected: [
    { ceiling: 100, rate: 16.0 },
    { ceiling: 200, rate: 22.0 },
    { ceiling: 300, rate: 27.5 },
    { ceiling: 700, rate: 32.0 },
    { ceiling: Infinity, rate: 36.0 },
  ],
};

const DEFAULTS = {
  meterRent: 75,
  tvFee: 35,
  /** Financing / similar per-kWh surcharges (illustrative combined). */
  fcPerUnit: 3.5,
  gstPercent: 18,
} as const;

/**
 * Progressive slab energy charge: first N units at first rate, next band at next rate, etc.
 */
export function computeEnergyCharge(units: number, mode: DomesticTariffMode): number {
  const slabs = SLABS[mode];
  let remaining = Math.max(0, units);
  let total = 0;
  let lower = 0;
  for (const slab of slabs) {
    const upper = slab.ceiling === Infinity ? lower + remaining : slab.ceiling;
    const width = upper - lower;
    if (width <= 0) break;
    const take = Math.min(remaining, width);
    total += take * slab.rate;
    remaining -= take;
    lower = upper;
    if (remaining <= 0) break;
  }
  return Math.round(total * 100) / 100;
}

export function estimateDomesticBill(
  units: number,
  mode: DomesticTariffMode,
  options?: {
    fpaPercent?: number;
    meterRent?: number;
    tvFee?: number;
    fcPerUnit?: number;
    gstPercent?: number;
  }
): BillEstimateBreakdown {
  const u = Math.min(Math.max(0, units), 50000);
  const fpaPercent = options?.fpaPercent ?? 8;
  const meterRent = options?.meterRent ?? DEFAULTS.meterRent;
  const tvFee = options?.tvFee ?? DEFAULTS.tvFee;
  const fcPerUnit = options?.fcPerUnit ?? DEFAULTS.fcPerUnit;
  const gstPercent = options?.gstPercent ?? DEFAULTS.gstPercent;

  const energyCharge = computeEnergyCharge(u, mode);
  const fcSurcharge = Math.round(u * fcPerUnit * 100) / 100;
  const fpaAmount = Math.round(energyCharge * (fpaPercent / 100) * 100) / 100;
  const fixedCharges = meterRent + tvFee;
  const subtotalBeforeGst = energyCharge + fcSurcharge + fpaAmount + fixedCharges;
  const gstAmount = Math.round(subtotalBeforeGst * (gstPercent / 100) * 100) / 100;
  const estimatedTotal = Math.round((subtotalBeforeGst + gstAmount) * 100) / 100;

  return {
    units: u,
    mode,
    energyCharge,
    fcSurcharge,
    fpaAmount,
    fpaPercent,
    fixedCharges,
    subtotalBeforeGst,
    gstAmount,
    gstPercent,
    estimatedTotal,
  };
}
