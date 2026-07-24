/**
 * Home-page FAQ — rendered visibly and emitted as FAQPage JSON-LD.
 *
 * Ordered as a first-time visitor works through it: how the lookup works, which companies are
 * covered, why the number moved, how to pay, and who to call when something is actually wrong.
 * Answers state the limit as plainly as the capability.
 */
export const HOME_FAQ_ITEMS = [
  /* ── How-to ─────────────────────────────────────────────────────────── */
  {
    question: "How do I check my electricity bill online in Pakistan?",
    answer:
      "Enter the 10–14 digit reference number from your last printed bill, choose the company that supplies you — MEPCO for Multan, LESCO for Lahore, and so on — and submit. The duplicate opens from the PITC portal, ready to read, print or save as a PDF. There is no account to create.",
  },
  {
    question: "Can I check my electricity bill without a reference number?",
    answer:
      "Not through PITC, and therefore not here — the lookup is built entirely around that number. You can recover it from any earlier bill, from your DISCO's billing SMS, or by calling customer care and verifying the account. It is 10 to 14 digits, printed under 'Reference No.' or 'Consumer Reference'.",
  },
  {
    question: "Can I download and print my duplicate electricity bill?",
    answer:
      "Yes. Once the bill is on screen, print it the way you would any page — Ctrl+P on a computer, or the share/print item in your mobile browser's menu — and choose 'Save as PDF' if you want the file rather than paper.",
  },
  {
    question: "Is CheckBills.net an official government website?",
    answer:
      "No. This is an independent tool that fetches your bill from the official PITC portal and shows it unaltered. We are not WAPDA, NEPRA, PITC or any DISCO. Anything touching your actual account — an outage, a disputed amount, a meter that looks wrong — has to go to your distribution company.",
  },
  {
    question: "How fast does a bill check take?",
    answer:
      "Normally a few seconds. The limiting factor is PITC's own server, which gets slow around billing dates. If nothing comes back, re-read the digits against your printed bill before retrying — one wrong figure returns an empty result rather than an error.",
  },

  /* ── DISCOs ─────────────────────────────────────────────────────────── */
  {
    question: "Which electricity companies are supported on CheckBills.net?",
    answer:
      "All eleven DISCOs on the PITC platform: MEPCO (Multan and south Punjab), LESCO (Lahore), FESCO (Faisalabad), IESCO (Islamabad and Rawalpindi), GEPCO (Gujranwala), PESCO (Peshawar and KPK), HESCO (Hyderabad and lower Sindh), SEPCO (Sukkur and upper Sindh), QESCO (Quetta and Balochistan), TESCO (tribal districts) and HAZECO (Hazara and Abbottabad).",
  },
  {
    question: "Does CheckBills.net support K-Electric (Karachi) bills?",
    answer:
      "No. K-Electric bills on its own system, entirely separate from PITC, so no reference number entered here would reach it. Karachi consumers use ke.com.pk with their 13-digit consumer number.",
  },
  {
    question: "What is the difference between WAPDA and my DISCO?",
    answer:
      "Habit, mostly — people call any electricity bill a 'WAPDA bill'. In practice the document is issued by your distribution company: MEPCO, LESCO, FESCO or whichever serves your area. WAPDA sits above them as the parent authority, but the bill is a DISCO document produced through PITC.",
  },

  /* ── FPA & tariff ───────────────────────────────────────────────────── */
  {
    question: "What is FPA (Fuel Price Adjustment) on my electricity bill?",
    answer:
      "The monthly correction NEPRA applies for what generation actually cost — furnace oil, coal, imported LNG. It can add to the bill or, less often, credit it. FPA is the standard reason a bill moves while the units consumed stay flat.",
  },
  {
    question: "Why is my electricity bill higher than usual?",
    answer:
      "Work through it in order: did the units go up (cooling in summer, heating in winter)? Did consumption cross a slab boundary, so the extra units cost more than the earlier ones? Was FPA positive this month? Are there arrears carried over, or a late surcharge? Comparing the units-consumed and FPA lines against last month's bill settles most cases in a minute.",
  },
  {
    question: "What is a slab rate on my electricity bill?",
    answer:
      "A stepped price ladder. Each band of monthly units is charged at a higher rate than the band below, so the bill rises faster than consumption does. Staying at or under 200 units keeps a household in the protected, subsidised category — which is why watching your units matters more near a boundary than anywhere else.",
  },
  {
    question: "What are peak hours and off-peak hours on my bill?",
    answer:
      "They apply only if you have a Time-of-Use meter. On one, roughly 7 PM to 11 PM is charged at the higher rate and everything else at the lower. Running the AC, iron or washing machine outside that window is where TOU consumers save. On a standard meter, timing makes no difference.",
  },
  {
    question: "What is a protected vs unprotected consumer?",
    answer:
      "Protected means 200 units a month or fewer and NEPRA's subsidised slab rates. Above that you are unprotected and billed at the full rate, and the difference is significant. Your bill states which category applies to you.",
  },

  /* ── Payments ──────────────────────────────────────────────────────── */
  {
    question: "Can I pay my electricity bill through CheckBills.net?",
    answer:
      "No — this site displays bills and does not handle payments. Take the reference number to JazzCash, Easypaisa, your bank app, an ATM or an authorised counter. That number is the only thing any of those channels needs.",
  },
  {
    question: "How do I pay my electricity bill using JazzCash or Easypaisa?",
    answer:
      "Open the app, go to bill payment, select your DISCO, enter the reference number and check the amount against the bill before confirming. Without a smartphone, *786# runs the same flow over USSD. Keep the transaction ID until the payment appears on your next bill.",
  },

  /* ── Bill components ─────────────────────────────────────────────────── */
  {
    question: "What is the difference between previous and current meter readings?",
    answer:
      "Both are printed on the bill. The gap between them, adjusted by any meter multiplier, is the units consumed for that cycle. If either figure looks wrong, that is a matter for your DISCO — we show what PITC returns and cannot amend a reading.",
  },
  {
    question: "What is Late Payment Surcharge (LPS) on my bill?",
    answer:
      "The penalty applied once the due date passes. It is why the bill quotes two amounts — one payable in time, a higher one after. Pay against the first and the second never comes into play.",
  },
  {
    question: "How do I save my duplicate bill as a PDF?",
    answer:
      "With the bill on screen, open your browser's print dialog (Ctrl+P, or the share menu on a phone) and pick 'Save as PDF' in place of a printer. The file is identical to what PITC produced, which is what banks, landlords and offices are usually asking to see.",
  },
  {
    question: "Can I check bills for commercial or industrial connections?",
    answer:
      "Yes — the lookup is the same, provided you have that connection's reference number. What differs is the bill itself: commercial and industrial tariff categories (B-1, B-2, C-1, D-1) carry different rates and tax treatment from a domestic account.",
  },

  /* ── Reference number ────────────────────────────────────────────────── */
  {
    question: "I lost my old bill — how do I find my reference number?",
    answer:
      "Try in this order: billing SMS from your DISCO, payment receipts in JazzCash or Easypaisa, your bank's transaction history, then the subdivision office. Because the number belongs to the meter, an old receipt from years back is usually still valid.",
  },
  {
    question: "How often is my electricity bill issued?",
    answer:
      "Monthly for most households, though the cycle can vary by area and account type. The billing month and issue date printed on the statement define exactly what period you are being charged for.",
  },

  /* ── Complaints & context ────────────────────────────────────────────── */
  {
    question: "What is NEPRA and why does it affect my bill?",
    answer:
      "NEPRA is the national electricity regulator. It sets the slab structure and signs off the FPA, TRS and other mandated surcharges that appear on your bill, and it issues quarterly tariff determinations. When the rate changes without your usage changing, a NEPRA decision is usually behind it.",
  },
  {
    question: "Who do I contact for outages, wrong readings, or billing disputes?",
    answer:
      "Your DISCO, on the helpline printed on the bill — MEPCO on 080066006, LESCO on 111-000-118, and so on. If the matter stalls there, PMDU and NEPRA's consumer complaint portal are the escalation routes. We have no access to account or metering records and cannot intervene.",
  },
] as const;
