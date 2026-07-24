import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";
export const revalidate = 86400;

/** NEPRA residential tariff structure (qualitative — exact PKR rates change quarterly).
 *  Source: NEPRA tariff determinations published at nepra.org.pk */
const TARIFF_DATA = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  "schema:version": "1.0",
  name: "Pakistan Electricity Residential Tariff Structure",
  description: "NEPRA residential slab rate tiers, protected/unprotected classification, and applicable surcharges for Pakistani electricity bills. Exact PKR amounts are updated by NEPRA quarterly — this file describes the structural framework.",
  temporalCoverage: "2024/2025",
  spatialCoverage: {
    "@type": "Country",
    name: "Pakistan",
    sameAs: "https://www.wikidata.org/wiki/Q843",
  },
  license: "https://creativecommons.org/licenses/by/4.0/",
  citation: "https://nepra.org.pk/",
  disclaimer: "Exact PKR per-unit rates change with each NEPRA quarterly determination. Always verify current rates at nepra.org.pk or on your official bill.",
  categories: {
    domestic: {
      A1: {
        label: "A-1 Domestic",
        description: "Single-phase residential consumers",
        protectedThreshold: "≤200 units/month for last 6 consecutive months",
        slabs: [
          { tier: "Lifeline (Protected)", range: "1–50 units", type: "subsidized", note: "Lowest possible rate; lifeline consumers exempt from FPA" },
          { tier: "Protected Slab 1", range: "1–100 units", type: "protected", note: "Applies only if consumer stays ≤200 units for 6 months" },
          { tier: "Protected Slab 2", range: "101–200 units", type: "protected" },
          { tier: "Unprotected Slab 1", range: "1–100 units", type: "unprotected", note: "Higher rate than protected equivalent" },
          { tier: "Unprotected Slab 2", range: "101–200 units", type: "unprotected" },
          { tier: "Unprotected Slab 3", range: "201–300 units", type: "unprotected" },
          { tier: "Unprotected Slab 4", range: "301–500 units", type: "unprotected" },
          { tier: "Unprotected Slab 5", range: "501–700 units", type: "unprotected" },
          { tier: "Unprotected Slab 6", range: "700+ units", type: "unprotected", note: "Highest residential rate" },
        ],
      },
      A2: {
        label: "A-2 Domestic (3-phase)",
        description: "Three-phase residential consumers",
        note: "Same slab structure as A-1 but billed at higher three-phase rates",
      },
    },
    commercial: {
      B1: { label: "B-1 Commercial (single-phase up to 5kW)", description: "Small shops and offices" },
      B2: { label: "B-2 Commercial (3-phase up to 500kW)", description: "Medium commercial establishments" },
      B3: { label: "B-3 Commercial (above 500kW)", description: "Large commercial consumers" },
    },
    industrial: {
      C1: { label: "C-1 Industrial (single-phase up to 5kW)", description: "Small industrial units" },
      C2: { label: "C-2 Industrial (3-phase up to 500kW)", description: "Medium industrial units" },
      C3: { label: "C-3 Industrial (above 500kW)", description: "Large industrial units" },
      D1: { label: "D-1 Bulk Supply HT", description: "High-tension bulk supply" },
    },
  },
  surcharges: [
    { name: "FPA (Fuel Price Adjustment)", type: "variable_per_unit", setBy: "NEPRA", frequency: "monthly", description: "Reconciles actual vs reference fuel costs; can be positive or negative", exempt: ["lifeline consumers (≤50 units, 6 months)"] },
    { name: "TRS (Tariff Rationalization Surcharge)", type: "fixed_per_unit", setBy: "NEPRA", description: "Equalizes tariffs across DISCOs", frequency: "quarterly" },
    { name: "GST (General Sales Tax)", type: "percentage_of_base", setBy: "Federal Government", rate: "17%–18%", exempt: ["lifeline consumers"] },
    { name: "ED (Electricity Duty)", type: "percentage_of_base", setBy: "Provincial Government", rate: "1%–1.5%", description: "Varies slightly by province" },
    { name: "LPS (Late Payment Surcharge)", type: "penalty", description: "Applied when bill is paid after due date", avoidance: "Pay before due date printed on bill" },
    { name: "Meter Rent", type: "fixed_monthly", description: "Recurring charge for physical meter installation" },
    { name: "PTV Fee", type: "fixed_monthly", description: "Pakistan Television Corporation licence fee collected by DISCOs", domestic: "PKR 35 (current rate — verify on your bill)" },
    { name: "Neelum-Jhelum Surcharge", type: "fixed_per_unit", setBy: "Federal Government", description: "Funds Neelum-Jhelum hydropower project debt" },
    { name: "Financing Cost Surcharge", type: "fixed_per_unit", setBy: "Federal Government", description: "Funds power-sector circular debt repayment" },
  ],
  touMeter: {
    label: "TOU (Time-of-Use) Meter",
    peakHours: "7 PM – 11 PM",
    offPeakHours: "All other hours",
    note: "Only applies to consumers with NEPRA-approved TOU meters. Most residential consumers are on flat-rate meters.",
  },
  netMetering: {
    label: "Net Metering",
    regulator: "NEPRA",
    eligibility: "Rooftop solar PV system owners with NEPRA-licensed installation",
    mechanism: "Bidirectional (green) meter; surplus export offsets import units",
    applyAt: "https://aedb.gov.pk/",
  },
  officialSource: "https://nepra.org.pk/",
  checkBillsGuide: "https://checkbills.net/tariff",
};

export function GET() {
  const base = getSiteUrl();
  const payload = { ...TARIFF_DATA, "dct:source": `${base}/api/tariffs.json` };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
