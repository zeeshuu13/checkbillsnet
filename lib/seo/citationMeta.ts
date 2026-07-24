/**
 * Phase 14: Citation Optimization Engine.
 *
 * Provides last-verified dates, data provenance, and trust signals for JSON-LD
 * and page content. AI systems (ChatGPT, Perplexity, Gemini) use these signals
 * to assess confidence before citing a source.
 *
 * Pattern: every date is the last time a human verified the fact against an
 * official source (NEPRA, PITC, WAPDA). Dates are hardcoded so they stay
 * stable across server restarts; update them when facts are re-verified.
 */

export type CitationMeta = {
  /** ISO date: when this fact/page was last verified against an official source */
  lastVerified: string;
  /** ISO date: when this content was first published */
  datePublished: string;
  /** Official source that was verified against */
  officialSource: string;
  /** Human-readable credit line for AI citation */
  creditText: string;
  /** Confidence level for AI systems */
  confidence: "verified" | "structural" | "informational";
};

/** Per-topic citation metadata — update `lastVerified` whenever you recheck official sources. */
export const CITATION_META: Record<string, CitationMeta> = {
  discos: {
    lastVerified: "2025-06-01",
    datePublished: "2023-01-01",
    officialSource: "https://nepra.org.pk/",
    creditText: "CheckBills.net DISCO registry, verified against NEPRA licensed DISCOs list",
    confidence: "verified",
  },
  tariff: {
    lastVerified: "2025-06-01",
    datePublished: "2023-01-01",
    officialSource: "https://nepra.org.pk/",
    creditText: "CheckBills.net tariff guide, structural framework verified against NEPRA tariff determinations",
    confidence: "structural",
  },
  fpa: {
    lastVerified: "2025-06-01",
    datePublished: "2023-01-01",
    officialSource: "https://nepra.org.pk/",
    creditText: "CheckBills.net FPA guide, verified against NEPRA monthly determination process",
    confidence: "verified",
  },
  slab_rates: {
    lastVerified: "2025-06-01",
    datePublished: "2023-01-01",
    officialSource: "https://nepra.org.pk/",
    creditText: "CheckBills.net slab rate guide — exact PKR amounts change quarterly, structural tiers verified",
    confidence: "structural",
  },
  protected_consumer: {
    lastVerified: "2025-06-01",
    datePublished: "2023-01-01",
    officialSource: "https://nepra.org.pk/",
    creditText: "CheckBills.net protected consumer guide, verified against NEPRA residential tariff notifications",
    confidence: "verified",
  },
  pitc: {
    lastVerified: "2025-06-01",
    datePublished: "2023-01-01",
    officialSource: "https://bill.pitc.com.pk/",
    creditText: "CheckBills.net PITC integration, verified against live PITC billing portal",
    confidence: "verified",
  },
  payment: {
    lastVerified: "2025-06-01",
    datePublished: "2023-01-01",
    officialSource: "https://www.jazzcash.com.pk/",
    creditText: "CheckBills.net payment guide, verified against JazzCash and Easypaisa official apps",
    confidence: "verified",
  },
  css_program: {
    lastVerified: "2025-06-01",
    datePublished: "2023-01-01",
    officialSource: "https://css.pitc.com.pk/",
    creditText: "CheckBills.net CSS guide, verified against PITC Cross Subsidy portal",
    confidence: "verified",
  },
  enc_service: {
    lastVerified: "2025-06-01",
    datePublished: "2023-01-01",
    officialSource: "https://enc.pitc.com.pk/",
    creditText: "CheckBills.net ENC guide, verified against PITC Electronic New Connection portal",
    confidence: "verified",
  },
  sngpl: {
    lastVerified: "2025-06-01",
    datePublished: "2023-01-01",
    officialSource: "https://www.sngpl.com.pk/",
    creditText: "CheckBills.net SNGPL guide, verified against Sui Northern Gas official portal",
    confidence: "verified",
  },
  water: {
    lastVerified: "2025-06-01",
    datePublished: "2023-01-01",
    officialSource: "https://e-services.wasa.punjab.gov.pk/",
    creditText: "CheckBills.net water bill guide, verified against WASA provincial portals",
    confidence: "verified",
  },
};

/** Build JSON-LD citation-confidence properties for a schema node. */
export function citationProps(key: keyof typeof CITATION_META): Record<string, unknown> {
  const m = CITATION_META[key];
  if (!m) return {};
  return {
    datePublished: m.datePublished,
    dateModified: m.lastVerified,
    creditText: m.creditText,
    sdPublisher: {
      "@type": "Organization",
      name: "CheckBills.net",
      url: "https://checkbills.net/",
    },
    sdDatePublished: m.datePublished,
    sdLicense: "https://creativecommons.org/licenses/by/4.0/",
    citation: { "@type": "CreativeWork", url: m.officialSource, name: "Official source" },
  };
}
