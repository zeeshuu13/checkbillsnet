import type { Disco } from "@/lib/data/discos";
import { getDiscoServiceArea } from "@/lib/data/discoServiceAreas";

export type FaqItem = { question: string; answer: string };

/**
 * The FAQ block rendered on each DISCO bill-check page and emitted as FAQPage JSON-LD.
 *
 * Sequenced the way a consumer actually hits problems: find the number, get the bill, work out
 * why it is high, pay it — then the edge cases (wrong reading, missing SMS, access from abroad)
 * and the adjacent services (new connection, net metering).
 */
export function getDiscoBillCheckFaqs(disco: Disco): FaqItem[] {
  const A = disco.acronym;
  const a = A.toLowerCase();
  const seasonalNote = getDiscoServiceArea(disco.id)?.seasonalNote;

  return [
    /* ── Reference & access ──────────────────────────────────────────── */
    {
      question: `Where is my ${A} reference number?`,
      answer: `Top of any ${A} bill you already have, under "Reference No." or "Consumer Reference" — 10 to 14 digits. It identifies the meter rather than the person, so it does not change when the bill does, and it is the same number PITC needs to return your duplicate.`,
    },
    {
      question: `Can I check my ${A} bill using my CNIC?`,
      answer: `No, and not through any tool — the PITC lookup is built around the reference number and simply has no CNIC index behind it. If you cannot find an old bill, the number also appears in ${A}'s billing SMS, and the ${A} helpline can read it out once they have verified the account.`,
    },
    {
      question: `Are ${A} bills on CheckBills.net official?`,
      answer: `Yes. Your reference goes to bill.pitc.com.pk and the document that comes back is shown to you untouched — no line item is recalculated or reformatted. It is the same bill a ${A} customer-service counter would print. Check the figures against your own records before paying, as with any bill.`,
    },
    {
      question: `Why is my ${A} bill so high this month?`,
      answer: `Usually one of five things. You drew more units — cooling and water heating dominate here. NEPRA set a positive Fuel Price Adjustment for the month. Your consumption crossed into a higher slab, so the extra units cost more than the earlier ones. There are arrears carried forward. Or a Late Payment Surcharge landed. Put this bill beside last month's and compare the units-consumed figure and the FPA line first — between them they explain most jumps.${seasonalNote ? ` ${seasonalNote}` : ""}`,
    },

    /* ── Payment ─────────────────────────────────────────────────────── */
    {
      question: `Can I pay my ${A} bill online after viewing the duplicate?`,
      answer: `Yes — the reference number is all a payment app needs, and no printout has to change hands. JazzCash, Easypaisa, NayaPay, SadaPay and the mainstream bank apps all accept it. Hold on to the transaction ID until the payment shows up on your next bill.`,
    },
    {
      question: `How do I pay my ${A} bill with JazzCash?`,
      answer: `Bill Payment in the JazzCash app, then ${A} from the company list, then your reference number. Confirm the amount matches the duplicate you just opened before you authorise it. On a basic handset, *786# runs the same sequence over USSD.`,
    },

    /* ── Monthly / seasonal queries ─────────────────────────────────── */
    {
      question: `Can I check my ${A} March, April, or October bill here?`,
      answer: `This page returns the current cycle for your meter — the billing month is printed on the statement itself. PITC does not expose an archive of past months, so the practical answer is to save the PDF each month while it is available. A new bill generally appears on or shortly after the issue date shown at the top.`,
    },
    {
      question: `Why does my ${A} bill increase in summer?`,
      answer: `Cooling load, mostly. Air conditioning pushes monthly units up sharply, and because the tariff is stepped, those extra units are billed at a higher rate than the ones before them — the bill climbs faster than the consumption does. A positive FPA in the same month compounds it. Inverter units and, for TOU meters, running heavy appliances outside the evening peak are the two changes that measurably help. Across ${disco.regions.slice(0, 3).join(", ")} this is the sharpest seasonal swing in ${A}'s territory.`,
    },

    /* ── Reliability & data ──────────────────────────────────────────── */
    {
      question: `Does CheckBills.net store my ${A} bill data?`,
      answer: `No. There is no account, and the reference number is passed to PITC to render the bill rather than written to a database here. Recent lookups, if you use that convenience, live in your own browser's storage on your own device. Treat the number as account-sensitive regardless — it is enough on its own to view your bill.`,
    },
    {
      question: `How fast is ${A} bill retrieval on this page?`,
      answer: `A few seconds in normal conditions; the variable is PITC's own response time rather than anything on this end. Around billing dates the government portal slows noticeably. If a lookup fails, re-check the digits against the printed ${A} bill before retrying — a single transposed figure returns nothing.`,
    },

    /* ── Validity & official use ─────────────────────────────────────── */
    {
      question: `Can I use a ${A} duplicate bill for a bank or landlord?`,
      answer: `Frequently, yes. The duplicate carries the same reference, line items and amount as the original, which is what most banks and landlords are checking. Some institutions still insist on a stamped original, so ask before you rely on it.`,
    },
    {
      question: `Is ${A} duplicate bill valid for tax or tenancy proof?`,
      answer: `It often is, since it comes from the official PITC portal and reflects your ${A} account as the utility holds it. Acceptance is the authority's or landlord's call, not ours. Keeping payment confirmation messages alongside the PDF makes for a stronger record.`,
    },

    /* ── Errors & disputes ───────────────────────────────────────────── */
    {
      question: `What if my ${A} bill shows the wrong meter reading?`,
      answer: `Write down both readings as printed, then take it to ${A} — the helpline on the bill, or your subdivision office if it needs a meter inspection. This site shows exactly what PITC returns and has no ability to correct a reading or open a dispute for you.`,
    },
    {
      question: `How do I complain about ${A} billing or outages?`,
      answer: `Start with the ${A} helpline printed on your bill, or your nearest ${A} subdivision office for anything physical. If it stalls, escalate to PMDU or to NEPRA's consumer complaint portal at nepra.org.pk. We are an independent viewer with no access to ${A} account records and cannot lodge anything on your behalf.`,
    },

    /* ── Tariff & categories ──────────────────────────────────────────── */
    {
      question: `What is protected vs unprotected on my ${A} domestic bill?`,
      answer: `Protected means a household averaging 200 units a month or less, billed at NEPRA's subsidised slab rates. Go above that and you are unprotected, paying the full tariff — and the gap between the two is substantial. Your ${A} bill states which applies to you. Eligible households register through the Cross Subsidy Scheme at css.pitc.com.pk.`,
    },
    {
      question: `What is meter rent on my ${A} bill?`,
      answer: `A fixed monthly charge for the meter hardware itself, where it applies. It sits alongside the energy and tax lines on your ${A} duplicate and does not move with consumption.`,
    },
    {
      question: `What is LPS on my ${A} bill?`,
      answer: `Late Payment Surcharge — what gets added once the due date on your ${A} bill passes. That is why the bill quotes two amounts: the one payable in time, and the higher one after. Paying against the first figure means the second never applies.`,
    },

    /* ── SMS, alerts, access ─────────────────────────────────────────── */
    {
      question: `I did not receive my ${A} bill SMS — what now?`,
      answer: `The alert can fail simply because the mobile number on the account is out of date, or from an ordinary network hiccup. Your reference number retrieves the bill here regardless. Worth calling ${A} to correct the registered number so future cycles reach you.`,
    },
    {
      question: `Can I check my ${A} bill from outside Pakistan?`,
      answer: `Yes, provided the PITC server is reachable from where you are. Some overseas ISPs and VPN exit nodes are blocked by Pakistani government portals — if the bill will not load, a different network or turning the VPN off usually settles it.`,
    },

    /* ── Peak hours & TOU ─────────────────────────────────────────────── */
    {
      question: `What are ${A} peak hours for electricity?`,
      answer: `On a Time-of-Use meter in ${A} territory, the expensive band is generally 7 PM to 11 PM, with everything else billed off-peak. Moving cooling, ironing and laundry outside that window is where the saving is. If your meter is not TOU, the time of day changes nothing on the bill.`,
    },

    /* ── New connection & solar ─────────────────────────────────────────── */
    {
      question: `How do I apply for a new ${A} connection?`,
      answer: `Through enc.pitc.com.pk, the Electronic New Connection portal. Choose ${A}, complete the form, upload your documents, settle the demand notice online and follow the tracking number it gives you. Our walkthrough for this DISCO is at /enc-services/${a}.`,
    },
    {
      question: `Can I get solar net metering from ${A}?`,
      answer: `Yes — ${disco.name} (${A}) handles NEPRA-licensed net metering applications inside its territory. The sequence is: install the rooftop system, apply to ${A} for a bidirectional meter, then export surplus generation against what you import. Detail is under /guides/solar.`,
    },

    /* ── Service area ───────────────────────────────────────────────────── */
    {
      question: `Which areas does ${A} serve?`,
      answer: `${disco.name} (${A}) supplies ${disco.regions.slice(0, 5).join(", ")}${disco.regions.length > 5 ? ` and ${disco.regions.length - 5} further districts` : ""} under its NEPRA-licensed territory.`,
    },
  ];
}
