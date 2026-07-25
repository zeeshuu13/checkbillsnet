/**
 * Central entity and central search intent for checkbills.net.
 *
 * Source of truth for every page's H1, first paragraph, schema, and internal linking:
 * a Koray-style topical authority model names one entity and one intent, and every piece
 * of content on the site reinforces one sub-intent of that root.
 *
 * All topical map nodes live here so pages, JSON-LD, sitemaps, and link bands stay in sync.
 */

import { DISCOS, type Disco } from "@/lib/data/discos";

/** Central entity: the real-world thing every page is about. */
export const CENTRAL_ENTITY = {
  name: "Electricity distribution bill in Pakistan",
  type: "UtilityBill",
  description:
    "The monthly electricity bill issued by Pakistan's 11 power distribution companies (DISCOs) and delivered through the PITC billing platform.",
  synonyms: [
    "bijli bill",
    "electricity bill Pakistan",
    "online electricity bill check",
    "duplicate electricity bill",
    "light bill",
  ],
  macroContexts: [
    "DISCO entities (LESCO, MEPCO, IESCO, FESCO, PESCO, GEPCO, HESCO, SEPCO, QESCO, HAZECO, TESCO)",
    "Tariff and slab structure (A-1, A-2, B-1, D-1, D-2)",
    "Bill components (units, FPA, TRS, TV fee, GST, ET)",
    "Payment channels (JazzCash, Easypaisa, 1Link, ATM, branch)",
    "Complaints and regulator (NEPRA, WAPDA)",
    "New connections and ENC services",
    "Net metering and residential solar",
  ],
} as const;

/** Central search intent: the job-to-be-done that every URL serves. */
export const CENTRAL_SEARCH_INTENT = {
  short: "Check, understand, and act on a Pakistani electricity bill online",
  full:
    "A Pakistani electricity consumer wants to look up the current monthly bill, understand its components (units, taxes, FPA, slab), pay it on time through a trusted channel, and resolve any dispute with their DISCO.",
} as const;

export type TopicalClusterId =
  | "bill-check"
  | "tariff"
  | "pay"
  | "complaints"
  | "offices"
  | "connection"
  | "solar"
  | "tools";

/**
 * Topical map node. Every route belongs to exactly one cluster; `parent` gives the
 * contextual hub. Used by interlink bands, related-link components, and sitemap weighting.
 */
export type TopicalNode = {
  id: string;
  clusterId: TopicalClusterId;
  url: string;
  title: string;
  subIntent: string;
  parent?: string;
};

export const TOPICAL_CLUSTERS: Record<TopicalClusterId, { title: string; url: string; subIntent: string }> = {
  "bill-check": {
    title: "DISCO Bill Check",
    url: "/",
    subIntent: "Find and download the monthly bill for any Pakistani DISCO.",
  },
  tariff: {
    title: "Tariff, Slabs and Bill Components",
    url: "/tariff",
    subIntent: "Understand what every line on a Pakistan electricity bill means.",
  },
  pay: {
    title: "Ways to Pay",
    url: "/pay",
    subIntent: "Choose a safe digital or in-person channel to pay an electricity bill.",
  },
  complaints: {
    title: "Complaints and Helplines",
    url: "/complaints",
    subIntent: "Reach the right DISCO, WAPDA, PMDU, or NEPRA channel to resolve a billing issue.",
  },
  offices: {
    title: "DISCO Offices",
    url: "/offices",
    subIntent: "Locate the correct customer service office for each DISCO.",
  },
  connection: {
    title: "New Connection and ENC",
    url: "/enc-services",
    subIntent: "Apply for or track a new connection, a change application, or a demand notice.",
  },
  solar: {
    title: "Solar and Net Metering",
    url: "/guides/solar",
    subIntent: "Plan rooftop solar and net metering to reduce an electricity bill.",
  },
  tools: {
    title: "Calculators",
    url: "/tools/electricity-bill-calculator",
    subIntent: "Estimate an electricity bill from units and tariff category.",
  },
};

/** Regional grouping — used for the "Related DISCOs by region" block on each DISCO page. */
export const DISCO_REGIONS: Record<string, { label: string; discoIds: string[] }> = {
  punjab: { label: "Punjab", discoIds: ["lesco", "gepco", "fesco", "mepco"] },
  "kp-islamabad": { label: "KP & Islamabad", discoIds: ["iesco", "pesco", "hazeco", "tesco"] },
  sindh: { label: "Sindh", discoIds: ["hesco", "sepco"] },
  balochistan: { label: "Balochistan", discoIds: ["qesco"] },
};

export function regionForDiscoId(id: string): { key: string; label: string; siblingIds: string[] } {
  for (const [key, group] of Object.entries(DISCO_REGIONS)) {
    if (group.discoIds.includes(id)) {
      return { key, label: group.label, siblingIds: group.discoIds.filter((d) => d !== id) };
    }
  }
  return { key: "other", label: "Pakistan", siblingIds: [] };
}

/** DISCO entity profile used in Organization + Service JSON-LD and definition paragraphs. */
export type DiscoEntity = Disco & {
  province: string;
  headquarters: string;
  parent: "WAPDA";
  regulator: "NEPRA";
  biller: "PITC";
  sameAs: string[];
};

const DISCO_ENTITY_META: Record<string, Pick<DiscoEntity, "province" | "headquarters" | "sameAs">> = {
  lesco: {
    province: "Punjab",
    headquarters: "Lahore",
    sameAs: ["https://en.wikipedia.org/wiki/Lahore_Electric_Supply_Company", "https://www.lesco.gov.pk/"],
  },
  gepco: {
    province: "Punjab",
    headquarters: "Gujranwala",
    sameAs: ["https://en.wikipedia.org/wiki/Gujranwala_Electric_Power_Company", "https://www.gepco.com.pk/"],
  },
  fesco: {
    province: "Punjab",
    headquarters: "Faisalabad",
    sameAs: ["https://en.wikipedia.org/wiki/Faisalabad_Electric_Supply_Company", "https://www.fesco.com.pk/"],
  },
  iesco: {
    province: "Federal / Punjab",
    headquarters: "Islamabad",
    sameAs: ["https://en.wikipedia.org/wiki/Islamabad_Electric_Supply_Company", "https://iesco.com.pk/"],
  },
  mepco: {
    province: "Punjab",
    headquarters: "Multan",
    sameAs: ["https://en.wikipedia.org/wiki/Multan_Electric_Power_Company", "https://www.mepco.com.pk/"],
  },
  pesco: {
    province: "Khyber Pakhtunkhwa",
    headquarters: "Peshawar",
    sameAs: ["https://en.wikipedia.org/wiki/Peshawar_Electric_Supply_Company", "https://www.pesco.gov.pk/"],
  },
  hazeco: {
    province: "Khyber Pakhtunkhwa",
    headquarters: "Abbottabad",
    sameAs: ["https://en.wikipedia.org/wiki/Hazara_Electric_Supply_Company"],
  },
  hesco: {
    province: "Sindh",
    headquarters: "Hyderabad",
    sameAs: ["https://en.wikipedia.org/wiki/Hyderabad_Electric_Supply_Company", "https://www.hesco.gov.pk/"],
  },
  sepco: {
    province: "Sindh",
    headquarters: "Sukkur",
    sameAs: ["https://en.wikipedia.org/wiki/Sukkur_Electric_Power_Company", "https://www.sepco.com.pk/"],
  },
  qesco: {
    province: "Balochistan",
    headquarters: "Quetta",
    sameAs: ["https://en.wikipedia.org/wiki/Quetta_Electric_Supply_Company", "https://www.qesco.com.pk/"],
  },
  tesco: {
    province: "Khyber Pakhtunkhwa (Tribal Districts)",
    headquarters: "Peshawar",
    sameAs: ["https://en.wikipedia.org/wiki/Tribal_Electric_Supply_Company"],
  },
};

export function getDiscoEntity(id: string): DiscoEntity | undefined {
  const base = DISCOS.find((d) => d.id === id);
  const meta = DISCO_ENTITY_META[id];
  if (!base || !meta) return undefined;
  return {
    ...base,
    province: meta.province,
    headquarters: meta.headquarters,
    parent: "WAPDA",
    regulator: "NEPRA",
    biller: "PITC",
    sameAs: meta.sameAs,
  };
}

/**
 * Reusable "definition sentence" used as the first line of every DISCO page.
 * Koray's on-page rule: name the entity, its type, and its role, in one sentence.
 */
export function discoDefinitionSentence(id: string): string {
  const e = getDiscoEntity(id);
  if (!e) return "";
  const regions = e.regions.slice(0, 4).join(", ");
  return `${e.acronym}, ${e.name}, is the DISCO that bills electricity consumers in ${regions}${
    e.regions.length > 4 ? " and other districts" : ""
  } of ${e.province}. It is a subsidiary of WAPDA, regulated by NEPRA, and its monthly bills are generated through the PITC platform at bill.pitc.com.pk.`;
}

/**
 * Page-type-specific opening lines. Each DISCO has four separate URLs
 * (complaints, offices, load-shedding, how-to-read) that all used to share
 * `discoDefinitionSentence()` verbatim as their first paragraph — the same
 * sentence appearing on four different indexed pages for the same entity.
 * These variants keep the same facts but frame them for what the page is
 * actually about, so no two of a DISCO's pages open identically.
 */
export function discoComplaintsLede(id: string): string {
  const e = getDiscoEntity(id);
  if (!e) return "";
  const regions = e.regions.slice(0, 3).join(", ");
  return `If you have a billing dispute, outage report, or service complaint with ${e.acronym} (${e.name}) in ${regions}${
    e.regions.length > 3 ? " or nearby districts" : ""
  }, the channels below go directly to the subdivision office and helpline handling your area — not a general WAPDA switchboard.`;
}

export function discoOfficesLede(id: string): string {
  const e = getDiscoEntity(id);
  if (!e) return "";
  return `${e.acronym} runs its billing and customer-service network for ${e.province} out of ${e.headquarters}, with subdivision offices covering ${e.regions
    .slice(0, 3)
    .join(", ")}${e.regions.length > 3 ? " and the surrounding districts" : ""} — the addresses and hours below are for in-person visits, new-connection paperwork, and meter complaints.`;
}

export function discoLoadSheddingLede(id: string): string {
  const e = getDiscoEntity(id);
  if (!e) return "";
  return `Load shedding schedules on the ${e.acronym} network are set by feeder, not by city, so two households a few streets apart in ${e.regions
    .slice(0, 2)
    .join(" or ")} can be on completely different outage windows — here's how to find yours.`;
}

export function discoHowToReadLede(id: string): string {
  const e = getDiscoEntity(id);
  if (!e) return "";
  return `An ${e.acronym} bill packs consumer details, meter readings, tariff codes, and surcharge line items onto one page using layout conventions specific to the PITC billing system — this walks through what each section means, in order.`;
}

export function discoReferenceNumberLede(id: string): string {
  const e = getDiscoEntity(id);
  if (!e) return "";
  return `Every ${e.acronym} bill printed for a consumer in ${e.regions
    .slice(0, 2)
    .join(" or ")} carries a 10-to-14-digit reference number in the "Consumer Detail" box near the top-left corner — that number, not the consumer ID, is what any online bill checker (including this one) uses to pull up the duplicate.`;
}

/** Organization-level `knowsAbout` list — feeds Organization JSON-LD. */
export function knowsAboutList(): string[] {
  return [
    "Electricity bill check in Pakistan",
    "DISCO billing and PITC platform",
    "Electricity tariff slabs and bill components",
    "Fuel Price Adjustment (FPA) in Pakistan",
    "Net metering and residential solar",
    ...DISCOS.map((d) => `${d.acronym} (${d.name}) billing`),
  ];
}
