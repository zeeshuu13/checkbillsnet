/**
 * Site-wide FAQ bank — rendered on most static pages and emitted as FAQPage JSON-LD.
 *
 * Scope mirrors what people actually ask about Pakistani utility bills: the eleven PITC DISCOs,
 * the K-Electric exception, gas (SNGPL/SSGC), water, tariff mechanics, payment rails, new
 * connections, complaints, and net metering.
 */
export const SITE_WIDE_FAQ_ITEMS = [
  /* ── Core bill check ─────────────────────────────────────────────────── */
  {
    question: "How do I check my electricity bill online in Pakistan?",
    answer:
      "Two fields and you are done. Put the 10–14 digit reference number from your last printed bill into the box on CheckBills.net, pick the company that supplies you — MEPCO in Multan, LESCO in Lahore, FESCO in Faisalabad, and so on — and submit. The duplicate opens from the PITC portal in a new tab. Nothing to register for.",
  },
  {
    question: "Is CheckBills.net free to use?",
    answer:
      "It is, with no asterisk. No fee, no account, no trial that expires. All you supply is a reference number and a working connection.",
  },
  {
    question: "Which electricity companies are supported on CheckBills.net?",
    answer:
      "Eleven distribution companies, which is every DISCO on the PITC billing platform: MEPCO (Multan and south Punjab), LESCO (Lahore), FESCO (Faisalabad), IESCO (Islamabad and Rawalpindi), GEPCO (Gujranwala), PESCO (Peshawar and KPK), HESCO (Hyderabad and lower Sindh), SEPCO (Sukkur and upper Sindh), QESCO (Quetta and Balochistan), TESCO (the tribal districts) and HAZECO (Hazara and Abbottabad).",
  },
  {
    question: "Where is my reference number on my electricity bill?",
    answer:
      "Look at the top of the sheet, under a heading that reads 'Reference No.' or 'Consumer Reference'. It runs 10 to 14 digits. The number belongs to the meter rather than to you, so it stays constant from month to month unless the meter or the account itself is changed.",
  },
  {
    question: "Is the duplicate bill on CheckBills.net official?",
    answer:
      "It is the genuine document. The request goes to bill.pitc.com.pk — the same system your DISCO bills from — and whatever comes back is what you see. We add nothing and recalculate nothing. Check the figures against your own record before you pay, as you would with any bill.",
  },
  {
    question: "Do you store my bill or reference number?",
    answer:
      "No. The number is passed through to PITC so the bill can be drawn in your browser, and there is no database here holding it afterwards. If you use the recent-lookups list, that sits in your own browser's storage on your own device and never reaches us. Still, treat the number as account-sensitive — anyone holding it can view your bill.",
  },
  {
    question: "Can I pay my bill on CheckBills.net?",
    answer:
      "No — this site shows bills, it does not take money. Once you have the amount and the due date, pay through JazzCash, Easypaisa, a bank app, an ATM or any authorised counter, quoting the same reference number.",
  },
  {
    question: "What if my bill does not load?",
    answer:
      "Check the digits against the printed bill first, since a single wrong figure returns nothing. If they match, wait a minute and try again, or switch networks. PITC is a government portal and it does slow down around billing dates. A bill that loads but looks wrong — a reading you do not recognise, a charge you cannot place — is a matter for your DISCO, not for us.",
  },
  {
    question: "Can I use a duplicate bill for a bank, landlord, or NADRA?",
    answer:
      "Often, yes — a PITC duplicate or its PDF printout is widely accepted as proof of address or of payment history. But every institution sets its own rule, and some insist on a stamped original. Ask them before you make the trip.",
  },
  {
    question: "Does CheckBills.net work on mobile phones?",
    answer:
      "Yes. The layout is built for a phone screen first, and the bill itself scales to fit rather than forcing you to pinch and pan. Nothing needs to be installed.",
  },

  /* ── K-Electric (the standing exception) ────────────────────────────── */
  {
    question: "Does CheckBills.net support K-Electric (Karachi) bills?",
    answer:
      "No, and no third-party tool can. K-Electric runs its own billing system entirely outside PITC, so there is no reference number here that would reach it. Karachi consumers need ke.com.pk and their 13-digit consumer number. KE customer care is 118 for emergencies, or 021-99008.",
  },
  {
    question: "How do I check my K-Electric bill online?",
    answer:
      "Go to ke.com.pk directly and enter the 13-digit consumer number printed on your KE bill. K-Electric — formerly KESC — supplies Karachi, Hub in Lasbela, and a few adjoining areas of Sindh and Balochistan. It is a separate utility from the eleven DISCOs and shares none of their infrastructure.",
  },

  /* ── Gas bills ──────────────────────────────────────────────────────── */
  {
    question: "How do I check my SNGPL gas bill online?",
    answer:
      "Use the gas checker at CheckBills.net/sngpl-bill-check and enter the 11-digit consumer number from your gas bill. The request goes to the official Sui Northern portal and returns the current bill. SNGPL is the supplier across Punjab and Khyber Pakhtunkhwa.",
  },
  {
    question: "What is the difference between SNGPL and SSGC?",
    answer:
      "Geography, essentially. Sui Northern Gas Pipelines supplies Punjab and KPK; Sui Southern Gas Company supplies Sindh and Balochistan. Karachi is SSGC territory, and SSGC bills are checked on ssgc.com.pk rather than here.",
  },
  {
    question: "What is the SNGPL consumer number format?",
    answer:
      "Exactly 11 digits, printed on the gas bill and repeated in SNGPL's SMS alerts. Do not confuse it with an electricity reference number, which runs 10 to 14 digits and belongs to a different system entirely.",
  },

  /* ── Tariff & bill components ───────────────────────────────────────── */
  {
    question: "What is FPA on my electricity bill?",
    answer:
      "Fuel Price Adjustment. NEPRA recalculates it monthly against what it actually cost to generate the power — furnace oil, coal, imported LNG — and the difference lands on your bill as a surcharge or, less often, a credit. It is the usual explanation for a bill that jumps while your consumption sits still.",
  },
  {
    question: "What are slab rates on a Pakistan electricity bill?",
    answer:
      "A stepped price ladder. The more units you draw in a month, the higher the rate charged on them. Domestic steps generally break at 50, 100, 200, 300, 500 and 700 units. Crossing a step raises the rate applied, so trimming consumption just below a boundary can cut the bill by more than the units saved would suggest.",
  },
  {
    question: "What is a protected consumer in Pakistan electricity?",
    answer:
      "A household drawing 200 units a month or fewer, which under NEPRA policy earns the subsidised — sometimes called lifeline — slab rates. The per-unit cost is materially below what an unprotected consumer pays, and status is assessed against your recent consumption history rather than granted permanently.",
  },
  {
    question: "What is TRS on my electricity bill?",
    answer:
      "The Tariff Rationalisation Surcharge. Generation costs differ region to region, but the national tariff is uniform; TRS is the levy that closes that gap. It sits as its own line alongside GST and FPA and is not tied to how much you used.",
  },
  {
    question: "What are peak hours for electricity in Pakistan?",
    answer:
      "If you are on a Time-of-Use meter, the expensive window is usually 7 PM to 11 PM, with everything outside it billed off-peak. Running the iron, the washing machine or heavy cooling outside that window is where TOU consumers find real savings. On a standard meter the time of day makes no difference at all.",
  },
  {
    question: "What is LPS (Late Payment Surcharge)?",
    answer:
      "The penalty for paying after the due date. Your bill prints two figures for this reason: the amount payable within the grace period, and the higher amount that applies once it lapses. Pay against the first and the second never arrives.",
  },
  {
    question: "What is meter rent on an electricity bill?",
    answer:
      "A small fixed monthly charge for the meter hardware itself, where it applies. It is unrelated to consumption — the same figure appears whether you used 40 units or 400.",
  },

  /* ── Payments ──────────────────────────────────────────────────────── */
  {
    question: "How do I pay my electricity bill using JazzCash?",
    answer:
      "In the JazzCash app, open Bill Payment, choose your distribution company, key in the reference number, check the amount matches your bill, and confirm. Without a smartphone, *786# gives you the same flow over USSD. Keep the transaction ID — it is your proof if the payment is ever queried.",
  },
  {
    question: "How do I pay my electricity bill using Easypaisa?",
    answer:
      "Open Easypaisa, go to Pay Bills, select your DISCO, enter the reference number, verify the amount and pay. The *786# USSD route works the same way on a basic handset. Save the confirmation message until the payment shows on your next bill.",
  },

  /* ── Cross-subsidy / CSS ────────────────────────────────────────────── */
  {
    question: "How do I register for the Cross Subsidy Program in Pakistan?",
    answer:
      "Registration happens on css.pitc.com.pk, not here. Enter your electricity reference number, complete your details, clear the OTP check and submit. Households already inside the protected threshold of 200 units a month are the ones this is aimed at. Our walkthrough is at /cross-subsidy-program.",
  },
  {
    question: "Who qualifies for the electricity subsidy in Pakistan?",
    answer:
      "Residential consumers averaging 200 units a month or less. NEPRA classes them protected and applies subsidised slab rates. Formal enrolment runs through the Cross Subsidy Scheme portal at css.pitc.com.pk.",
  },

  /* ── Complaints & new connection ─────────────────────────────────────── */
  {
    question: "How do I file an electricity complaint in Pakistan?",
    answer:
      "Start with the helpline printed on your own bill — your DISCO owns the account and is the only party that can act on it. If that goes nowhere, escalate to PMDU or to NEPRA's consumer complaint portal. We cannot lodge a complaint for you; this is an independent viewing tool with no access to account records.",
  },
  {
    question: "How do I apply for a new electricity connection in Pakistan?",
    answer:
      "Through enc.pitc.com.pk, the Electronic New Connection portal. Pick your DISCO, complete the form, upload the required documents and use the tracking number it issues to follow progress. Step-by-step guidance is under /enc-services.",
  },

  /* ── Solar / net metering ────────────────────────────────────────────── */
  {
    question: "What is net metering in Pakistan?",
    answer:
      "An arrangement under NEPRA rules that lets a rooftop solar system push surplus generation back onto the DISCO grid, offsetting what you import. It requires a licensed installation and a bidirectional meter fitted by your distribution company. Our solar guides are at /guides/solar.",
  },

  /* ── General ─────────────────────────────────────────────────────────── */
  {
    question: "Is CheckBills.net affiliated with WAPDA or my DISCO?",
    answer:
      "Not in any way. This is an independent tool. We query the public PITC portal on your behalf and display what it returns; we have no relationship with WAPDA, NEPRA, PITC, any DISCO, or the Government of Pakistan, and no ability to alter a bill or an account. Formal disputes go through your DISCO's own channels.",
  },
  {
    question: "How do I reduce my electricity bill in Pakistan?",
    answer:
      "Watch the slab boundary first — knowing roughly where your monthly units land tells you whether small cuts are worth real money. Beyond that: inverter cooling instead of conventional, LED lighting, heavy appliances moved off-peak if you are on a TOU meter, rooftop solar with net metering if the roof and the budget allow, and paying before the due date so you never hand over a late surcharge. Longer treatment at /blog/how-to-reduce-electricity-bill-pakistan.",
  },
  {
    question: "Where can I read guides about electricity bills and payments in Pakistan?",
    answer:
      "The blog at /blog goes into FPA, slab structure, the mobile-wallet payment routes, reading a bill line by line, cutting consumption and solar. The hub at /resources holds DISCO customer care contacts and background on how the sector is organised.",
  },
] as const;
