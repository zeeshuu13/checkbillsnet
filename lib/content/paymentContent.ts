/**
 * Payment-channel articles for `/pay/{channel}`. Each entry is a step-by-step walk-through
 * for one of the five channels most Pakistanis use for electricity bills.
 */

export type PaymentArticle = {
  slug: string;
  title: string;
  description: string;
  definition: string;
  steps: string[];
  pros: string[];
  cons: string[];
  faq: { question: string; answer: string }[];
};

export const PAYMENT_ARTICLES: PaymentArticle[] = [
  {
    slug: "jazzcash",
    title: "How to Pay Your Electricity Bill on JazzCash — Step by Step",
    description:
      "Pay any Pakistani DISCO electricity bill (LESCO, MEPCO, IESCO, FESCO, PESCO, GEPCO, HESCO, SEPCO, QESCO, HAZECO, TESCO) on the JazzCash app in under a minute.",
    definition:
      "JazzCash is Mobilink's branchless banking wallet. Every Pakistani DISCO integrates with JazzCash via the 1Link bill-payment network, so you can pay your bill by entering your 14-digit reference number.",
    steps: [
      "Open the JazzCash app and sign in with your MPIN.",
      "Tap 'Pay Bill' then 'Electricity'.",
      "Select your company (MEPCO, LESCO, etc.) from the list.",
      "Enter your 14-digit reference number and tap 'Inquire'. The amount and due date load from PITC.",
      "Confirm and tap 'Pay'. You receive an SMS receipt with a transaction ID — keep it in case of a disputed payment.",
    ],
    pros: [
      "Available 24/7 and settles instantly on the DISCO side.",
      "No transaction fee on most electricity bills.",
      "Paperless receipt — the transaction ID is proof of payment.",
    ],
    cons: [
      "Requires a registered JazzCash account and sufficient wallet balance.",
      "On rare occasions the DISCO reflects the payment after 24–48 hours; keep the receipt.",
    ],
    faq: [
      {
        question: "Will JazzCash work after the due date?",
        answer:
          "Yes — JazzCash accepts payments on the after-due-date amount too. If the late-payment surcharge has kicked in, the 'Inquire' step shows the higher amount.",
      },
      {
        question: "What if JazzCash says 'bill not found'?",
        answer:
          "Re-check the 14-digit reference number against your paper bill or our bill checker. Leading zeros matter. If it still fails, the DISCO may not have uploaded this month's bill yet; try again after a few hours.",
      },
    ],
  },
  {
    slug: "easypaisa",
    title: "How to Pay Your Electricity Bill on Easypaisa — Step by Step",
    description:
      "Complete guide to paying any Pakistani DISCO bill through the Easypaisa app, from signing in to saving the transaction receipt.",
    definition:
      "Easypaisa is Telenor's branchless banking wallet and works with all DISCOs through the 1Link bill-payment network.",
    steps: [
      "Open the Easypaisa app and sign in with your MPIN.",
      "Tap 'Payments' then 'Utility' then 'Electricity'.",
      "Pick your DISCO from the list.",
      "Enter the 14-digit reference number; the bill details load automatically.",
      "Confirm and pay. Save the transaction ID from the SMS.",
    ],
    pros: [
      "Works from any Easypaisa account, including Easypaisa retailer shops.",
      "Receipt SMS serves as proof for the DISCO.",
      "No paper needed — the app keeps a searchable history.",
    ],
    cons: [
      "Requires an Easypaisa account with a verified CNIC.",
      "Some retailer shops charge a small service fee; the app itself does not.",
    ],
    faq: [
      {
        question: "Can I pay from an Easypaisa retailer without the app?",
        answer:
          "Yes. Give the retailer your reference number and the amount; they pay via their Easypaisa account and hand you a printed receipt.",
      },
      {
        question: "Does Easypaisa accept overdue bills?",
        answer:
          "Yes. After the due date the app shows the higher after-due-date amount returned by PITC.",
      },
    ],
  },
  {
    slug: "bank-app",
    title: "Pay Your Electricity Bill from Any Pakistani Bank App (HBL, Meezan, UBL, MCB, ABL, BAF)",
    description:
      "Generic walk-through that works across HBL, Meezan, UBL, MCB, Allied Bank, Faysal Bank, Alfalah, Standard Chartered, and most other mobile banking apps in Pakistan.",
    definition:
      "Every Pakistani commercial bank's mobile app includes a 'Bill Payments' menu wired into 1Link; add your DISCO as a biller once and future bills appear automatically.",
    steps: [
      "Sign in to your bank's mobile app.",
      "Go to 'Bill Payments' → 'Electricity'.",
      "Choose your DISCO (the list is identical across banks because of 1Link).",
      "Enter your 14-digit reference number and confirm the amount shown.",
      "Approve with a biometric/OTP. The bank debits your account and sends an SMS receipt.",
    ],
    pros: [
      "Zero fee on standard electricity bill payments.",
      "Transaction sits in your bank statement — ideal for rental/housing society records.",
      "Bill can be saved as a recurring biller for one-tap payment every month.",
    ],
    cons: [
      "Some banks cap payment size or require SMS OTP for first-time billers.",
      "Apps occasionally display a stale bill; always confirm the amount before approving.",
    ],
    faq: [
      {
        question: "Which banks support electricity bill payment?",
        answer:
          "Every major commercial bank in Pakistan (HBL, UBL, MCB, Meezan, Allied, Alfalah, Faysal, Askari, Bank of Punjab, NBP, and others) supports electricity bill payment via 1Link in their mobile app.",
      },
      {
        question: "Is there a cut-off time?",
        answer:
          "No. 1Link operates 24/7; the DISCO posts the payment on its system within minutes in most cases.",
      },
    ],
  },
  {
    slug: "1link",
    title: "Pay Your Electricity Bill Through 1Link — Pakistan's Bill Payment Network",
    description:
      "What the 1Link network is, how it connects every Pakistani bank and wallet to every DISCO, and how to spot when a channel is routing through it.",
    definition:
      "1Link is a Pakistan-wide interbank payment switch that carries electricity bill lookups and payments between banks/wallets and every DISCO's PITC billing platform. If your bank or wallet can pay your LESCO/MEPCO/etc. bill, it is using 1Link under the hood.",
    steps: [
      "Open any bank or wallet app that is a 1Link member.",
      "Navigate to 'Utility Bill Payments' or 'Electricity'.",
      "Select your DISCO.",
      "Enter your 14-digit reference number — 1Link queries PITC for your current bill amount.",
      "Confirm and pay. 1Link settles the transaction between your bank and the DISCO.",
    ],
    pros: [
      "Single rail behind every major Pakistani payment app — you do not need separate accounts.",
      "Standardised bill format means the same reference number works everywhere.",
      "Authorised and audited by the State Bank of Pakistan.",
    ],
    cons: [
      "You cannot use 1Link directly — always via a member bank or wallet.",
      "Occasional platform maintenance windows (rare) can delay lookups.",
    ],
    faq: [
      {
        question: "Does 1Link charge me a fee?",
        answer:
          "No. Banks and wallets absorb the interchange fee; end-users typically pay zero on electricity bill payments.",
      },
      {
        question: "How can I tell if my app uses 1Link?",
        answer:
          "If the bill list mentions '1Link utility billers' or if the transaction SMS references a 1Link/UP code, the payment is routed through 1Link.",
      },
    ],
  },
  {
    slug: "atm",
    title: "Pay Your Electricity Bill at an ATM or Bank Branch in Pakistan",
    description:
      "Using an ATM or branch counter to pay a DISCO bill when mobile banking is unavailable. Covers standard bank ATMs and over-the-counter branch payments.",
    definition:
      "Most Pakistani bank ATMs include a 'Bills Payment' menu wired into 1Link, and every branch counter accepts cash for any utility bill via a deposit slip.",
    steps: [
      "Insert your ATM card and enter PIN.",
      "Select 'Bills Payment' → 'Utility' → 'Electricity'.",
      "Choose your DISCO and enter your 14-digit reference number.",
      "Confirm the amount and complete. Collect the printed slip.",
      "For a branch counter: hand the paper bill and cash to the teller; they stamp the bill and hand back the consumer copy.",
    ],
    pros: [
      "Works when you do not have a smartphone or data.",
      "Paper stamp on the bill is accepted by any DISCO office.",
      "Cash-pay at branch counter is still supported nationwide.",
    ],
    cons: [
      "ATM cash withdrawal limits do not apply, but transaction timeouts can if you pause.",
      "Branch counters have business hours; a 24/7 ATM or app is faster.",
    ],
    faq: [
      {
        question: "Which ATMs can I use?",
        answer:
          "Any ATM displaying the 1Link logo accepts bill payments. That covers essentially every bank ATM in Pakistan.",
      },
      {
        question: "Can I pay someone else's bill?",
        answer: "Yes — a bill is identified by reference number, not consumer name. Friends and family commonly pay each other's bills.",
      },
    ],
  },
];

export function getPaymentArticle(slug: string): PaymentArticle | undefined {
  return PAYMENT_ARTICLES.find((a) => a.slug === slug);
}
