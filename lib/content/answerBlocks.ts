/**
 * Phase 16: LLM-ready answer blocks.
 *
 * Each block is a self-contained, independently-extractable chunk for:
 *   - Google AI Overviews
 *   - ChatGPT / Claude / Gemini citations
 *   - Perplexity source snippets
 *   - Voice search responses
 *
 * Design rules:
 *   - 50–120 words per direct answer
 *   - Contains subject + verb + object (no orphan sentences)
 *   - Starts with the answer, then the evidence
 *   - Ends with an actionable follow-up or verification pointer
 */

export type AnswerBlock = {
  id: string;
  topic: string;
  /** Short direct answer (50–120 words). Extractable verbatim. */
  directAnswer: string;
  /** Key facts as bullet strings */
  keyFacts: string[];
  /** Common misconceptions */
  misconceptions: { myth: string; fact: string }[];
  /** Official source URL */
  officialSource: string;
  /** Last verified date (ISO) */
  lastVerified: string;
  /** Related page on CheckBills.net */
  relatedPage: string;
};

export const ANSWER_BLOCKS: Record<string, AnswerBlock> = {
  "how-to-check-bill": {
    id: "how-to-check-bill",
    topic: "How to check electricity bill online in Pakistan",
    directAnswer:
      "To check your electricity bill online in Pakistan, visit CheckBills.net, enter the 10–14 digit reference number printed at the top of your previous bill, and select your DISCO (e.g. MEPCO for Multan, LESCO for Lahore). Your official duplicate bill loads in 3–5 seconds from the PITC portal (bill.pitc.com.pk). No login is required. You can print or save it as PDF. K-Electric (Karachi) is not on PITC — KE customers use ke.com.pk with a 13-digit consumer number instead.",
    keyFacts: [
      "Reference number: 10–14 digits, on top of any previous bill",
      "PITC portal: bill.pitc.com.pk — powers all 11 DISCOs",
      "Load time: 3–5 seconds on average",
      "K-Electric: NOT on PITC, use ke.com.pk separately",
      "No account, login, or subscription required",
      "PDF download: use browser Print → Save as PDF",
    ],
    misconceptions: [
      { myth: "You need a CNIC to check your bill online", fact: "PITC requires your reference number, not CNIC. Find it on any previous printed bill." },
      { myth: "K-Electric bills can be checked on CheckBills.net", fact: "K-Electric uses its own billing system (ke.com.pk). It is not connected to PITC." },
      { myth: "The online duplicate bill is unofficial", fact: "The duplicate bill comes directly from the PITC government portal with identical data to the original." },
    ],
    officialSource: "https://bill.pitc.com.pk/",
    lastVerified: "2025-06-01",
    relatedPage: "/",
  },

  "what-is-fpa": {
    id: "what-is-fpa",
    topic: "What is FPA (Fuel Price Adjustment) on a Pakistan electricity bill",
    directAnswer:
      "FPA (Fuel Price Adjustment) is a monthly variable charge — or occasional credit — that NEPRA adds to Pakistani electricity bills to reconcile actual power generation fuel costs against the reference cost already embedded in tariffs. The actual fuel cost from two months prior (furnace oil, LNG, coal) is compared to the tariff baseline; if actual was higher, a positive FPA is charged; if lower, consumers receive a refund. FPA is the primary reason your bill amount changes month to month even when your unit consumption stays the same.",
    keyFacts: [
      "Set by NEPRA monthly after reviewing CPPA-G fuel cost filings",
      "Applied 2 months after the actual generation month",
      "Can be positive (surcharge) or negative (credit/refund)",
      "Affects all DISCO consumers equally — same per-unit rate nationwide",
      "Lifeline consumers (≤50 units, 6 months) are exempt from FPA",
      "Applies per unit consumed — larger summer bills multiply FPA impact",
    ],
    misconceptions: [
      { myth: "FPA is a DISCO-level charge you can dispute locally", fact: "FPA is a NEPRA-approved national adjustment — identical for all DISCOs. Contact NEPRA, not your DISCO, for FPA queries." },
      { myth: "FPA only goes up", fact: "FPA can be negative (a per-unit credit) when fuel costs drop, hydel output is high, or the rupee strengthens." },
    ],
    officialSource: "https://nepra.org.pk/",
    lastVerified: "2025-06-01",
    relatedPage: "/tariff/fpa-fuel-price-adjustment",
  },

  "protected-consumer": {
    id: "protected-consumer",
    topic: "What is a protected consumer on a Pakistan electricity bill",
    directAnswer:
      "A protected consumer in Pakistan is a residential electricity user who has consumed 200 units (kWh) or fewer in every one of the last 6 consecutive billing months. Protected consumers pay subsidized NEPRA slab rates — significantly lower than the unprotected tariff. Just one month above 200 units resets the clock and moves the consumer to the unprotected category for the next 6 months. The label 'Protected' or 'A-1(01)-Protected' appears on the bill. Consumers can register at css.pitc.com.pk for the formal Cross Subsidy Scheme.",
    keyFacts: [
      "Threshold: ≤200 units/month for all 6 previous consecutive months",
      "One month above 200 units triggers unprotected status for 6 months",
      "Protected = heavily subsidized tariff slabs",
      "Unprotected = full-rate slabs, significantly higher cost",
      "Lifeline: ≤50 units for 6 months — even lower subsidy tier",
      "CSS registration: css.pitc.com.pk",
    ],
    misconceptions: [
      { myth: "A single low-usage month makes you protected", fact: "You must be under 200 units in every one of the last 6 months — one high month resets status." },
      { myth: "Protected status is permanent", fact: "DISCO recalculates your status every billing cycle based on the rolling 6-month history." },
    ],
    officialSource: "https://nepra.org.pk/",
    lastVerified: "2025-06-01",
    relatedPage: "/tariff/protected-unprotected-consumer",
  },

  "k-electric-clarification": {
    id: "k-electric-clarification",
    topic: "Does CheckBills.net support K-Electric (Karachi) bills",
    directAnswer:
      "No. CheckBills.net does not support K-Electric bills. K-Electric (KE) operates on its own billing system separate from the PITC network used by Pakistan's 11 standard DISCOs. Karachi residents must check their KE bill at ke.com.pk using their 13-digit consumer number. K-Electric customer care: 118 (emergency) or 021-99008. CheckBills.net covers MEPCO, LESCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, and HAZECO — all on the PITC platform — but not K-Electric.",
    keyFacts: [
      "K-Electric portal: ke.com.pk",
      "K-Electric consumer number: 13 digits",
      "K-Electric areas: Karachi, Hub (Lasbela), parts of Sindh/Balochistan",
      "K-Electric helpline: 118 (emergency), 021-99008 (general)",
      "All other 11 DISCOs use PITC (bill.pitc.com.pk) — supported on CheckBills.net",
    ],
    misconceptions: [
      { myth: "K-Electric uses the PITC portal like other DISCOs", fact: "K-Electric has its own independent billing system and is not part of PITC." },
      { myth: "Karachi electricity bills can be checked at CheckBills.net", fact: "Karachi electricity is supplied by K-Electric, which requires ke.com.pk separately." },
    ],
    officialSource: "https://ke.com.pk/",
    lastVerified: "2025-06-01",
    relatedPage: "/",
  },

  "what-is-lps": {
    id: "what-is-lps",
    topic: "What is LPS (Late Payment Surcharge) on a Pakistan electricity bill",
    directAnswer:
      "LPS (Late Payment Surcharge) is a penalty charged on Pakistani electricity bills when payment is made after the due date printed on the bill. Your bill shows two amounts: the amount due (payable before the due date) and the amount after due date (with LPS added). Paying even one day late triggers LPS. The surcharge is calculated as a percentage of the outstanding amount. Avoid it entirely by paying before the due date — any payment channel (JazzCash, Easypaisa, bank app, ATM) accepts payment before the deadline.",
    keyFacts: [
      "LPS triggers on any payment made after the due date",
      "Bill shows two amounts: on-time amount and after-due-date amount (with LPS)",
      "Calculated as a percentage of the outstanding bill",
      "Cannot be waived by CheckBills.net — contact your DISCO's commercial office",
      "Avoidable: pay before the due date printed on the bill",
    ],
    misconceptions: [
      { myth: "LPS is only charged after several missed months", fact: "LPS applies from the day after the due date, even if it's just one day late." },
    ],
    officialSource: "https://nepra.org.pk/",
    lastVerified: "2025-06-01",
    relatedPage: "/",
  },

  "sngpl-gas-bill": {
    id: "sngpl-gas-bill",
    topic: "How to check SNGPL gas bill online in Pakistan",
    directAnswer:
      "To check your SNGPL gas bill online, visit CheckBills.net/sngpl-bill-check and enter your 11-digit SNGPL consumer number (printed on any previous gas bill). Your current Sui Northern Gas Pipelines bill loads via the official SNGPL portal. SNGPL serves Punjab and Khyber Pakhtunkhwa. If you are in Karachi, Sindh, or Balochistan, your gas provider is SSGC (Sui Southern Gas Company) — check at ssgc.com.pk instead.",
    keyFacts: [
      "SNGPL consumer number: exactly 11 digits",
      "SNGPL coverage: Punjab and Khyber Pakhtunkhwa",
      "SSGC: covers Sindh and Balochistan (not SNGPL)",
      "SSGC bills: check at ssgc.com.pk",
      "No login required for SNGPL bill check on CheckBills.net",
    ],
    misconceptions: [
      { myth: "SNGPL serves all of Pakistan", fact: "SNGPL covers Punjab and KPK only. Sindh and Balochistan are served by SSGC." },
      { myth: "SNGPL consumer number is the same length as an electricity reference number", fact: "SNGPL numbers are exactly 11 digits; electricity reference numbers are 10–14 digits." },
    ],
    officialSource: "https://www.sngpl.com.pk/",
    lastVerified: "2025-06-01",
    relatedPage: "/sngpl-bill-check",
  },

  "peak-hours-tou": {
    id: "peak-hours-tou",
    topic: "What are peak hours for electricity in Pakistan (TOU meters)",
    directAnswer:
      "For Pakistani consumers with TOU (Time-of-Use) smart meters, peak hours are typically 7 PM to 11 PM when electricity rates are highest. Off-peak hours (all other times) carry lower per-unit rates. TOU pricing incentivizes shifting heavy appliances — ACs, irons, washing machines — to off-peak periods to reduce bills. Most residential consumers in Pakistan are on standard flat-rate meters and are not affected by peak-hour pricing. TOU meters are more common for commercial and industrial consumers.",
    keyFacts: [
      "TOU peak hours: 7 PM – 11 PM (applies only to TOU meter holders)",
      "Off-peak hours: 11 PM – 7 PM (lower rates)",
      "Most residential consumers have flat-rate meters, not TOU meters",
      "TOU savings: shift AC, washing machine, iron to off-peak",
      "Check your bill: TOU tariff code appears near your meter classification",
    ],
    misconceptions: [
      { myth: "All Pakistani electricity consumers pay higher rates at 7 PM–11 PM", fact: "TOU peak pricing only applies to consumers with TOU-enabled smart meters. Flat-rate meter consumers pay the same rate at all hours." },
    ],
    officialSource: "https://nepra.org.pk/",
    lastVerified: "2025-06-01",
    relatedPage: "/",
  },

  "net-metering": {
    id: "net-metering",
    topic: "What is net metering in Pakistan and how to apply",
    directAnswer:
      "Net metering in Pakistan is a NEPRA scheme that allows rooftop solar PV system owners to export surplus electricity to their DISCO's grid. A bidirectional (green) meter records both import and export. At billing time, export units offset import units — effectively reducing your electricity bill by the value of what you generated. To apply, install a NEPRA-licensed solar system, then submit a net metering application to your DISCO. Each DISCO processes applications within its licensed service territory. Learn more at aedb.gov.pk.",
    keyFacts: [
      "NEPRA licenses and regulates net metering in Pakistan",
      "Requires a bidirectional (green) meter from your DISCO",
      "Solar system must be NEPRA-licensed",
      "Surplus export offsets import on your monthly bill",
      "Apply through your local DISCO after installing the solar system",
      "Application portal: aedb.gov.pk",
    ],
    misconceptions: [
      { myth: "Net metering eliminates your electricity bill entirely", fact: "Net metering offsets import with export units. If you consume more than you generate, you still pay the difference." },
      { myth: "Any solar panel installer can set up net metering", fact: "Only NEPRA-licensed net metering systems qualify. The contractor must be on the NEPRA-approved list." },
    ],
    officialSource: "https://nepra.org.pk/",
    lastVerified: "2025-06-01",
    relatedPage: "/guides/solar",
  },
};

export function getAnswerBlock(id: string): AnswerBlock | undefined {
  return ANSWER_BLOCKS[id];
}

export function getAllAnswerBlocks(): AnswerBlock[] {
  return Object.values(ANSWER_BLOCKS);
}
