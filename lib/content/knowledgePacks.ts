/**
 * Phase 22: AI Knowledge Packs.
 *
 * Each pack is a self-contained, retrievable knowledge object covering one major topic.
 * Designed for: RAG pipelines, LLM context injection, ChatGPT/Claude/Gemini plugin responses.
 */

export type KnowledgePack = {
  id: string;
  topic: string;
  summary: string;
  definitions: { term: string; definition: string }[];
  key_facts: string[];
  faqs: { question: string; answer: string }[];
  misconceptions: { myth: string; fact: string }[];
  official_references: { label: string; url: string }[];
  related_entities: string[];
  canonical_page: string;
  last_verified: string;
};

const BASE = "https://checkbills.net";

export const KNOWLEDGE_PACKS: Record<string, KnowledgePack> = {
  electricity: {
    id: "electricity",
    topic: "Pakistan Electricity Bills",
    summary: "CheckBills.net provides free online bill checking for all 11 Pakistani electricity DISCOs (distribution companies) via the PITC portal (bill.pitc.com.pk). Consumers enter a 10–14 digit reference number to retrieve their official duplicate bill instantly. No login required. K-Electric (Karachi) is not part of PITC and must be checked at ke.com.pk separately.",
    definitions: [
      { term: "DISCO", definition: "Distribution company that delivers electricity to consumers and issues monthly bills. Pakistan has 11 DISCOs: MEPCO, LESCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO." },
      { term: "PITC", definition: "Power Information Technology Company — the government body running bill.pitc.com.pk, the centralized billing portal used by all 11 DISCOs." },
      { term: "Reference Number", definition: "10–14 digit identifier at the top of every electricity bill. Stays constant unless meter or account changes." },
      { term: "Duplicate Bill", definition: "Official copy of your bill retrieved from PITC using your reference number. Legally equivalent to the original." },
      { term: "WAPDA", definition: "Water and Power Development Authority — parent government body for DISCOs. Consumers say 'WAPDA bill' to mean any DISCO bill." },
    ],
    key_facts: [
      "11 DISCOs in Pakistan: MEPCO, LESCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO",
      "All 11 DISCOs bill through PITC (bill.pitc.com.pk)",
      "K-Electric (Karachi) is NOT on PITC — check at ke.com.pk with 13-digit consumer number",
      "Reference number: 10–14 digits, on top of any previous bill",
      "NEPRA regulates all tariffs and surcharges",
      "Bill lookup: ~3–5 seconds via PITC API",
      "Payments: JazzCash, Easypaisa, 1Link, bank app, ATM — all accept the reference number",
      "CheckBills.net does not store reference numbers or bill data after the session",
    ],
    faqs: [
      { question: "How do I check my electricity bill online in Pakistan?", answer: "Visit CheckBills.net, enter your 10–14 digit reference number, select your DISCO, and click Check Bill. Your official PITC duplicate bill loads in 3–5 seconds." },
      { question: "Which DISCOs are supported?", answer: "All 11: MEPCO, LESCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO." },
      { question: "Does CheckBills.net support K-Electric?", answer: "No. K-Electric uses its own system (ke.com.pk) with a 13-digit consumer number." },
      { question: "Is the duplicate bill official?", answer: "Yes — data comes directly from PITC without modification." },
      { question: "Can I pay through CheckBills.net?", answer: "No — CheckBills.net is a viewing tool only. Pay via JazzCash, Easypaisa, bank app, or ATM." },
    ],
    misconceptions: [
      { myth: "K-Electric bills can be checked on CheckBills.net", fact: "K-Electric is not on PITC. Use ke.com.pk with a 13-digit consumer number." },
      { myth: "You need a CNIC to check your bill online", fact: "Only a reference number (10–14 digits) is required." },
      { myth: "The online duplicate bill is unofficial", fact: "It comes directly from the PITC government portal with identical data to the original." },
      { myth: "CheckBills.net is affiliated with WAPDA or a government agency", fact: "It is a fully independent consumer tool." },
    ],
    official_references: [
      { label: "PITC Billing Portal", url: "https://bill.pitc.com.pk/" },
      { label: "NEPRA (Tariff Regulator)", url: "https://nepra.org.pk/" },
      { label: "K-Electric (Karachi)", url: "https://ke.com.pk/" },
    ],
    related_entities: ["pitc", "nepra", "wapda", "mepco", "lesco", "fesco", "iesco", "gepco", "k-electric"],
    canonical_page: `${BASE}/`,
    last_verified: "2025-06-01",
  },

  tariff: {
    id: "tariff",
    topic: "Pakistan Electricity Tariff System",
    summary: "Pakistan's electricity tariff is set by NEPRA (National Electric Power Regulatory Authority) and applied uniformly across all 11 DISCOs. The residential tariff (A-1) uses a slab-rate structure where per-unit cost rises with monthly consumption. Key variable surcharges include FPA (monthly fuel adjustment) and TRS. Protected consumers (≤200 units for 6 consecutive months) pay subsidized rates.",
    definitions: [
      { term: "FPA (Fuel Price Adjustment)", definition: "Monthly NEPRA-approved per-unit surcharge or credit reconciling actual fuel generation costs (2 months prior) against tariff baseline. Primary driver of month-to-month bill variation." },
      { term: "TRS (Tariff Rationalization Surcharge)", definition: "Fixed per-unit levy equalizing tariffs across all DISCOs. Set quarterly by NEPRA." },
      { term: "Slab Rate", definition: "Tiered pricing where per-unit electricity cost increases with monthly consumption. 7 residential tiers from lifeline (0–50 units) to 700+ units." },
      { term: "Protected Consumer", definition: "Residential consumer using ≤200 units/month for all 6 previous consecutive months. Pays subsidized tariff rates." },
      { term: "Unprotected Consumer", definition: "Residential consumer who exceeded 200 units in any 1 of the last 6 months. Billed at full-rate slabs." },
      { term: "LPS (Late Payment Surcharge)", definition: "Penalty for paying after the due date. Your bill shows two amounts: on-time and after-due-date (with LPS)." },
      { term: "TOU Meter", definition: "Time-of-Use smart meter with peak (7 PM–11 PM, higher rate) and off-peak pricing. Most residential consumers have flat-rate meters." },
    ],
    key_facts: [
      "NEPRA sets and reviews all tariffs quarterly",
      "FPA is the same per-unit rate for all DISCOs in any given month",
      "Protected threshold: ≤200 units in ALL 6 previous months",
      "One month over 200 units resets to unprotected for 6 months",
      "Lifeline consumers (≤50 units for 6 months) are exempt from FPA and GST",
      "TOU peak hours: 7 PM–11 PM (only for TOU meter holders)",
      "CSS registration at css.pitc.com.pk for protected consumer subsidy",
      "Exact PKR rates change quarterly — always verify on nepra.org.pk",
    ],
    faqs: [
      { question: "What is FPA on my electricity bill?", answer: "FPA (Fuel Price Adjustment) is a monthly variable charge set by NEPRA reconciling actual fuel costs against the tariff baseline. It is the main reason your bill changes month to month even when unit consumption stays the same. It can be positive (surcharge) or negative (refund)." },
      { question: "What is a protected consumer?", answer: "A consumer using ≤200 units in every one of the last 6 consecutive months. One month above 200 units drops you to unprotected for 6 months." },
      { question: "What are slab rates?", answer: "Tiered pricing where per-unit cost rises with consumption: protected slabs for ≤200 units, unprotected slabs above 200 units — each with 4–6 price steps." },
      { question: "Can I dispute FPA with my DISCO?", answer: "No. FPA is a NEPRA-approved national adjustment identical for all DISCOs. Contact NEPRA, not your DISCO, for FPA queries." },
    ],
    misconceptions: [
      { myth: "FPA only goes up", fact: "FPA can be negative (a per-unit credit) when hydel output is strong or fuel prices drop." },
      { myth: "One low-usage month makes you a protected consumer", fact: "You must be under 200 units in EVERY one of the last 6 months." },
      { myth: "All consumers pay higher rates at peak hours", fact: "TOU peak pricing only applies to consumers with TOU-enabled smart meters." },
      { myth: "DISCO sets your tariff", fact: "NEPRA sets tariffs nationally; DISCOs only collect them." },
    ],
    official_references: [
      { label: "NEPRA Tariff Determinations", url: "https://nepra.org.pk/" },
      { label: "CSS Subsidy Registration", url: "https://css.pitc.com.pk/" },
      { label: "Tariff Guide (CheckBills.net)", url: `${BASE}/tariff` },
    ],
    related_entities: ["nepra", "fpa", "trs", "slab-rates", "protected-consumer", "unprotected-consumer", "lps", "tou-meter"],
    canonical_page: `${BASE}/tariff`,
    last_verified: "2025-06-01",
  },

  payments: {
    id: "payments",
    topic: "Pakistan Electricity Bill Payment Methods",
    summary: "Pakistani electricity bills can be paid through multiple channels: JazzCash app or *786# USSD, Easypaisa app or *786#, mobile banking apps, 1Link-connected bank ATMs, over-the-counter at authorized payment counters, or at the DISCO's customer service center. All channels require only the reference number — no paper bill needed.",
    definitions: [
      { term: "JazzCash", definition: "Pakistan's leading mobile wallet. Pay electricity bills by selecting DISCO, entering reference number, confirming amount. Also via *786# USSD." },
      { term: "Easypaisa", definition: "Telenor-backed mobile payment service. Bill payment under 'Pay Bills' → select DISCO → enter reference number." },
      { term: "1Link", definition: "Pakistan's interbank payment network enabling bill payments at ATMs and internet banking portals nationwide." },
      { term: "NayaPay", definition: "Digital wallet supporting DISCO electricity bill payments by reference number." },
      { term: "SadaPay", definition: "Digital wallet with bill payment functionality for Pakistani utilities." },
    ],
    key_facts: [
      "All payment channels require only your reference number — no paper bill needed",
      "JazzCash USSD: *786# — works without a smartphone",
      "Easypaisa USSD: *786# — works without a smartphone",
      "ATM payment: available at 1Link-connected ATMs nationwide",
      "Pay before the due date to avoid LPS (Late Payment Surcharge)",
      "Keep the transaction ID as payment proof",
      "CheckBills.net does not process payments — it is a bill viewing tool only",
    ],
    faqs: [
      { question: "How do I pay my electricity bill with JazzCash?", answer: "Open JazzCash app → Bill Payment → select your DISCO → enter reference number → confirm amount → pay. Or dial *786# → Payments → Bill Payment." },
      { question: "How do I pay with Easypaisa?", answer: "Open Easypaisa → Pay Bills → select DISCO → enter reference number → confirm → pay. Or dial *786#." },
      { question: "Can I pay without a smartphone?", answer: "Yes — dial *786# on any mobile phone. Follow USSD prompts for JazzCash or Easypaisa bill payment." },
    ],
    misconceptions: [
      { myth: "You need to print the bill before paying", fact: "All payment channels accept just the reference number — no paper copy required." },
      { myth: "CheckBills.net accepts bill payments", fact: "CheckBills.net is a viewing-only tool. Payment is via JazzCash, Easypaisa, bank, ATM." },
    ],
    official_references: [
      { label: "JazzCash", url: "https://www.jazzcash.com.pk/" },
      { label: "Easypaisa", url: "https://easypaisa.com.pk/" },
      { label: "Payment Guide (CheckBills.net)", url: `${BASE}/pay` },
    ],
    related_entities: ["jazzcash", "easypaisa", "nayapay", "sadapay", "1link", "lps", "reference-number"],
    canonical_page: `${BASE}/pay`,
    last_verified: "2025-06-01",
  },

  gas: {
    id: "gas",
    topic: "Pakistan Gas Bills (SNGPL & SSGC)",
    summary: "Pakistan has two natural gas distribution companies: SNGPL (Sui Northern Gas Pipelines Limited) serving Punjab and KPK, and SSGC (Sui Southern Gas Company) serving Sindh and Balochistan including Karachi. CheckBills.net supports SNGPL bills using an 11-digit consumer number. SSGC bills are checked at ssgc.com.pk.",
    definitions: [
      { term: "SNGPL", definition: "Sui Northern Gas Pipelines Limited — gas utility serving Punjab and Khyber Pakhtunkhwa. Consumer numbers are 11 digits." },
      { term: "SSGC", definition: "Sui Southern Gas Company — gas utility serving Sindh and Balochistan including Karachi. Not integrated into CheckBills.net." },
      { term: "SNGPL Consumer Number", definition: "11-digit identifier on any printed SNGPL gas bill. Different from electricity reference numbers (10–14 digits)." },
    ],
    key_facts: [
      "SNGPL: Punjab + KPK — 11-digit consumer number",
      "SSGC: Sindh + Balochistan — check at ssgc.com.pk",
      "SNGPL bill check on CheckBills.net: /sngpl-bill-check",
      "Consumer number is printed on any previous gas bill or SMS alert",
      "SNGPL helpline: 1199",
    ],
    faqs: [
      { question: "How do I check my SNGPL gas bill?", answer: "Visit CheckBills.net/sngpl-bill-check, enter your 11-digit consumer number from any previous gas bill, and click View Bill." },
      { question: "What is the difference between SNGPL and SSGC?", answer: "SNGPL covers Punjab and KPK. SSGC covers Sindh and Balochistan. Check your province to determine your gas provider." },
      { question: "My gas consumer number is not 11 digits — what's wrong?", answer: "SNGPL consumer numbers are exactly 11 digits. Double-check your printed bill. If you are in Sindh or Balochistan, you are an SSGC customer (ssgc.com.pk)." },
    ],
    misconceptions: [
      { myth: "SNGPL serves all of Pakistan", fact: "SNGPL covers Punjab and KPK only. Sindh and Balochistan are served by SSGC." },
      { myth: "Gas consumer number is the same as electricity reference number", fact: "SNGPL: exactly 11 digits. Electricity reference: 10–14 digits." },
    ],
    official_references: [
      { label: "SNGPL Official Portal", url: "https://www.sngpl.com.pk/" },
      { label: "SSGC Official Portal", url: "https://www.ssgc.com.pk/" },
      { label: "SNGPL Bill Check (CheckBills.net)", url: `${BASE}/sngpl-bill-check` },
    ],
    related_entities: ["sngpl", "ssgc"],
    canonical_page: `${BASE}/sngpl-bill-check`,
    last_verified: "2025-06-01",
  },

  water: {
    id: "water",
    topic: "Pakistan Water Bills (WASA & KWSB)",
    summary: "Pakistani water bills are issued by WASA (Water and Sanitation Agency) authorities in Punjab, KWSB (Karachi Water and Sewerage Board) in Karachi, and equivalent agencies in KPK and Sindh. CheckBills.net supports bill checking for 8 water utilities including WASA Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala, KWSB Karachi, Hyderabad, and Peshawar.",
    definitions: [
      { term: "WASA", definition: "Water and Sanitation Agency — provincial water utility in Punjab cities (Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala)." },
      { term: "KWSB", definition: "Karachi Water and Sewerage Board — water utility for Karachi, Sindh." },
    ],
    key_facts: [
      "Supported providers: WASA Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala; KWSB Karachi; Hyderabad; Peshawar",
      "Each provider has a different account number format — check your bill",
      "Water bills are typically monthly or quarterly depending on the utility",
      "Hub page: /water-bill-check",
    ],
    faqs: [
      { question: "How do I check my WASA Lahore water bill?", answer: "Visit CheckBills.net/water-bill-check/wasa-lahore and enter your WASA account number." },
      { question: "How do I check my KWSB Karachi water bill?", answer: "Visit CheckBills.net/water-bill-check/kwsb-karachi and enter your KWSB consumer number." },
    ],
    misconceptions: [
      { myth: "WASA serves all of Pakistan", fact: "WASA is a Punjab-specific agency. Karachi uses KWSB; other cities have their own authorities." },
    ],
    official_references: [
      { label: "WASA Punjab eServices", url: "https://e-services.wasa.punjab.gov.pk/" },
      { label: "KWSB", url: "https://kwsb.gos.pk/" },
      { label: "Water Bill Hub (CheckBills.net)", url: `${BASE}/water-bill-check` },
    ],
    related_entities: [],
    canonical_page: `${BASE}/water-bill-check`,
    last_verified: "2025-06-01",
  },

  internet: {
    id: "internet",
    topic: "Pakistan Internet Bills",
    summary: "CheckBills.net supports online bill checking for major Pakistani internet service providers (ISPs) including PTCL, Nayatel, StormFiber, Jazz Broadband, Transworld, Wateen, LinkDotNet, and Optix. Each ISP has its own account ID format. Bills may be monthly or quarterly.",
    definitions: [
      { term: "PTCL", definition: "Pakistan Telecommunication Company Limited — largest ISP with nationwide DSL, fiber, and EVO coverage. Helpline: 1218." },
      { term: "Nayatel", definition: "Fiber-to-the-home ISP covering Islamabad, Rawalpindi, Faisalabad, and other cities." },
      { term: "StormFiber", definition: "Fiber ISP operating in multiple major Pakistani cities (Karachi, Lahore, Islamabad, Faisalabad)." },
    ],
    key_facts: [
      "Supported ISPs: PTCL, Nayatel, StormFiber, Jazz Broadband, Transworld, Wateen, LinkDotNet, Optix",
      "Account ID format varies by ISP — check your contract or latest bill",
      "Bills may be monthly or quarterly",
      "Hub page: /internet-bill-check",
    ],
    faqs: [
      { question: "How do I check my PTCL internet bill?", answer: "Visit CheckBills.net/internet-bill-check/ptcl and enter your PTCL account number or phone number." },
      { question: "Which internet providers are supported?", answer: "PTCL, Nayatel, StormFiber, Jazz Broadband, Transworld, Wateen, LinkDotNet, and Optix." },
    ],
    misconceptions: [],
    official_references: [
      { label: "PTCL ePay", url: "https://epay.ptcl.net.pk/" },
      { label: "Internet Bill Hub (CheckBills.net)", url: `${BASE}/internet-bill-check` },
    ],
    related_entities: [],
    canonical_page: `${BASE}/internet-bill-check`,
    last_verified: "2025-06-01",
  },

  solar: {
    id: "solar",
    topic: "Solar & Net Metering in Pakistan",
    summary: "NEPRA's net metering scheme allows rooftop solar PV owners to export surplus electricity to their DISCO grid via a bidirectional (green) meter. Export units offset import units on the monthly bill. The system must be installed by a NEPRA-licensed contractor and the consumer must apply to their DISCO for a bidirectional meter. Apply through AEDB (aedb.gov.pk).",
    definitions: [
      { term: "Net Metering", definition: "NEPRA scheme allowing surplus rooftop solar generation to be exported to the grid, offsetting import consumption on the monthly electricity bill." },
      { term: "Bidirectional Meter", definition: "Green meter that measures both electricity import (grid to home) and export (home to grid) separately. Required for net metering." },
      { term: "AEDB", definition: "Alternative Energy Development Board — oversees net metering application process in Pakistan." },
      { term: "NEPRA-Licensed Contractor", definition: "Solar installer approved by NEPRA to install net-metering-eligible PV systems. Required for net metering approval." },
    ],
    key_facts: [
      "Regulator: NEPRA licenses and approves all net metering installations",
      "Application: through AEDB (aedb.gov.pk) after installation",
      "Meter: bidirectional (green) meter supplied and installed by your DISCO",
      "Surplus export offsets import — reduces monthly electricity bill",
      "Net metering does not eliminate the bill if you import more than you export",
      "Installer must be NEPRA-licensed",
    ],
    faqs: [
      { question: "What is net metering in Pakistan?", answer: "Net metering lets rooftop solar owners export surplus electricity to the DISCO grid. A bidirectional meter records both import and export. At billing time, export units offset import units, reducing your monthly bill." },
      { question: "How do I apply for net metering?", answer: "Install a NEPRA-licensed rooftop solar system, then apply to your DISCO and submit documentation through AEDB (aedb.gov.pk). Your DISCO installs the bidirectional meter." },
      { question: "Does net metering eliminate my electricity bill?", answer: "Only if you export more than you import. If consumption exceeds generation, you still pay the difference at standard tariff rates." },
    ],
    misconceptions: [
      { myth: "Any solar panel installer qualifies for net metering", fact: "Only NEPRA-licensed installers qualify. Check the approved list before purchasing." },
      { myth: "Net metering completely eliminates your electricity bill", fact: "It offsets import with export. If you consume more than you generate, you still pay the difference." },
    ],
    official_references: [
      { label: "AEDB Net Metering", url: "https://aedb.gov.pk/" },
      { label: "NEPRA Net Metering Policy", url: "https://nepra.org.pk/" },
      { label: "Solar Guide (CheckBills.net)", url: `${BASE}/guides/solar` },
    ],
    related_entities: ["nepra", "net-metering", "solar-power-pakistan"],
    canonical_page: `${BASE}/guides/solar`,
    last_verified: "2025-06-01",
  },

  programs: {
    id: "programs",
    topic: "Pakistan Electricity Government Programs",
    summary: "Pakistan's electricity sector has three major consumer-facing government programs: the Cross Subsidy Scheme (CSS) at css.pitc.com.pk for protected consumers, the Electronic New Connection (ENC) service at enc.pitc.com.pk for new connections, and the PMDU/NEPRA complaint process for unresolved billing or supply disputes.",
    definitions: [
      { term: "CSS Program", definition: "Cross Subsidy Scheme — registration portal at css.pitc.com.pk for eligible protected consumers (≤200 units/month) to formally register for subsidized tariff rates." },
      { term: "ENC Service", definition: "Electronic New Connection — online application portal at enc.pitc.com.pk to apply for a new electricity connection from any DISCO." },
      { term: "PMDU", definition: "Power Management and Development Unit — government body handling unresolved electricity consumer complaints beyond the DISCO level." },
    ],
    key_facts: [
      "CSS registration: css.pitc.com.pk — for protected consumers (≤200 units/month)",
      "ENC new connection: enc.pitc.com.pk — select DISCO, upload documents, track status",
      "Complaints: first contact your DISCO helpline, then PMDU, then NEPRA (nepra.org.pk)",
      "All three programs operate under the PITC umbrella",
    ],
    faqs: [
      { question: "How do I register for the electricity subsidy?", answer: "Visit css.pitc.com.pk, enter your reference number, complete OTP verification, and submit. You must have consumed ≤200 units in every of the last 6 months." },
      { question: "How do I apply for a new electricity connection?", answer: "Visit enc.pitc.com.pk, select your DISCO, fill the application, upload required documents, pay the demand notice online, and track status." },
      { question: "How do I file an electricity complaint?", answer: "Call your DISCO's helpline (on your bill). If unresolved, escalate to PMDU. For regulatory violations, complain at nepra.org.pk." },
    ],
    misconceptions: [
      { myth: "Any consumer can register for the CSS subsidy", fact: "Only consumers with ≤200 units in ALL of the last 6 billing months qualify as protected and can register." },
    ],
    official_references: [
      { label: "CSS Program Portal", url: "https://css.pitc.com.pk/" },
      { label: "ENC New Connection Portal", url: "https://enc.pitc.com.pk/" },
      { label: "NEPRA Complaint Portal", url: "https://nepra.org.pk/consumer.php" },
      { label: "Government Programs Guide (CheckBills.net)", url: `${BASE}/cross-subsidy-program` },
    ],
    related_entities: ["pitc", "nepra", "pmdu", "css-program", "enc-service", "protected-consumer"],
    canonical_page: `${BASE}/cross-subsidy-program`,
    last_verified: "2025-06-01",
  },
};

export function getKnowledgePack(id: string): KnowledgePack | undefined {
  return KNOWLEDGE_PACKS[id];
}

export function getAllKnowledgePackIds(): string[] {
  return Object.keys(KNOWLEDGE_PACKS);
}
