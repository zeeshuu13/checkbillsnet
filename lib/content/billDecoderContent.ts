/**
 * Bill Decoder — one canonical, linkable explanation per field that appears on a Pakistani
 * DISCO electricity bill. Terms already covered in depth by /tariff/* (FPA, GST, Electricity
 * Duty, TV Fee, surcharges, protected status) get a short "field card" here — enough to identify
 * the line on your bill and know what it means — that links out to the full article instead of
 * duplicating it. Terms with no existing deep-dive elsewhere (arrears, adjustments, LPS, meter
 * rent, payable amount, etc.) get full treatment here.
 */

export type BillDecoderTerm = {
  slug: string;
  term: string;
  /** How it's typically labelled on a printed/PITC duplicate bill. */
  billLabel: string;
  category: "identity" | "period" | "reading" | "charges" | "adjustments" | "totals";
  shortDefinition: string;
  whereOnBill: string;
  explanation: string[];
  variesByCompany?: string;
  relatedArticle?: { label: string; path: string };
  faq?: { question: string; answer: string }[];
};

export const BILL_DECODER_CATEGORIES: Record<
  BillDecoderTerm["category"],
  { label: string; blurb: string }
> = {
  identity: {
    label: "Identity & account",
    blurb: "The numbers that identify your connection, meter, and account — not your consumption.",
  },
  period: {
    label: "Billing period",
    blurb: "The dates that define which month you're being billed for, and how long you have to pay.",
  },
  reading: {
    label: "Meter reading & consumption",
    blurb: "The two readings your bill is calculated from, and the units figure they produce.",
  },
  charges: {
    label: "Taxes, duties & surcharges",
    blurb: "The government- and NEPRA-mandated additions stacked on top of the energy charge.",
  },
  adjustments: {
    label: "Adjustments & carried-forward amounts",
    blurb: "Lines that move money between billing cycles rather than pricing this month's units.",
  },
  totals: {
    label: "Totals & status",
    blurb: "What you actually owe, by when, and the tariff status that decided your rate.",
  },
};

export const BILL_DECODER_TERMS: BillDecoderTerm[] = [
  /* ── Identity & account ─────────────────────────────────────────── */
  {
    slug: "reference-number",
    term: "Reference Number",
    billLabel: "Reference No.",
    category: "identity",
    shortDefinition:
      "The 10–14 digit code printed at the top of your bill that identifies your meter to PITC's billing system — the only thing CheckBills.net needs to look up your bill.",
    whereOnBill: "Top-left of the bill, usually the largest number on the page, above your name and address.",
    explanation: [
      "The reference number belongs to the meter installation, not to the person who happens to be paying that month. It stays the same when a tenant moves out, when a property is inherited, or when the account holder's name changes — it only changes if the meter itself is replaced or the connection is closed and re-issued.",
      "Because it's tied to the meter, an old bill from years ago — even a torn or faded one — is usually still enough to look up a current bill, as long as the connection is still active.",
    ],
    relatedArticle: { label: "How to find your reference number", path: "/mepco-bill-check/how-to-find-reference-number" },
    faq: [
      {
        question: "Is the reference number the same as my consumer number?",
        answer:
          "No, though they're often confused. The reference number is PITC's lookup key for the bill document itself; the consumer number is your DISCO's internal account identifier and is sometimes shorter. Most DISCOs print both — use the one labelled \"Reference No.\" for an online lookup here.",
      },
      {
        question: "What if I've lost every old bill and can't find my reference number?",
        answer:
          "It's also printed on the SMS your DISCO sends when a new bill is generated, and your DISCO's helpline can read it out once they verify your CNIC and address against the account.",
      },
    ],
  },
  {
    slug: "consumer-number",
    term: "Consumer Number",
    billLabel: "Consumer No. / A/C No.",
    category: "identity",
    shortDefinition:
      "Your DISCO's internal account identifier — distinct from the reference number PITC uses for bill lookups, and the number DISCO staff will usually ask for at a subdivision office.",
    whereOnBill: "Near the reference number, sometimes formatted with dashes separating region/circle/subdivision codes.",
    explanation: [
      "Where the reference number is built for PITC's centralised billing database, the consumer number is the DISCO's own account key, often structured to encode which operation circle and subdivision the connection sits under. Field staff, complaint desks, and new-connection systems generally work off this number rather than the reference number.",
      "If you're calling your DISCO's helpline or visiting a subdivision office for anything other than a bill printout, have the consumer number ready — it's what gets your account pulled up fastest.",
    ],
    faq: [
      {
        question: "Which number do I give a payment app — reference or consumer number?",
        answer:
          "Reference number. JazzCash, Easypaisa, bank apps and ATMs are all built around the same 10–14 digit reference number printed on the bill, not the internal consumer number.",
      },
    ],
  },
  {
    slug: "meter-number",
    term: "Meter Number",
    billLabel: "Meter No.",
    category: "identity",
    shortDefinition:
      "The serial number physically stamped or printed on the meter itself — used to confirm the bill matches the meter installed at your property, not to look up a bill.",
    whereOnBill: "In the consumer details block, and physically on a plate on the meter body.",
    explanation: [
      "This is the one identifier you can verify without looking at paper — walk out to the meter and the serial number on the bill should match the number on the meter casing. A mismatch (after a meter replacement the DISCO didn't update in its system, for instance) is a legitimate reason to query a bill at your subdivision office.",
      "Note the meter number and the reading shown on the meter's display the day you get any new connection or meter replacement — that photograph is your evidence if a billing dispute comes up later.",
    ],
  },

  /* ── Billing period ──────────────────────────────────────────────── */
  {
    slug: "billing-month",
    term: "Billing Month",
    billLabel: "Billing Month / Month",
    category: "period",
    shortDefinition:
      "The calendar month this bill's consumption and charges apply to — not necessarily the month you're paying in.",
    whereOnBill: "Top section of the bill, often as \"MMM-YYYY\" next to the issue date.",
    explanation: [
      "A bill issued in early July is usually billing June's consumption — the meter reading cycle runs roughly a month behind the issue date. This matters when you're trying to match a bill to a specific event: if your AC ran heavily in the last week of June, that shows up on the July-issued, June-billed statement, not the one after.",
      "Seasonal comparisons (this July vs last July) should always be done by billing month, not issue date, since issue dates can shift by a few days each cycle.",
    ],
  },
  {
    slug: "issue-date",
    term: "Issue Date",
    billLabel: "Issue Date / Bill Date",
    category: "period",
    shortDefinition:
      "The date the bill was generated and released for payment — the starting point the due date is calculated from.",
    whereOnBill: "Top section, alongside the billing month.",
    explanation: [
      "DISCOs typically allow a fixed window (commonly around two to three weeks) between issue date and due date. If your bill seems to have arrived late relative to its issue date, that gap is worth checking — a bill that reaches you with only a few days left before the due date is a common cause of accidentally missed payments.",
    ],
    relatedArticle: { label: "What to do if your bill hasn't arrived", path: "/help/electricity-problems-solutions" },
  },
  {
    slug: "due-date",
    term: "Due Date",
    billLabel: "Due Date",
    category: "period",
    shortDefinition:
      "The last date to pay the amount shown without a late payment surcharge being added.",
    whereOnBill: "Prominently displayed near the payable amount, often in a boxed or highlighted section.",
    explanation: [
      "Pay on or before this date and you owe exactly the \"Amount Payable\" figure. Pay after it and the higher \"Amount After Due Date\" figure applies instead — the difference is the Late Payment Surcharge (LPS). Most payment channels (JazzCash, Easypaisa, bank apps, ATMs) automatically charge whichever figure is currently valid based on the date you pay, so double-check which amount actually left your account.",
    ],
    relatedArticle: { label: "Late Payment Surcharge (LPS)", path: "/bill-decoder/late-payment-surcharge" },
  },

  /* ── Meter reading & consumption ─────────────────────────────────── */
  {
    slug: "previous-reading",
    term: "Previous Reading",
    billLabel: "Previous Reading",
    category: "reading",
    shortDefinition:
      "The meter's display value at the end of the last billing cycle — the starting point for this month's units calculation.",
    whereOnBill: "In the meter reading block, next to \"Current Reading.\"",
    explanation: [
      "This figure should exactly match last month's \"Current Reading\" — if it doesn't, something was corrected or estimated between the two bills, which is worth investigating before assuming this month's units are accurate.",
    ],
  },
  {
    slug: "current-reading",
    term: "Current Reading",
    billLabel: "Current Reading",
    category: "reading",
    shortDefinition:
      "The meter's display value at the end of this billing cycle. Current minus previous, times any multiplier, gives the units billed.",
    whereOnBill: "In the meter reading block, next to \"Previous Reading.\"",
    explanation: [
      "If a meter reader couldn't access the property this cycle, the DISCO may print an estimated current reading instead of an actual one — usually flagged with a small \"E\" or \"Estimated\" marker near the figure. An estimated reading is corrected at the next actual reading, which is why a bill can occasionally show an unusually high or low jump the month after an estimate.",
    ],
    relatedArticle: { label: "What to do about an estimated reading", path: "/help/electricity-problems-solutions" },
  },
  {
    slug: "units-consumed",
    term: "Units Consumed",
    billLabel: "Units / Units Consumed / kWh",
    category: "reading",
    shortDefinition:
      "Current reading minus previous reading, in kWh — the single number that decides which tariff slab you're billed at.",
    whereOnBill: "Meter reading block, usually the largest figure in that section.",
    explanation: [
      "One kWh (kilowatt-hour) is the energy used by a 1,000-watt load running for one hour — a fairly efficient 1.5-ton inverter AC uses roughly 1–1.3 units per hour on a hot day, which is why a handful of extra AC hours in a billing cycle can visibly shift the units-consumed figure and, if it crosses a slab boundary, the total bill by more than the extra units alone would suggest.",
      "If a meter has a multiplier (common on three-phase commercial or industrial connections with current-transformer metering), the raw reading difference is multiplied by that factor to get the billed units — check for a \"Multiplying Factor\" or \"MF\" field on those bills before comparing the units figure to a raw reading difference yourself.",
    ],
    relatedArticle: { label: "Slab benefit & slab jumps explained", path: "/tariff/slab-benefit-explained" },
  },

  /* ── Taxes, duties & surcharges (short cards — full articles exist) ── */
  {
    slug: "tariff-category",
    term: "Tariff / Tariff Category",
    billLabel: "Tariff / Tariff Code (e.g. A-1, A-2, C-1)",
    category: "totals",
    shortDefinition:
      "The rate category your connection is billed under — domestic, commercial, industrial, or agricultural — which sets the per-unit price and whether slabs or a flat rate apply.",
    whereOnBill: "Consumer details block, shown as a short alphanumeric code.",
    explanation: [
      "A-1 is the standard domestic residential tariff most households are billed under; A-2 covers domestic Time-of-Use metered consumers; commercial and industrial connections use C- and B-prefixed codes with different slab structures and, often, peak/off-peak pricing. The code on your bill — not the appliance load you think you have — is what determines the rate table applied.",
    ],
    relatedArticle: { label: "Full tariff & slab guide", path: "/tariff" },
  },
  {
    slug: "fpa",
    term: "FPA (Fuel Price Adjustment)",
    billLabel: "FPA / F.P.A.",
    category: "charges",
    shortDefinition:
      "A per-unit surcharge or refund NEPRA approves monthly to reconcile actual fuel costs with the reference cost built into tariffs — it can be positive or negative, and it's identical for every consumer in a tariff category regardless of DISCO.",
    whereOnBill: "Mid-section of the bill, in the charges breakdown, labelled FPA or F.P.A.",
    explanation: [
      "FPA is the line most responsible for a bill total swinging month to month even when your own usage is stable — it tracks fuel import prices and the exchange rate, not your household.",
    ],
    relatedArticle: { label: "Full FPA explainer", path: "/tariff/fpa-fuel-price-adjustment" },
  },
  {
    slug: "gst",
    term: "GST",
    billLabel: "GST",
    category: "charges",
    shortDefinition:
      "Federal General Sales Tax applied to the energy charge plus FPA and surcharges — a percentage, not a fixed amount, so it moves with everything above it on the bill.",
    whereOnBill: "Taxes section, near the bottom of the charges breakdown.",
    explanation: [
      "Because GST is calculated on the subtotal after FPA and other surcharges are added, a high-FPA month inflates the GST line too — the two are connected even though they're printed as separate rows.",
    ],
    relatedArticle: { label: "GST, Electricity Duty & TV fee explained", path: "/tariff/tv-fee-gst-trs" },
  },
  {
    slug: "electricity-duty",
    term: "Electricity Duty (ED)",
    billLabel: "E. Duty / ED",
    category: "charges",
    shortDefinition:
      "A provincial government levy, typically a small percentage of the base tariff, collected by the DISCO on the province's behalf.",
    whereOnBill: "Taxes section, usually a small line item near GST.",
    explanation: [
      "ED rates are set provincially, so the exact percentage can differ slightly depending on which province your DISCO's territory falls in — it is not a DISCO-set or negotiable charge.",
    ],
    relatedArticle: { label: "GST, Electricity Duty & TV fee explained", path: "/tariff/tv-fee-gst-trs" },
  },
  {
    slug: "tv-fee",
    term: "TV Fee",
    billLabel: "TV Fee / PTV Fee",
    category: "charges",
    shortDefinition:
      "A fixed monthly fee collected on behalf of Pakistan Television Corporation, charged regardless of whether the household owns a television.",
    whereOnBill: "Taxes/fees section, shown as a flat rupee amount rather than a percentage.",
    explanation: [
      "Unlike every other charge on the bill, the TV fee doesn't move with your units consumed — it's the same fixed figure every month for a given consumer category, which makes it easy to spot if it's ever missing or duplicated on a bill.",
    ],
    relatedArticle: { label: "GST, Electricity Duty & TV fee explained", path: "/tariff/tv-fee-gst-trs" },
  },
  {
    slug: "nj-surcharge",
    term: "N.J. (Neelum-Jhelum) Surcharge",
    billLabel: "N.J. Surcharge",
    category: "charges",
    shortDefinition:
      "A per-unit surcharge funding the Neelum-Jhelum hydropower project's financing, applied to most consumer categories nationwide.",
    whereOnBill: "Surcharges section of the charges breakdown.",
    explanation: [
      "This is a project-specific, government-mandated line rather than anything your DISCO sets locally — it appears identically in structure across DISCOs, though the exact per-unit value is set nationally by NEPRA notification.",
    ],
    relatedArticle: { label: "Surcharges explained in full", path: "/tariff/tv-fee-gst-trs" },
  },
  {
    slug: "fc-surcharge",
    term: "FC (Financing Cost) Surcharge",
    billLabel: "F.C. Surcharge",
    category: "charges",
    shortDefinition:
      "A per-unit surcharge that funds financing costs tied to the power sector's accumulated circular debt.",
    whereOnBill: "Surcharges section, usually near the N.J. surcharge line.",
    explanation: [
      "Like the N.J. surcharge, this is a national policy charge rather than a DISCO decision, and it shows up on bills across every DISCO's territory in the same structural position.",
    ],
    relatedArticle: { label: "Surcharges explained in full", path: "/tariff/tv-fee-gst-trs" },
  },
  {
    slug: "protected-status",
    term: "Protected Status",
    billLabel: "Protected / Unprotected (near tariff code)",
    category: "totals",
    shortDefinition:
      "A marker showing whether your six-month consumption history qualifies you for lower residential slab rates — recalculated by the DISCO every month.",
    whereOnBill: "Near the tariff code in the consumer details block.",
    explanation: [
      "One month above the 200-unit threshold is enough to lose protected status for the following six billing cycles, even if every other month in that window was low — the status is a rolling six-month look-back, not a fixed yearly category.",
    ],
    relatedArticle: { label: "Protected vs unprotected consumers, in full", path: "/tariff/protected-unprotected-consumer" },
  },

  /* ── Adjustments & carried-forward amounts (full new content) ────── */
  {
    slug: "arrears",
    term: "Arrears",
    billLabel: "Arrears / Previous Balance",
    category: "adjustments",
    shortDefinition:
      "Unpaid balance from a previous bill, carried forward and added on top of this month's charges.",
    whereOnBill: "Its own line, usually just above the final payable amount, separate from the current month's energy charge.",
    explanation: [
      "Arrears appear for one of a few reasons: a previous bill was paid late and the payment hadn't posted before the next bill was generated, a payment was short by even a small amount, or a payment genuinely wasn't made. The arrears figure should equal the \"Amount After Due Date\" from the previous bill if it went entirely unpaid, or the remaining balance if a partial payment was made.",
      "If arrears appear on a bill you're certain was paid in full and on time, the first step is finding the transaction ID or receipt from that payment — that's what your DISCO's billing office needs to trace where the payment posted.",
    ],
    faq: [
      {
        question: "I paid last month's bill in full — why do I still have arrears?",
        answer:
          "The most common cause is timing: a payment made close to or after the due date sometimes doesn't post to the DISCO's system before the next bill is already generated. Check your payment date against the bill's issue date, and keep the transaction ID ready in case you need to raise it with the DISCO.",
      },
    ],
  },
  {
    slug: "adjustment",
    term: "Adjustment",
    billLabel: "Adjustment / Adj.",
    category: "adjustments",
    shortDefinition:
      "A correction line — positive or negative — applied when a past bill needs to be revised, most often after a meter reading correction or a billing error.",
    whereOnBill: "Its own line near arrears, sometimes with a short code indicating the reason.",
    explanation: [
      "Adjustments show up after an estimated reading is corrected by a real one (the difference between the estimate and the actual reading is reconciled here), after a detection bill is issued or revised, or after a DISCO corrects a data-entry error on a past bill. A negative adjustment is a credit reducing what you owe; a positive one adds to it.",
      "A bill with a large, unexplained adjustment is worth taking to your subdivision office with the two or three preceding bills in hand — the office can usually point to exactly which prior reading or bill the adjustment reconciles against.",
    ],
  },
  {
    slug: "subsidy",
    term: "Subsidy",
    billLabel: "Subsidy / CSS Subsidy",
    category: "adjustments",
    shortDefinition:
      "A discount applied to the bill for consumers verified under a specific subsidy scheme — most commonly the Cross Subsidy Program for low-consumption protected households.",
    whereOnBill: "As a negative (deduction) line in the charges breakdown, only present for enrolled consumers.",
    explanation: [
      "Being classified as \"protected\" already gets you lower slab rates automatically — a separate subsidy line means the connection has additionally been verified and enrolled under a targeted program such as the Cross Subsidy Program, which is opt-in rather than automatic.",
    ],
    relatedArticle: { label: "Cross Subsidy Program eligibility & enrolment", path: "/cross-subsidy-program" },
  },
  {
    slug: "credit",
    term: "Credit",
    billLabel: "Credit / Cr.",
    category: "adjustments",
    shortDefinition:
      "An amount owed back to you rather than by you — from an overpayment, a negative FPA month, or a billing correction in your favour.",
    whereOnBill: "Shown as a negative figure or explicitly labelled \"Cr.\" in the charges or adjustments section.",
    explanation: [
      "A credit is usually applied against the next bill rather than refunded directly — so a credit this month typically means a smaller payable amount next cycle rather than money returned to a payment method. If a credit doesn't appear to have been applied the following month, that's worth raising with the DISCO with both bills in hand.",
    ],
  },

  /* ── Totals & status (full new content) ───────────────────────────── */
  {
    slug: "payable-amount",
    term: "Payable Amount",
    billLabel: "Amount Payable / Payable Amount",
    category: "totals",
    shortDefinition:
      "The total due if paid on or before the due date — every charge, tax, surcharge, arrears and adjustment added together, before any late payment surcharge.",
    whereOnBill: "The most prominent figure on the bill, usually boxed, near the due date.",
    explanation: [
      "Bills print two totals: the amount payable by the due date, and a higher \"Amount After Due Date\" figure that includes the Late Payment Surcharge. Payment channels apply whichever figure is valid on the day you actually pay — not the day you look at the bill — so paying a day or two after the due date can mean the higher figure is deducted even if you intended to pay the lower one.",
    ],
    relatedArticle: { label: "Late Payment Surcharge (LPS)", path: "/bill-decoder/late-payment-surcharge" },
  },
  {
    slug: "late-payment-surcharge",
    term: "Late Payment Surcharge (LPS)",
    billLabel: "LPS / Surcharge for Late Payment",
    category: "totals",
    shortDefinition:
      "A percentage added to the payable amount once the due date has passed — the difference between \"Amount Payable\" and \"Amount After Due Date\" on the bill.",
    whereOnBill: "Printed as the second, higher total next to the due date, not usually broken out as its own line.",
    explanation: [
      "LPS is calculated automatically by the billing system and applied uniformly once the due date passes — it isn't something a subdivision office can waive on request, though DISCOs occasionally run late-fee amnesty windows during specific government-announced relief periods.",
      "If a payment was attempted before the due date but failed to process (a bank outage or app error, for example) and LPS was still charged, keep the failed-transaction screenshot or timestamp — that's the evidence a DISCO needs to reverse an LPS charge applied in error.",
    ],
  },
  {
    slug: "meter-rent",
    term: "Meter Rent",
    billLabel: "Meter Rent",
    category: "charges",
    shortDefinition:
      "A small fixed monthly charge for the meter hardware itself, unrelated to how much electricity you used.",
    whereOnBill: "Charges section, usually a flat rupee figure that doesn't change month to month.",
    explanation: [
      "Like the TV fee, meter rent doesn't scale with consumption — it's a fixed line tied to owning a connection at all. The rate can differ by meter type (a standard single-phase meter versus a three-phase or TOU meter with extra hardware).",
    ],
  },
  {
    slug: "service-charges",
    term: "Service Charges",
    billLabel: "Service Charges",
    category: "charges",
    shortDefinition:
      "A fixed administrative charge some tariff categories carry, separate from meter rent and separate from usage-based energy charges.",
    whereOnBill: "Charges section, alongside meter rent.",
    explanation: [
      "Not every tariff category carries a service charge line — it's more common on commercial and industrial connections than standard residential ones. Where it appears, it's a flat monthly figure rather than something tied to units consumed.",
    ],
  },
];

export function getBillDecoderTerm(slug: string): BillDecoderTerm | undefined {
  return BILL_DECODER_TERMS.find((t) => t.slug === slug);
}

export function getBillDecoderTermsByCategory(category: BillDecoderTerm["category"]): BillDecoderTerm[] {
  return BILL_DECODER_TERMS.filter((t) => t.category === category);
}
