/**
 * Site-wide entity graph for AEO / GEO / Knowledge Graph optimization.
 *
 * Every named entity the site covers is defined here with:
 *   - schema.org type
 *   - canonical name + alternateNames + acronyms + Urdu transliterations
 *   - description (AI-extractable definition sentence)
 *   - sameAs links (Wikipedia, Wikidata, official URLs)
 *   - parent / related entity ids
 *
 * Consumers:
 *   - OrganizationJsonLd  → knowsAbout list, sameAs
 *   - BlogArticleJsonLd   → mentions array
 *   - WebSiteJsonLd       → hasPart, about
 *   - llms.txt            → entity relationship section
 *   - DiscoJsonLd         → already uses topicalAuthority; this extends coverage
 */

export type EntityId =
  /* ── Infrastructure ── */
  | "pitc" | "nepra" | "wapda" | "cppa" | "k-electric" | "sngpl" | "ssgc" | "pmdu"
  /* ── DISCOs ── */
  | "lesco" | "gepco" | "fesco" | "iesco" | "mepco" | "pesco" | "hazeco"
  | "hesco" | "sepco" | "qesco" | "tesco"
  /* ── Payment providers ── */
  | "jazzcash" | "easypaisa" | "nayapay" | "sadapay" | "1link"
  /* ── Tariff & bill concepts ── */
  | "fpa" | "trs" | "gst-electricity" | "tv-fee" | "slab-rates" | "lps"
  | "protected-consumer" | "unprotected-consumer" | "tou-meter"
  | "net-metering" | "duplicate-bill" | "reference-number" | "meter-rent"
  /* ── Programs & services ── */
  | "css-program" | "enc-service"
  /* ── Topic hubs ── */
  | "electricity-tariff" | "solar-power-pakistan";

export type SchemaType =
  | "Organization" | "GovernmentOrganization" | "Corporation" | "FinancialService"
  | "DefinedTerm" | "Service" | "GovernmentService" | "SoftwareApplication"
  | "Thing";

export type EntityDef = {
  id: EntityId;
  type: SchemaType | SchemaType[];
  name: string;
  alternateName: string[];
  description: string;
  url?: string;
  sameAs?: string[];
  parentId?: EntityId;
  relatedIds?: EntityId[];
  /** Human-readable topic string for Organization.knowsAbout */
  knowsAboutLabel: string;
};

const ENTITIES: Record<EntityId, EntityDef> = {
  /* ── Infrastructure ─────────────────────────────────────────────────── */
  pitc: {
    id: "pitc",
    type: "GovernmentOrganization",
    name: "Power Information Technology Company",
    alternateName: ["PITC", "bill.pitc.com.pk"],
    description:
      "PITC (Power Information Technology Company) is the Pakistani government body that hosts bill.pitc.com.pk — the official centralized billing portal used by all 11 electricity distribution companies (DISCOs) to generate and display duplicate bills.",
    url: "https://bill.pitc.com.pk/",
    sameAs: [
      "https://en.wikipedia.org/wiki/Power_Information_Technology_Company",
      "https://www.pitc.com.pk/",
    ],
    knowsAboutLabel: "PITC billing portal (bill.pitc.com.pk)",
  },
  nepra: {
    id: "nepra",
    type: "GovernmentOrganization",
    name: "National Electric Power Regulatory Authority",
    alternateName: ["NEPRA"],
    description:
      "NEPRA is the independent regulator for Pakistan's electricity sector. It sets and reviews electricity tariffs — including slab rates, FPA, TRS, and surcharges — that appear on every consumer's monthly bill.",
    url: "https://nepra.org.pk/",
    sameAs: [
      "https://en.wikipedia.org/wiki/National_Electric_Power_Regulatory_Authority",
      "https://www.wikidata.org/wiki/Q7014041",
    ],
    knowsAboutLabel: "NEPRA electricity tariff regulation in Pakistan",
  },
  wapda: {
    id: "wapda",
    type: "GovernmentOrganization",
    name: "Water and Power Development Authority",
    alternateName: ["WAPDA", "WAPDA bill"],
    description:
      "WAPDA (Water and Power Development Authority) is the parent government body overseeing Pakistan's electricity and water infrastructure. Consumers often say 'WAPDA bill' to mean their electricity bill, though the actual bill is issued by their regional DISCO.",
    url: "https://www.wapda.gov.pk/",
    sameAs: [
      "https://en.wikipedia.org/wiki/Water_and_Power_Development_Authority",
      "https://www.wikidata.org/wiki/Q1536380",
    ],
    knowsAboutLabel: "WAPDA and Pakistan electricity sector structure",
  },
  cppa: {
    id: "cppa",
    type: "GovernmentOrganization",
    name: "Central Power Purchasing Agency",
    alternateName: ["CPPA", "CPPA-G", "Central Power Purchasing Agency – Guaranteed"],
    description:
      "CPPA-G (Central Power Purchasing Agency – Guaranteed) is the wholesale electricity buyer that purchases power from generation companies and sells it to DISCOs. Its costs influence the FPA and tariff adjustments visible on consumer bills.",
    url: "https://www.cppa.gov.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Central_Power_Purchasing_Agency"],
    knowsAboutLabel: "CPPA power purchasing and impact on electricity tariffs",
  },
  "k-electric": {
    id: "k-electric",
    type: "Corporation",
    name: "K-Electric",
    alternateName: ["KE", "KESC", "Karachi Electric Supply Company", "K-Electric Limited"],
    description:
      "K-Electric (formerly KESC) is Pakistan's only private fully integrated power utility, serving Karachi, Hub (Lasbela), and parts of Sindh and Balochistan. K-Electric uses its own billing portal at ke.com.pk with a 13-digit consumer number — it is NOT part of the PITC system and cannot be checked on CheckBills.net.",
    url: "https://ke.com.pk/",
    sameAs: [
      "https://en.wikipedia.org/wiki/K-Electric",
      "https://www.wikidata.org/wiki/Q6336716",
    ],
    knowsAboutLabel: "K-Electric (KE) billing and Karachi electricity",
  },
  sngpl: {
    id: "sngpl",
    type: "Corporation",
    name: "Sui Northern Gas Pipelines Limited",
    alternateName: ["SNGPL", "Sui Northern", "sui gas", "SNGPL bill"],
    description:
      "SNGPL (Sui Northern Gas Pipelines Limited) distributes natural gas across Punjab and Khyber Pakhtunkhwa. Consumers use an 11-digit consumer number to check their gas bill online.",
    url: "https://www.sngpl.com.pk/",
    sameAs: [
      "https://en.wikipedia.org/wiki/Sui_Northern_Gas_Pipelines_Limited",
      "https://www.wikidata.org/wiki/Q7641060",
    ],
    knowsAboutLabel: "SNGPL gas bill check and consumer numbers",
  },
  ssgc: {
    id: "ssgc",
    type: "Corporation",
    name: "Sui Southern Gas Company",
    alternateName: ["SSGC", "Sui Southern", "SSGC bill"],
    description:
      "SSGC (Sui Southern Gas Company) distributes natural gas across Sindh and Balochistan. Consumers in these provinces use SSGC's portal to check their gas bills.",
    url: "https://www.ssgc.com.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Sui_Southern_Gas_Company"],
    knowsAboutLabel: "SSGC gas bill check for Sindh and Balochistan",
  },
  pmdu: {
    id: "pmdu",
    type: "GovernmentOrganization",
    name: "Power Management & Development Unit",
    alternateName: ["PMDU"],
    description:
      "PMDU (Power Management & Development Unit) is the government body in Pakistan that handles consumer electricity complaints escalated above the DISCO level.",
    knowsAboutLabel: "PMDU electricity complaint escalation in Pakistan",
  },

  /* ── DISCOs ─────────────────────────────────────────────────────────── */
  lesco: {
    id: "lesco",
    type: "GovernmentOrganization",
    name: "Lahore Electric Supply Company",
    alternateName: ["LESCO", "lesco bill", "bijli bill lahore"],
    description: "LESCO is the distribution company serving Lahore, Kasur, Sheikhupura, Nankana Sahib, and Okara in Punjab, Pakistan.",
    url: "https://www.lesco.gov.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Lahore_Electric_Supply_Company"],
    parentId: "wapda",
    knowsAboutLabel: "LESCO electricity billing for Lahore and central Punjab",
  },
  gepco: {
    id: "gepco",
    type: "GovernmentOrganization",
    name: "Gujranwala Electric Power Company",
    alternateName: ["GEPCO", "gepco bill", "bijli bill gujranwala"],
    description: "GEPCO serves Gujranwala, Sialkot, Gujrat, Hafizabad, Narowal, and Mandi Bahauddin in Punjab, Pakistan.",
    url: "https://www.gepco.com.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Gujranwala_Electric_Power_Company"],
    parentId: "wapda",
    knowsAboutLabel: "GEPCO electricity billing for Gujranwala division",
  },
  fesco: {
    id: "fesco",
    type: "GovernmentOrganization",
    name: "Faisalabad Electric Supply Company",
    alternateName: ["FESCO", "fesco bill", "bijli bill faisalabad"],
    description: "FESCO serves Faisalabad, Sargodha, Jhang, Toba Tek Singh, Chiniot, and Khushab in Punjab, Pakistan.",
    url: "https://www.fesco.com.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Faisalabad_Electric_Supply_Company"],
    parentId: "wapda",
    knowsAboutLabel: "FESCO electricity billing for Faisalabad division",
  },
  iesco: {
    id: "iesco",
    type: "GovernmentOrganization",
    name: "Islamabad Electric Supply Company",
    alternateName: ["IESCO", "iesco bill", "bijli bill islamabad", "bijli bill rawalpindi"],
    description: "IESCO serves Islamabad, Rawalpindi, Attock, Chakwal, and Jhelum in the Federal Capital Territory and Punjab, Pakistan.",
    url: "https://iesco.com.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Islamabad_Electric_Supply_Company"],
    parentId: "wapda",
    knowsAboutLabel: "IESCO electricity billing for Islamabad and Rawalpindi",
  },
  mepco: {
    id: "mepco",
    type: "GovernmentOrganization",
    name: "Multan Electric Power Company",
    alternateName: ["MEPCO", "mepco bill", "bijli bill multan", "bijli bill bahawalpur"],
    description: "MEPCO serves Multan, Bahawalpur, Dera Ghazi Khan, Sahiwal, Vehari, Lodhran, Khanewal, Muzaffargarh, Rahim Yar Khan, and Bahawalnagar in south Punjab, Pakistan.",
    url: "https://www.mepco.com.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Multan_Electric_Power_Company"],
    parentId: "wapda",
    knowsAboutLabel: "MEPCO electricity billing for South Punjab",
  },
  pesco: {
    id: "pesco",
    type: "GovernmentOrganization",
    name: "Peshawar Electric Supply Company",
    alternateName: ["PESCO", "pesco bill", "bijli bill peshawar", "bijli bill swat"],
    description: "PESCO serves Peshawar, Mardan, Swat, Dir, Charsadda, Nowshera, Kohat, Bannu, and Dera Ismail Khan in Khyber Pakhtunkhwa, Pakistan.",
    url: "https://www.pesco.gov.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Peshawar_Electric_Supply_Company"],
    parentId: "wapda",
    knowsAboutLabel: "PESCO electricity billing for Khyber Pakhtunkhwa",
  },
  hazeco: {
    id: "hazeco",
    type: "GovernmentOrganization",
    name: "Hazara Electric Supply Company",
    alternateName: ["HAZECO", "hazeco bill", "bijli bill abbottabad", "bijli bill mansehra"],
    description: "HAZECO serves Abbottabad, Mansehra, Haripur, Battagram, and Kohistan in the Hazara division of Khyber Pakhtunkhwa, Pakistan.",
    sameAs: ["https://en.wikipedia.org/wiki/Hazara_Electric_Supply_Company"],
    parentId: "wapda",
    knowsAboutLabel: "HAZECO electricity billing for Hazara division KPK",
  },
  hesco: {
    id: "hesco",
    type: "GovernmentOrganization",
    name: "Hyderabad Electric Supply Company",
    alternateName: ["HESCO", "hesco bill", "bijli bill hyderabad"],
    description: "HESCO serves Hyderabad, Badin, Mirpurkhas, Nawabshah, Sanghar, and Tharparkar in Sindh, Pakistan.",
    url: "https://www.hesco.gov.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Hyderabad_Electric_Supply_Company"],
    parentId: "wapda",
    knowsAboutLabel: "HESCO electricity billing for Hyderabad division Sindh",
  },
  sepco: {
    id: "sepco",
    type: "GovernmentOrganization",
    name: "Sukkur Electric Power Company",
    alternateName: ["SEPCO", "sepco bill", "bijli bill sukkur", "bijli bill larkana"],
    description: "SEPCO serves Sukkur, Larkana, Khairpur, Shikarpur, Kambar, Jacobabad, and Kashmore in upper Sindh, Pakistan.",
    url: "https://www.sepco.com.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Sukkur_Electric_Power_Company"],
    parentId: "wapda",
    knowsAboutLabel: "SEPCO electricity billing for upper Sindh",
  },
  qesco: {
    id: "qesco",
    type: "GovernmentOrganization",
    name: "Quetta Electric Supply Company",
    alternateName: ["QESCO", "qesco bill", "bijli bill quetta", "bijli bill gwadar"],
    description: "QESCO serves Quetta, Turbat, Khuzdar, Gwadar, Chaman, Loralai, and Zhob across Balochistan, Pakistan.",
    url: "https://www.qesco.com.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Quetta_Electric_Supply_Company"],
    parentId: "wapda",
    knowsAboutLabel: "QESCO electricity billing for Balochistan",
  },
  tesco: {
    id: "tesco",
    type: "GovernmentOrganization",
    name: "Tribal Electric Supply Company",
    alternateName: ["TESCO", "tesco bill", "bijli bill tribal areas", "bijli bill waziristan"],
    description: "TESCO serves the former FATA tribal districts — Khyber, Kurram, Orakzai, North and South Waziristan, Bajaur, and Mohmand — now merged into Khyber Pakhtunkhwa, Pakistan.",
    sameAs: ["https://en.wikipedia.org/wiki/Tribal_Electric_Supply_Company"],
    parentId: "wapda",
    knowsAboutLabel: "TESCO electricity billing for merged tribal districts KPK",
  },

  /* ── Payment providers ──────────────────────────────────────────────── */
  jazzcash: {
    id: "jazzcash",
    type: "FinancialService",
    name: "JazzCash",
    alternateName: ["Jazz Cash", "Warid Pay", "بجلی بل جاز کیش"],
    description:
      "JazzCash is Pakistan's leading mobile financial service (MFS) provider by Jazz / Veon, used by millions to pay utility bills, transfer money, and top up mobile credit. Electricity bills are paid by entering the reference number in the JazzCash app or dialing *786#.",
    url: "https://www.jazzcash.com.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/JazzCash"],
    knowsAboutLabel: "JazzCash mobile bill payment in Pakistan",
  },
  easypaisa: {
    id: "easypaisa",
    type: "FinancialService",
    name: "Easypaisa",
    alternateName: ["Easy Paisa", "ایزی پیسہ"],
    description:
      "Easypaisa is a mobile money service by Telenor Microfinance Bank Pakistan, widely used for utility bill payments, mobile top-up, and money transfers. Electricity bills are paid using the reference number in the app or via USSD.",
    url: "https://www.easypaisa.com.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/Easypaisa"],
    knowsAboutLabel: "Easypaisa mobile bill payment in Pakistan",
  },
  nayapay: {
    id: "nayapay",
    type: "FinancialService",
    name: "NayaPay",
    alternateName: ["Naya Pay"],
    description: "NayaPay is a digital payment app in Pakistan allowing consumers to pay utility bills, transfer money, and manage expenses.",
    url: "https://www.nayapay.com/",
    knowsAboutLabel: "NayaPay digital payment for bills",
  },
  sadapay: {
    id: "sadapay",
    type: "FinancialService",
    name: "SadaPay",
    alternateName: ["Sada Pay"],
    description: "SadaPay is a Pakistani neobank and digital payment platform that supports utility bill payments using reference numbers.",
    url: "https://sadapay.pk/",
    knowsAboutLabel: "SadaPay digital payments in Pakistan",
  },
  "1link": {
    id: "1link",
    type: "FinancialService",
    name: "1Link",
    alternateName: ["1-Link", "One Link", "IBFT"],
    description:
      "1Link is Pakistan's national payment switching network connecting banks for ATM bill payment, inter-bank fund transfers (IBFT), and online utility bill payments via almost all Pakistani bank apps.",
    url: "https://www.1link.net.pk/",
    sameAs: ["https://en.wikipedia.org/wiki/1Link_(Pakistan)"],
    knowsAboutLabel: "1Link bank switching and ATM bill payment in Pakistan",
  },

  /* ── Tariff concepts ────────────────────────────────────────────────── */
  fpa: {
    id: "fpa",
    type: "DefinedTerm",
    name: "Fuel Price Adjustment",
    alternateName: ["FPA", "FCA", "Fuel Charge Adjustment", "fuel adjustment charge"],
    description:
      "FPA (Fuel Price Adjustment) is a monthly variable surcharge or subsidy on Pakistan electricity bills that reflects changes in generation fuel costs (furnace oil, coal, LNG). NEPRA determines FPA each month — it is the primary reason bills change even when consumption stays the same.",
    sameAs: ["https://nepra.org.pk/"],
    knowsAboutLabel: "FPA (Fuel Price Adjustment) on Pakistan electricity bills",
  },
  trs: {
    id: "trs",
    type: "DefinedTerm",
    name: "Tariff Rationalization Surcharge",
    alternateName: ["TRS", "TR surcharge"],
    description:
      "TRS (Tariff Rationalization Surcharge) is a fixed government levy added to electricity bills in Pakistan to balance the uniform national power rate across regions with different generation costs.",
    knowsAboutLabel: "TRS (Tariff Rationalization Surcharge) on Pakistan electricity bills",
  },
  "gst-electricity": {
    id: "gst-electricity",
    type: "DefinedTerm",
    name: "General Sales Tax on electricity",
    alternateName: ["GST", "electricity GST", "bijli par GST"],
    description:
      "Pakistan electricity bills include General Sales Tax (GST) calculated as a percentage of the energy charge. It is a government-mandated tax appearing as a line item on every DISCO bill.",
    knowsAboutLabel: "GST (General Sales Tax) on Pakistan electricity bills",
  },
  "tv-fee": {
    id: "tv-fee",
    type: "DefinedTerm",
    name: "TV licence fee",
    alternateName: ["TV fee", "PTV fee", "television fee"],
    description:
      "A flat monthly levy (PKR 35) added to all residential electricity bills in Pakistan to fund the public broadcaster PTV (Pakistan Television Corporation). It appears as a standard line item regardless of units consumed.",
    knowsAboutLabel: "PTV TV fee on Pakistan electricity bills",
  },
  "slab-rates": {
    id: "slab-rates",
    type: "DefinedTerm",
    name: "Electricity tariff slabs",
    alternateName: ["slab rate", "tariff slabs", "tiered pricing", "unit slabs"],
    description:
      "Pakistan electricity is billed in consumption tiers called slabs. As monthly kilowatt-hours (kWh) increase, the rate per unit rises in steps. Domestic slabs: 0–50, 51–100, 101–200, 201–300, 301–500, 501–700, 700+ units. Protected consumers (≤200 units/month) qualify for subsidized slab rates.",
    sameAs: ["https://nepra.org.pk/"],
    knowsAboutLabel: "Pakistan electricity tariff slab rates and tiered pricing",
  },
  lps: {
    id: "lps",
    type: "DefinedTerm",
    name: "Late Payment Surcharge",
    alternateName: ["LPS", "late payment fee", "default surcharge"],
    description:
      "LPS (Late Payment Surcharge) is a penalty added to Pakistan electricity bills when payment is not made by the due date. Bills show both the amount-due (within grace) and the amount-after-due-date (with LPS).",
    knowsAboutLabel: "LPS late payment surcharge on Pakistan electricity bills",
  },
  "protected-consumer": {
    id: "protected-consumer",
    type: "DefinedTerm",
    name: "Protected electricity consumer",
    alternateName: ["protected consumer", "protected tariff", "lifeline consumer", "subsidized consumer"],
    description:
      "A protected consumer in Pakistan is a residential electricity user consuming 200 units (kWh) or fewer per month. Protected consumers qualify for subsidized slab rates under NEPRA's tariff policy, paying significantly less per unit than unprotected consumers.",
    sameAs: ["https://nepra.org.pk/"],
    knowsAboutLabel: "Protected consumer tariff (≤200 units/month) in Pakistan",
  },
  "unprotected-consumer": {
    id: "unprotected-consumer",
    type: "DefinedTerm",
    name: "Unprotected electricity consumer",
    alternateName: ["unprotected consumer", "unprotected tariff"],
    description:
      "An unprotected consumer in Pakistan is a residential electricity user consuming more than 200 units per month. They are billed at the full non-subsidized slab rate, which is substantially higher per unit than the protected tariff.",
    knowsAboutLabel: "Unprotected consumer tariff (>200 units) in Pakistan",
  },
  "tou-meter": {
    id: "tou-meter",
    type: "DefinedTerm",
    name: "Time-of-Use meter",
    alternateName: ["TOU meter", "TOU metering", "smart meter", "digital meter", "peak/off-peak meter"],
    description:
      "A TOU (Time-of-Use) meter records electricity consumption separately during peak hours and off-peak hours. In Pakistan, peak hours are typically 7 PM to 11 PM when rates are highest. Shifting heavy appliances to off-peak periods reduces bills for TOU consumers.",
    knowsAboutLabel: "TOU meters and peak/off-peak electricity pricing in Pakistan",
  },
  "net-metering": {
    id: "net-metering",
    type: "DefinedTerm",
    name: "Net metering",
    alternateName: ["net metering", "solar net metering", "bidirectional meter", "green meter"],
    description:
      "Net metering in Pakistan allows rooftop solar PV system owners to export surplus electricity back to the DISCO grid and offset their import consumption. NEPRA licenses net-metering installations; qualifying systems receive a green (bidirectional) meter.",
    sameAs: ["https://nepra.org.pk/"],
    knowsAboutLabel: "NEPRA net metering for solar power in Pakistan",
  },
  "duplicate-bill": {
    id: "duplicate-bill",
    type: "DefinedTerm",
    name: "Duplicate electricity bill",
    alternateName: ["duplicate bill", "web bill", "online bill copy", "bijli ka duplicate bill"],
    description:
      'A duplicate electricity bill is an official reprint of the current monthly bill generated via the PITC portal. "Duplicate" means an official copy — not a fake. It carries the same line items, amount, and due date as the original paper bill.',
    knowsAboutLabel: "Duplicate electricity bill online in Pakistan",
  },
  "reference-number": {
    id: "reference-number",
    type: "DefinedTerm",
    name: "Electricity reference number",
    alternateName: ["reference number", "consumer reference", "account number", "ref no", "reference no"],
    description:
      "The reference number is the 10–14 digit numeric identifier printed at the top of every Pakistan DISCO electricity bill. It uniquely identifies a meter connection and is required to look up a duplicate bill online via PITC.",
    knowsAboutLabel: "Electricity reference number (10–14 digits) for bill lookup in Pakistan",
  },
  "meter-rent": {
    id: "meter-rent",
    type: "DefinedTerm",
    name: "Meter rent",
    alternateName: ["meter rent", "rent of meter", "meter charges"],
    description:
      "Meter rent is a recurring monthly charge on Pakistan electricity bills for the physical electricity meter installation, where applicable. It appears as a separate line item alongside energy and tax charges.",
    knowsAboutLabel: "Meter rent on Pakistan electricity bills",
  },

  /* ── Programs & services ────────────────────────────────────────────── */
  "css-program": {
    id: "css-program",
    type: "GovernmentService",
    name: "Cross Subsidy Scheme",
    alternateName: ["CSS", "Cross Subsidy Program", "PITC CSS", "css.pitc.com.pk"],
    description:
      "The Cross Subsidy Scheme (CSS) is a Pakistan government program managed through css.pitc.com.pk that subsidizes electricity costs for protected consumers (≤200 units/month). Eligible consumers register once and receive subsidized tariff rates on their DISCO bills.",
    url: "https://css.pitc.com.pk/",
    parentId: "pitc",
    knowsAboutLabel: "Cross Subsidy Scheme (CSS) for Pakistan electricity subsidy registration",
  },
  "enc-service": {
    id: "enc-service",
    type: "GovernmentService",
    name: "Electronic New Connection",
    alternateName: ["ENC", "new connection", "electricity connection application"],
    description:
      "ENC (Electronic New Connection) is the digital system through PITC for applying for a new electricity connection, tracking application status, and paying demand notices online — eliminating in-person visits to DISCO offices.",
    url: "https://enc.pitc.com.pk/",
    parentId: "pitc",
    knowsAboutLabel: "ENC (Electronic New Connection) application via PITC",
  },

  /* ── Topic hubs ──────────────────────────────────────────────────────── */
  "electricity-tariff": {
    id: "electricity-tariff",
    type: "Thing",
    name: "Pakistan electricity tariff",
    alternateName: ["electricity tariff Pakistan", "bijli ka rate", "unit rate electricity", "NEPRA tariff"],
    description:
      "The Pakistan electricity tariff is the rate structure set by NEPRA that determines how much consumers pay per kilowatt-hour, including slab-based domestic rates, commercial rates, industrial rates, FPA adjustments, and surcharges.",
    sameAs: ["https://nepra.org.pk/"],
    relatedIds: ["slab-rates", "fpa", "trs", "nepra"],
    knowsAboutLabel: "Pakistan electricity tariff structure and NEPRA rate-setting",
  },
  "solar-power-pakistan": {
    id: "solar-power-pakistan",
    type: "Thing",
    name: "Solar power in Pakistan",
    alternateName: ["solar panels Pakistan", "solar plates", "rooftop solar Pakistan", "residential solar"],
    description:
      "Residential and commercial solar power adoption in Pakistan, covering rooftop PV system installation, NEPRA net-metering licensing, solar inverter types, payback calculations, and how solar generation offsets DISCO electricity bills.",
    sameAs: ["https://nepra.org.pk/"],
    relatedIds: ["net-metering", "nepra"],
    knowsAboutLabel: "Rooftop solar power and net metering in Pakistan",
  },
};

/** All entity definitions. */
export const ENTITY_GRAPH = ENTITIES;

/** Get one entity definition (returns undefined if not found). */
export function getEntity(id: EntityId): EntityDef | undefined {
  return ENTITIES[id];
}

/**
 * Build a schema.org `mentions` array from entity ids.
 * Usable in Article.mentions, WebPage.mentions, etc.
 */
export function buildMentions(ids: EntityId[]): Record<string, string>[] {
  return ids.flatMap((id) => {
    const e = ENTITIES[id];
    if (!e) return [];
    const obj: Record<string, string> = {
      "@type": Array.isArray(e.type) ? e.type[0] : e.type,
      name: e.name,
    };
    if (e.url) obj.url = e.url;
    if (e.sameAs?.[0]) obj.sameAs = e.sameAs[0];
    return [obj];
  });
}

/**
 * Build the extended `knowsAbout` list for Organization schema.
 * Merges core topics from topicalAuthority + all entity labels here.
 */
export function extendedKnowsAboutList(): string[] {
  return Object.values(ENTITIES).map((e) => e.knowsAboutLabel);
}

/**
 * Entity relationship description for llms.txt / structured context.
 * Returns a plain-text paragraph explaining how entities connect.
 */
export function entityRelationshipSummary(): string {
  return `## Entity Relationship Graph

**CheckBills.net** is an independent consumer tool (Organization) that:
- Fetches data from **PITC** (Power Information Technology Company, bill.pitc.com.pk)
- Covers all 11 **DISCOs** (distribution companies) regulated by **NEPRA** and owned by **WAPDA**
- Also covers **SNGPL** gas bills (Punjab + KPK) and guides on **SSGC** (Sindh + Balochistan)
- NOT affiliated with **K-Electric** (Karachi, uses ke.com.pk separately)

**DISCOs → WAPDA (parent) → NEPRA (regulator) → PITC (billing platform)**

Key tariff concepts: **FPA** (monthly fuel surcharge) · **TRS** (rationalization surcharge) · **GST** · **TV fee** · **Slab rates** (tiered pricing) · **LPS** (late payment surcharge)

Consumer programs: **CSS** (Cross Subsidy Scheme at css.pitc.com.pk) · **ENC** (new connection via enc.pitc.com.pk)

Payment channels: **JazzCash** · **Easypaisa** · **NayaPay** · **SadaPay** · **1Link** (bank ATMs/apps)`;
}

/** All DISCO entity ids in order. */
export const DISCO_ENTITY_IDS: EntityId[] = [
  "lesco", "gepco", "fesco", "iesco", "mepco",
  "pesco", "hazeco", "hesco", "sepco", "qesco", "tesco",
];

/** All payment entity ids. */
export const PAYMENT_ENTITY_IDS: EntityId[] = [
  "jazzcash", "easypaisa", "nayapay", "sadapay", "1link",
];

/** All tariff concept entity ids. */
export const TARIFF_CONCEPT_IDS: EntityId[] = [
  "fpa", "trs", "gst-electricity", "tv-fee", "slab-rates", "lps",
  "protected-consumer", "unprotected-consumer", "tou-meter", "meter-rent",
];

/** Flat array of all entity definitions — used by JSON API routes. */
export const ENTITIES_PUBLIC: EntityDef[] = Object.values(ENTITIES);
