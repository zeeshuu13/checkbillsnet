/**
 * Reference Desk — one canonical, human-facing glossary. Deliberately concise: each entry is a
 * quick lookup, not an article. Where a full explanation already exists (Bill Decoder, Tariff hub,
 * Solar guides, Pay guides, DISCO pages, Resources), the entry links out instead of duplicating it.
 * Entries with no existing deep resource get slightly fuller standalone definitions.
 *
 * Distinct from app/api/glossary.json (machine-readable DefinedTermSet for AI/structured-data
 * consumers) and lib/content/knowledgePacks.ts (RAG-oriented topic packs) — this is the one
 * human-facing glossary page. If you add a term here that duplicates one of those, keep the
 * wording independent rather than copy-pasting, since they serve different audiences.
 */

export type ReferenceTerm = {
  slug: string;
  term: string;
  alsoKnownAs?: string[];
  category: "entities" | "bill" | "tariff" | "connections" | "payment" | "utilities";
  definition: string;
  seeAlso?: { label: string; path: string };
};

export const REFERENCE_DESK_CATEGORIES: Record<ReferenceTerm["category"], string> = {
  entities: "Who runs what",
  bill: "Bill & meter terms",
  tariff: "Tariff & charges",
  connections: "Connections & programs",
  payment: "Payment methods",
  utilities: "Other utilities",
};

export const REFERENCE_DESK_TERMS: ReferenceTerm[] = [
  /* ── Who runs what ──────────────────────────────────────────────── */
  {
    slug: "disco",
    term: "DISCO",
    alsoKnownAs: ["Distribution Company"],
    category: "entities",
    definition:
      "A distribution company — the entity that actually delivers electricity to your property and issues your monthly bill. Pakistan has 11: MEPCO, LESCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO.",
    seeAlso: { label: "How Pakistan's electricity sector fits together", path: "/resources/pakistan-electricity-sector" },
  },
  {
    slug: "pitc",
    term: "PITC",
    alsoKnownAs: ["Power Information Technology Company"],
    category: "entities",
    definition:
      "The government-run platform (bill.pitc.com.pk) that generates and serves the bill for all 11 DISCOs. When CheckBills.net shows you a duplicate bill, this is where it comes from.",
    seeAlso: { label: "PITC's role explained", path: "/resources/pakistan-electricity-sector" },
  },
  {
    slug: "nepra",
    term: "NEPRA",
    alsoKnownAs: ["National Electric Power Regulatory Authority"],
    category: "entities",
    definition:
      "Pakistan's electricity regulator. Sets and reviews every tariff, slab rate, FPA and surcharge that ends up on your bill — DISCOs bill what NEPRA approves, they don't set rates themselves.",
    seeAlso: { label: "NEPRA's role explained", path: "/resources/pakistan-electricity-sector" },
  },
  {
    slug: "wapda",
    term: "WAPDA",
    alsoKnownAs: ["Water and Power Development Authority"],
    category: "entities",
    definition:
      "The original state authority for power and water infrastructure. Most Pakistanis still say \"WAPDA bill,\" but WAPDA hasn't billed residential consumers directly in over two decades — that's your DISCO's job now.",
    seeAlso: { label: "WAPDA vs your DISCO", path: "/resources/pakistan-electricity-sector" },
  },
  {
    slug: "cppa-g",
    term: "CPPA-G",
    alsoKnownAs: ["Central Power Purchasing Agency"],
    category: "entities",
    definition:
      "The body that buys electricity from generation companies and files actual fuel costs with NEPRA each month — the source data behind your FPA charge.",
    seeAlso: { label: "How CPPA-G's cost data becomes your FPA line", path: "/tariff/fpa-fuel-price-adjustment" },
  },
  {
    slug: "k-electric",
    term: "K-Electric",
    alsoKnownAs: ["KE", "KESC"],
    category: "entities",
    definition:
      "Karachi's electricity utility — the one DISCO not on PITC's network. K-Electric bills use a 13-digit consumer number and are checked at ke.com.pk, not CheckBills.net.",
  },
  {
    slug: "pmdu",
    term: "PMDU",
    alsoKnownAs: ["Power Management Development Unit"],
    category: "entities",
    definition:
      "The escalation point for a billing or supply complaint your DISCO hasn't resolved — the step between your DISCO's helpline and NEPRA's formal complaint process.",
    seeAlso: { label: "Complaint escalation ladder, DISCO by DISCO", path: "/complaints" },
  },
  {
    slug: "aedb",
    term: "AEDB",
    alsoKnownAs: ["Alternative Energy Development Board"],
    category: "entities",
    definition: "The federal board that processes net metering applications for rooftop solar owners after installation.",
    seeAlso: { label: "Net metering application process", path: "/guides/solar/net-metering-application-checklist" },
  },

  /* ── Bill & meter terms ──────────────────────────────────────────── */
  {
    slug: "unit-kwh",
    term: "Unit (kWh)",
    alsoKnownAs: ["kWh", "kilowatt-hour"],
    category: "bill",
    definition:
      "The billing measure of electricity — one unit is the energy a 1,000-watt load uses in one hour. Every slab, tariff and surcharge on your bill is priced per unit.",
    seeAlso: { label: "How units consumed is calculated", path: "/bill-decoder/units-consumed" },
  },
  {
    slug: "reference-number",
    term: "Reference Number",
    category: "bill",
    definition: "The 10–14 digit code that identifies your meter to PITC — the only number CheckBills.net needs to look up your bill.",
    seeAlso: { label: "Full explanation & where to find it", path: "/bill-decoder/reference-number" },
  },
  {
    slug: "meter-number",
    term: "Meter Number",
    category: "bill",
    definition: "The serial number stamped on the physical meter, used to confirm a bill matches the meter installed at your property.",
    seeAlso: { label: "Full explanation", path: "/bill-decoder/meter-number" },
  },
  {
    slug: "duplicate-bill",
    term: "Duplicate Bill",
    category: "bill",
    definition:
      "The copy of your bill retrieved from PITC using your reference number — identical data to the original printed bill, and accepted anywhere the original would be.",
    seeAlso: { label: "Open a duplicate bill", path: "/" },
  },
  {
    slug: "detection-bill",
    term: "Detection Bill",
    category: "bill",
    definition:
      "A corrective bill issued after a DISCO finds a meter fault, tampering, or a sustained mis-reading — it recalculates and bills the affected period based on the corrected consumption, separate from your normal monthly cycle.",
    seeAlso: { label: "What to do about an unexpected or corrective bill", path: "/help/electricity-problems-solutions" },
  },
  {
    slug: "sanctioned-load",
    term: "Sanctioned Load",
    category: "bill",
    definition:
      "The maximum load (in kW) your DISCO has formally approved for your connection — set at the time of connection or a later load change, and used to size the service line and meter.",
    seeAlso: { label: "Changing your sanctioned load", path: "/change-application" },
  },
  {
    slug: "connected-load",
    term: "Connected Load",
    category: "bill",
    definition:
      "The total load of every appliance and fixture actually wired to your connection — distinct from sanctioned load, which is the approved ceiling, not what's physically connected.",
    seeAlso: { label: "Changing your sanctioned load", path: "/change-application" },
  },
  {
    slug: "demand-notice",
    term: "Demand Notice",
    category: "bill",
    definition:
      "The document a DISCO issues after a new-connection survey, itemising the fees (service line, poles, transformer share, security deposit) you must pay before installation proceeds.",
    seeAlso: { label: "What a demand notice covers", path: "/enc-services" },
  },
  {
    slug: "bidirectional-meter",
    term: "Bidirectional Meter",
    alsoKnownAs: ["Green Meter"],
    category: "bill",
    definition: "A meter that records electricity flowing both ways — import from the grid and export from your solar system — required for net metering.",
    seeAlso: { label: "Net metering explained", path: "/guides/solar/nepra-net-metering-overview" },
  },

  /* ── Tariff & charges ────────────────────────────────────────────── */
  {
    slug: "tariff-term",
    term: "Tariff",
    category: "tariff",
    definition: "The rate category and pricing structure your connection is billed under — domestic, commercial, industrial or agricultural.",
    seeAlso: { label: "Full tariff & slab guide", path: "/tariff" },
  },
  {
    slug: "slab",
    term: "Slab",
    category: "tariff",
    definition: "A consumption bracket (e.g. 101–200 units) with its own per-unit price — Pakistan's residential tariff is priced in slabs, not a flat rate.",
    seeAlso: { label: "Slab benefit & slab jumps explained", path: "/tariff/slab-benefit-explained" },
  },
  {
    slug: "protected-consumer",
    term: "Protected Consumer",
    category: "tariff",
    definition: "A residential consumer who stayed at or under 200 units every month for the last six months, and so qualifies for lower slab rates.",
    seeAlso: { label: "Full protected vs unprotected guide", path: "/tariff/protected-unprotected-consumer" },
  },
  {
    slug: "unprotected-consumer",
    term: "Unprotected Consumer",
    category: "tariff",
    definition: "A residential consumer who exceeded 200 units in any one of the last six months — billed at the higher slab schedule for the following six cycles.",
    seeAlso: { label: "Full protected vs unprotected guide", path: "/tariff/protected-unprotected-consumer" },
  },
  {
    slug: "fpa",
    term: "FPA",
    alsoKnownAs: ["Fuel Price Adjustment"],
    category: "tariff",
    definition: "A monthly NEPRA-approved surcharge or refund reconciling actual fuel costs against the tariff baseline — the main reason your bill total moves month to month.",
    seeAlso: { label: "Full FPA explainer", path: "/tariff/fpa-fuel-price-adjustment" },
  },
  {
    slug: "trs",
    term: "TRS",
    alsoKnownAs: ["Tariff Rationalization Surcharge"],
    category: "tariff",
    definition: "A NEPRA-set surcharge that equalises tariffs across DISCOs, so profitable regions effectively subsidise loss-making ones.",
    seeAlso: { label: "TRS and other surcharges explained", path: "/tariff/tv-fee-gst-trs" },
  },
  {
    slug: "gst",
    term: "GST",
    alsoKnownAs: ["General Sales Tax"],
    category: "tariff",
    definition: "Federal sales tax applied to the energy charge plus FPA and surcharges — a percentage, so it moves with everything above it on the bill.",
    seeAlso: { label: "Full explanation", path: "/bill-decoder/gst" },
  },
  {
    slug: "lps",
    term: "LPS",
    alsoKnownAs: ["Late Payment Surcharge"],
    category: "tariff",
    definition: "The penalty added once the due date passes — the gap between \"Amount Payable\" and \"Amount After Due Date\" on the bill.",
    seeAlso: { label: "Full explanation", path: "/bill-decoder/late-payment-surcharge" },
  },
  {
    slug: "meter-rent",
    term: "Meter Rent",
    category: "tariff",
    definition: "A small fixed monthly charge for the meter hardware, unrelated to how much electricity you used.",
    seeAlso: { label: "Full explanation", path: "/bill-decoder/meter-rent" },
  },
  {
    slug: "tv-fee",
    term: "TV Fee",
    alsoKnownAs: ["PTV Fee"],
    category: "tariff",
    definition: "A fixed monthly fee collected on behalf of Pakistan Television Corporation, charged regardless of TV ownership.",
    seeAlso: { label: "Full explanation", path: "/bill-decoder/tv-fee" },
  },
  {
    slug: "arrears",
    term: "Arrears",
    category: "tariff",
    definition: "Unpaid balance from a previous bill, carried forward on top of the current month's charges.",
    seeAlso: { label: "Full explanation", path: "/bill-decoder/arrears" },
  },
  {
    slug: "adjustment",
    term: "Adjustment",
    category: "tariff",
    definition: "A correction line — positive or negative — applied after a reading correction, detection bill, or billing error on a past bill.",
    seeAlso: { label: "Full explanation", path: "/bill-decoder/adjustment" },
  },
  {
    slug: "tou",
    term: "TOU",
    alsoKnownAs: ["Time-of-Use"],
    category: "tariff",
    definition: "A meter and tariff type that prices electricity differently by time of day — mainly used for commercial/industrial connections, not standard residential ones.",
    seeAlso: { label: "Tariff categories explained", path: "/tariff" },
  },
  {
    slug: "peak-hours",
    term: "Peak Hours",
    category: "tariff",
    definition: "The higher-priced window on a TOU tariff, commonly early evening — electricity costs more during this window than off-peak hours.",
    seeAlso: { label: "Tariff categories explained", path: "/tariff" },
  },
  {
    slug: "off-peak-hours",
    term: "Off-Peak Hours",
    category: "tariff",
    definition: "The lower-priced window on a TOU tariff — everything outside the peak window, where the same unit costs less.",
    seeAlso: { label: "Tariff categories explained", path: "/tariff" },
  },

  /* ── Connections & programs ──────────────────────────────────────── */
  {
    slug: "css-program",
    term: "CSS Program",
    alsoKnownAs: ["Cross Subsidy Scheme"],
    category: "connections",
    definition: "The PITC portal (css.pitc.com.pk) where eligible protected consumers formally register for the subsidised lifeline tariff — protected status alone doesn't enrol you.",
    seeAlso: { label: "Eligibility & how to register", path: "/cross-subsidy-program" },
  },
  {
    slug: "enc-service",
    term: "ENC Service",
    alsoKnownAs: ["Electronic New Connection"],
    category: "connections",
    definition: "The online system (enc.pitc.com.pk) for applying for a new connection, tracking an application, and paying a demand notice, across all 11 DISCOs.",
    seeAlso: { label: "ENC services directory", path: "/enc-services" },
  },
  {
    slug: "net-metering",
    term: "Net Metering",
    category: "connections",
    definition: "NEPRA's scheme letting rooftop solar owners export surplus generation to the grid, offsetting import units on the bill via a bidirectional meter.",
    seeAlso: { label: "Net metering explained in full", path: "/guides/solar/nepra-net-metering-overview" },
  },

  /* ── Payment methods ─────────────────────────────────────────────── */
  {
    slug: "jazzcash",
    term: "JazzCash",
    category: "payment",
    definition: "Mobile wallet app for bill payment by reference number, also reachable via *786# without a smartphone.",
    seeAlso: { label: "Full JazzCash payment guide", path: "/pay/jazzcash" },
  },
  {
    slug: "easypaisa",
    term: "Easypaisa",
    category: "payment",
    definition: "Mobile payment service for bill payment by reference number, also reachable via *786#.",
    seeAlso: { label: "Full Easypaisa payment guide", path: "/pay/easypaisa" },
  },
  {
    slug: "1link",
    term: "1Link",
    category: "payment",
    definition: "Pakistan's interbank network — enables bill payment through ATMs and internet banking nationwide.",
    seeAlso: { label: "ATM & bank app payment guide", path: "/pay/1link" },
  },
  {
    slug: "nayapay",
    term: "NayaPay",
    category: "payment",
    definition: "A digital wallet that supports DISCO bill payment by reference number, alongside JazzCash and Easypaisa.",
    seeAlso: { label: "All payment methods", path: "/pay" },
  },
  {
    slug: "sadapay",
    term: "SadaPay",
    category: "payment",
    definition: "A digital wallet with bill-payment support for Pakistani utility bills, including electricity.",
    seeAlso: { label: "All payment methods", path: "/pay" },
  },

  /* ── Other utilities ──────────────────────────────────────────────── */
  {
    slug: "sngpl",
    term: "SNGPL",
    alsoKnownAs: ["Sui Northern Gas Pipelines"],
    category: "utilities",
    definition: "The gas utility serving Punjab and KPK. Bills use an 11-digit consumer number, distinct from an electricity reference number.",
    seeAlso: { label: "Check an SNGPL bill", path: "/sngpl-bill-check" },
  },
  {
    slug: "ssgc",
    term: "SSGC",
    alsoKnownAs: ["Sui Southern Gas Company"],
    category: "utilities",
    definition: "The gas utility serving Sindh and Balochistan, including Karachi. Not currently checkable on CheckBills.net — use ssgc.com.pk.",
  },
  {
    slug: "wasa",
    term: "WASA",
    alsoKnownAs: ["Water and Sanitation Agency"],
    category: "utilities",
    definition: "The provincial water utility covering major Punjab cities — Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala each have their own WASA.",
    seeAlso: { label: "Check a WASA water bill", path: "/water-bill-check" },
  },
  {
    slug: "kwsb",
    term: "KWSB",
    alsoKnownAs: ["Karachi Water and Sewerage Board"],
    category: "utilities",
    definition: "Karachi's water and sewerage utility — the equivalent of WASA for Karachi specifically.",
    seeAlso: { label: "Check a KWSB water bill", path: "/water-bill-check/kwsb-karachi" },
  },
  {
    slug: "ptcl",
    term: "PTCL",
    category: "utilities",
    definition: "Pakistan's largest ISP, with nationwide DSL, fibre and EVO coverage.",
    seeAlso: { label: "Check a PTCL bill", path: "/internet-bill-check/ptcl" },
  },
  {
    slug: "nayatel",
    term: "Nayatel",
    category: "utilities",
    definition: "A fibre-to-the-home ISP covering Islamabad, Rawalpindi, Faisalabad and other cities.",
    seeAlso: { label: "Check a Nayatel bill", path: "/internet-bill-check/nayatel" },
  },
  {
    slug: "stormfiber",
    term: "StormFiber",
    category: "utilities",
    definition: "A fibre ISP operating in Karachi, Lahore, Islamabad, Faisalabad and other major cities.",
    seeAlso: { label: "Check a StormFiber bill", path: "/internet-bill-check/stormfiber" },
  },
];

export function getReferenceTermsByCategory(category: ReferenceTerm["category"]): ReferenceTerm[] {
  return REFERENCE_DESK_TERMS.filter((t) => t.category === category);
}
