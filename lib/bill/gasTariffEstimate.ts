/**
 * Illustrative SNGPL domestic gas bill estimate (slab-based tariff).
 * OGRA revises tariffs — this is NOT your official bill. Use only as a rough guide.
 */

export type GasBillBreakdown = {
  hcf: number;
  energyCharge: number;
  meterRent: number;
  gstAmount: number;
  gstPercent: number;
  estimatedTotal: number;
  slabBreakdown: { slab: string; units: number; rate: number; amount: number }[];
};

/** Indicative domestic slab rates (Rs per HCF). */
const SLABS = [
  { ceiling: 0.5, rate: 121, label: "Up to 0.5 HCF" },
  { ceiling: 1, rate: 121, label: "0.5 – 1 HCF" },
  { ceiling: 2, rate: 300, label: "1 – 2 HCF" },
  { ceiling: 3, rate: 553, label: "2 – 3 HCF" },
  { ceiling: 5, rate: 738, label: "3 – 5 HCF" },
  { ceiling: Infinity, rate: 1107, label: "Above 5 HCF" },
];

const DEFAULTS = {
  meterRent: 40,
  gstPercent: 18,
} as const;

export function estimateGasBill(
  hcf: number,
  options?: { meterRent?: number; gstPercent?: number }
): GasBillBreakdown {
  const h = Math.max(0, Math.min(hcf, 500));
  const meterRent = options?.meterRent ?? DEFAULTS.meterRent;
  const gstPercent = options?.gstPercent ?? DEFAULTS.gstPercent;

  let remaining = h;
  let energyCharge = 0;
  let lower = 0;
  const slabBreakdown: GasBillBreakdown["slabBreakdown"] = [];

  for (const slab of SLABS) {
    const width = slab.ceiling === Infinity ? remaining : slab.ceiling - lower;
    if (width <= 0 || remaining <= 0) break;
    const take = Math.min(remaining, width);
    const amount = Math.round(take * slab.rate * 100) / 100;
    energyCharge += amount;
    slabBreakdown.push({ slab: slab.label, units: Math.round(take * 1000) / 1000, rate: slab.rate, amount });
    remaining -= take;
    lower = slab.ceiling;
  }

  energyCharge = Math.round(energyCharge * 100) / 100;
  const subtotal = energyCharge + meterRent;
  const gstAmount = Math.round(subtotal * (gstPercent / 100) * 100) / 100;
  const estimatedTotal = Math.round((subtotal + gstAmount) * 100) / 100;

  return { hcf: h, energyCharge, meterRent, gstAmount, gstPercent, estimatedTotal, slabBreakdown };
}
