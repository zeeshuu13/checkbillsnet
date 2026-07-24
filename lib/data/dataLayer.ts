/**
 * Phase 23: Live Data Abstraction Layer.
 *
 * Separates content (static knowledge) from data (live PITC/SNGPL/WASA lookups).
 * All consumer-facing components should import from here rather than calling
 * fetch() or third-party endpoints directly, so data sources can be swapped
 * without touching UI components.
 */

export type BillLookupInput = {
  referenceNumber: string;
  disco: string;
};

export type BillLookupResult = {
  ok: true;
  billAmount: number;
  billAmountAfterDueDate: number;
  dueDate: string;
  billingMonth: string;
  unitsConsumed: number;
  tariffCode: string;
  consumerStatus: "protected" | "unprotected" | "lifeline";
  arrears: number;
  source: "pitc";
} | {
  ok: false;
  error: string;
  message: string;
};

export type GasBillLookupInput = {
  consumerNumber: string;
};

export type GasBillLookupResult = {
  ok: true;
  billAmount: number;
  dueDate: string;
  billingMonth: string;
  source: "sngpl";
} | {
  ok: false;
  error: string;
  message: string;
};

/**
 * Data source registry. Maps content type to its canonical origin.
 * Used by AI agents via /api/knowledge-graph.json and /mcp/context.json.
 */
export const DATA_SOURCES = {
  electricity_bills: {
    source: "PITC (bill.pitc.com.pk)",
    description: "Pakistan's centralized electricity billing portal for all 11 DISCOs",
    modification: "none — raw PITC data, not modified",
    covered_discos: ["mepco", "lesco", "fesco", "iesco", "gepco", "pesco", "hesco", "sepco", "qesco", "tesco", "hazeco"],
    not_covered: "K-Electric (Karachi) — uses ke.com.pk independently",
    url: "https://bill.pitc.com.pk/",
  },
  gas_bills_sngpl: {
    source: "SNGPL official portal",
    description: "Sui Northern Gas Pipelines — gas bills for Punjab and KPK",
    modification: "none",
    coverage: "Punjab, Khyber Pakhtunkhwa",
    not_covered: "Sindh, Balochistan — use SSGC (ssgc.com.pk)",
    url: "https://www.sngpl.com.pk/",
  },
  tariff_data: {
    source: "NEPRA (National Electric Power Regulatory Authority)",
    description: "Official electricity tariff determinations, slab rates, and surcharges",
    modification: "editorial structure added for readability; values unchanged",
    update_frequency: "quarterly",
    url: "https://nepra.org.pk/",
    important: "PKR values change quarterly. Always verify current rates on nepra.org.pk before relying on cached data.",
  },
  water_bills: {
    source: "WASA/KWSB official portals",
    description: "Municipal water billing portals for WASA Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala and KWSB Karachi",
    modification: "none",
  },
  internet_bills: {
    source: "Individual ISP billing portals",
    description: "PTCL, Nayatel, StormFiber, Jazz Broadband, Transworld, Wateen, LinkDotNet, Optix",
    modification: "none",
  },
} as const;

export type DataSourceKey = keyof typeof DATA_SOURCES;

/**
 * Returns metadata about where data for a given content type comes from.
 * Used by trust signal endpoints and AI agent context.
 */
export function getDataSource(key: DataSourceKey) {
  return DATA_SOURCES[key];
}

/**
 * Content categories that are STATIC (authored/curated by CheckBills.net editors)
 * vs LIVE (fetched from external sources at request time or cached daily).
 */
export const CONTENT_TYPE_MAP = {
  static: [
    "tariff_explanations",
    "glossary",
    "faq",
    "answer_blocks",
    "knowledge_packs",
    "entity_registry",
    "hub_architecture",
    "provider_registry",
    "conversational_mappings",
  ],
  live: [
    "electricity_bill_lookup",
    "gas_bill_lookup",
    "water_bill_lookup",
    "internet_bill_lookup",
  ],
  cached_daily: [
    "disco_registry",
    "tariff_structure",
    "knowledge_graph",
    "semantic_index",
    "agent_map",
    "content_index",
  ],
} as const;
