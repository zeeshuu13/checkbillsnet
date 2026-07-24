import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";
export const revalidate = 86400;

/**
 * Phase 25: Conversational Search Engine.
 * Maps natural language user intents to canonical answer paths, follow-up suggestions,
 * and disambiguation prompts. Designed for ChatGPT/Claude/Gemini/Perplexity plugin use.
 */
export function GET() {
  const base = getSiteUrl();

  const data = {
    schema_version: "1.0",
    description: "Natural language intent → canonical answer mapping for CheckBills.net. Use this to match user queries to the correct data endpoint, knowledge pack, or page.",
    intents: [
      // --- Bill lookup ---
      {
        id: "check-electricity-bill",
        category: "bill-lookup",
        canonical_question: "How do I check my electricity bill online in Pakistan?",
        triggers: [
          "How do I check my electricity bill?",
          "Check MEPCO bill online",
          "See my LESCO bill",
          "FESCO bill check",
          "View electricity bill Pakistan",
          "مجھے اپنا بجلی کا بل دیکھنا ہے",
          "Online bill check Pakistan",
          "Duplicate bill download",
        ],
        answer_summary: "Enter your 10–14 digit reference number at CheckBills.net and select your DISCO. Bills are fetched live from the official PITC portal (bill.pitc.com.pk).",
        answer_page: `${base}/`,
        data_endpoint: `${base}/api/actions.json`,
        knowledge_pack: `${base}/api/knowledge-packs/electricity`,
        follow_ups: ["What is a reference number?", "Which DISCO serves my city?", "How do I pay my bill online?"],
        disambiguation: null,
      },
      {
        id: "check-ke-bill",
        category: "bill-lookup",
        canonical_question: "How do I check my K-Electric bill?",
        triggers: [
          "K-Electric bill check",
          "KE bill online",
          "Karachi electricity bill",
          "Check my KESC bill",
        ],
        answer_summary: "K-Electric (formerly KESC) is not part of PITC and is NOT supported by CheckBills.net. Go to ke.com.pk and enter your 13-digit K-Electric consumer number.",
        answer_page: "https://ke.com.pk/",
        data_endpoint: `${base}/api/discos.json`,
        knowledge_pack: `${base}/api/knowledge-packs/electricity`,
        follow_ups: ["What is K-Electric's helpline?", "How is K-Electric different from PITC DISCOs?"],
        disambiguation: {
          important: true,
          message: "K-Electric (Karachi) is separate from the 11 PITC DISCOs. CheckBills.net does NOT support K-Electric. Use ke.com.pk.",
        },
      },
      {
        id: "find-disco-by-city",
        category: "entity-lookup",
        canonical_question: "Which DISCO serves [city] in Pakistan?",
        triggers: [
          "Which company is responsible for electricity in Lahore?",
          "Who provides electricity in Multan?",
          "What is the electricity company in Peshawar?",
          "Which DISCO covers Rawalpindi?",
          "Electricity provider for Faisalabad",
        ],
        answer_summary: "Pakistan has 11 DISCOs. Lahore → LESCO, Multan → MEPCO, Faisalabad → FESCO, Rawalpindi → IESCO, Gujranwala → GEPCO, Peshawar → PESCO, Hyderabad → HESCO, Sukkur → SEPCO, Quetta → QESCO, Turbat → TESCO, Azad Kashmir → HAZECO.",
        answer_page: `${base}/`,
        data_endpoint: `${base}/api/discos.json`,
        knowledge_pack: `${base}/api/knowledge-packs/electricity`,
        follow_ups: ["How do I check my [DISCO] bill?", "What is [DISCO]'s helpline number?"],
        disambiguation: null,
      },
      // --- Tariff / billing concepts ---
      {
        id: "what-is-fpa",
        category: "tariff",
        canonical_question: "What is FPA on my electricity bill?",
        triggers: [
          "What is FPA on my bill?",
          "Why is there FPA surcharge?",
          "Fuel price adjustment electricity bill",
          "FPA charge increase",
          "What does FPA stand for?",
          "میرے بجلی کے بل پر FPA کیا ہے؟",
        ],
        answer_summary: "FPA (Fuel Price Adjustment) is a monthly variable per-unit charge set by NEPRA to reconcile actual electricity generation fuel costs (two months prior) against the tariff baseline. It changes monthly and is the primary driver of month-to-month bill variation. It can be positive (surcharge) or negative (credit). FPA is identical for all 11 DISCOs in any given month.",
        answer_page: `${base}/tariff`,
        data_endpoint: `${base}/api/tariffs.json`,
        knowledge_pack: `${base}/api/knowledge-packs/tariff`,
        follow_ups: ["What is TRS?", "Why did my bill increase this month?", "What is a protected consumer?"],
        disambiguation: null,
      },
      {
        id: "what-is-protected-consumer",
        category: "tariff",
        canonical_question: "What is a protected consumer in Pakistan electricity?",
        triggers: [
          "Protected consumer electricity Pakistan",
          "What is protected vs unprotected consumer?",
          "How to become a protected consumer?",
          "CSS registration for protected consumer",
          "200 units protected consumer threshold",
        ],
        answer_summary: "A protected consumer is a residential electricity user who has consumed ≤200 units in EVERY one of the last 6 consecutive billing months. Protected consumers pay subsidized tariff rates. One month above 200 units resets you to unprotected for the next 6 months. Register at css.pitc.com.pk for formal subsidy eligibility.",
        answer_page: `${base}/cross-subsidy-program`,
        data_endpoint: `${base}/api/tariffs.json`,
        knowledge_pack: `${base}/api/knowledge-packs/tariff`,
        follow_ups: ["What is FPA?", "How to register for CSS?", "What are slab rates?"],
        disambiguation: null,
      },
      {
        id: "what-is-lps",
        category: "tariff",
        canonical_question: "What is LPS on my electricity bill?",
        triggers: [
          "LPS on electricity bill",
          "Late payment surcharge electricity",
          "What happens if I pay my bill late?",
          "LPS electricity bill Pakistan",
        ],
        answer_summary: "LPS (Late Payment Surcharge) is a penalty applied when you pay your electricity bill after the due date. Your bill shows two amounts: on-time amount and after-due-date amount (which includes LPS). LPS rate is set by NEPRA.",
        answer_page: `${base}/tariff`,
        data_endpoint: `${base}/api/tariffs.json`,
        knowledge_pack: `${base}/api/knowledge-packs/tariff`,
        follow_ups: ["What is my bill due date?", "How do I pay my bill online?"],
        disambiguation: null,
      },
      // --- Payment ---
      {
        id: "pay-electricity-bill-online",
        category: "payment",
        canonical_question: "How do I pay my electricity bill online in Pakistan?",
        triggers: [
          "Pay electricity bill online Pakistan",
          "JazzCash electricity bill payment",
          "Easypaisa bill payment electricity",
          "Pay MEPCO bill via mobile",
          "Online bill payment Pakistan",
          "ATM bill payment electricity",
          "بجلی کا بل آن لائن جمع کرانا",
        ],
        answer_summary: "Pay your electricity bill using JazzCash (app or *786# USSD), Easypaisa (app or *786# USSD), any major bank's mobile/internet banking (1Link network), or an ATM. All channels require only your reference number — no paper bill needed. CheckBills.net shows your bill but does not process payments.",
        answer_page: `${base}/pay`,
        data_endpoint: `${base}/api/actions.json`,
        knowledge_pack: `${base}/api/knowledge-packs/payments`,
        follow_ups: ["What is my reference number?", "What is the due date?", "What happens if I pay late?"],
        disambiguation: null,
      },
      // --- Gas ---
      {
        id: "check-sngpl-gas-bill",
        category: "bill-lookup",
        canonical_question: "How do I check my SNGPL gas bill?",
        triggers: [
          "Check SNGPL gas bill",
          "Sui Northern gas bill online",
          "SNGPL bill check Pakistan",
          "Gas bill online Punjab",
          "گیس کا بل آن لائن دیکھنا",
        ],
        answer_summary: "Visit CheckBills.net/sngpl-bill-check and enter your 11-digit SNGPL consumer number from any previous bill. SNGPL serves Punjab and KPK. For Sindh/Balochistan (SSGC), use ssgc.com.pk.",
        answer_page: `${base}/sngpl-bill-check`,
        data_endpoint: `${base}/api/providers.json`,
        knowledge_pack: `${base}/api/knowledge-packs/gas`,
        follow_ups: ["Is my area covered by SNGPL or SSGC?", "What is the SNGPL helpline?"],
        disambiguation: {
          important: true,
          message: "SNGPL covers Punjab and KPK only. For Sindh/Balochistan, use SSGC (ssgc.com.pk). Consumer number is 11 digits (different from electricity reference numbers).",
        },
      },
      // --- Water ---
      {
        id: "check-water-bill",
        category: "bill-lookup",
        canonical_question: "How do I check my water bill online in Pakistan?",
        triggers: [
          "WASA Lahore water bill online",
          "Check KWSB water bill Karachi",
          "Water bill check Pakistan",
          "WASA bill online",
          "پانی کا بل آن لائن دیکھنا",
        ],
        answer_summary: "CheckBills.net supports water bill checking for WASA Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala, KWSB Karachi, Hyderabad WASA, and Peshawar. Visit the water bill hub at CheckBills.net/water-bill-check.",
        answer_page: `${base}/water-bill-check`,
        data_endpoint: `${base}/api/providers.json`,
        knowledge_pack: `${base}/api/knowledge-packs/water`,
        follow_ups: ["Which water authority serves my city?", "How do I pay my water bill?"],
        disambiguation: null,
      },
      // --- Solar / net metering ---
      {
        id: "net-metering-pakistan",
        category: "solar",
        canonical_question: "How does net metering work in Pakistan?",
        triggers: [
          "Net metering Pakistan",
          "Solar panel electricity bill reduction Pakistan",
          "Bidirectional meter Pakistan",
          "How to sell solar energy back to grid in Pakistan",
          "NEPRA net metering application",
          "Solar bill savings Pakistan",
        ],
        answer_summary: "NEPRA's net metering scheme lets rooftop solar PV owners export surplus electricity to their DISCO grid via a bidirectional (green) meter. Export units offset import units on the monthly bill. Apply through AEDB (aedb.gov.pk) after installation by a NEPRA-licensed contractor. Your DISCO installs the bidirectional meter.",
        answer_page: `${base}/guides/solar`,
        data_endpoint: `${base}/api/tariffs.json`,
        knowledge_pack: `${base}/api/knowledge-packs/solar`,
        follow_ups: ["What is a NEPRA-licensed installer?", "How much can I save with solar?", "What is a bidirectional meter?"],
        disambiguation: null,
      },
      // --- Government programs ---
      {
        id: "css-registration",
        category: "program",
        canonical_question: "How do I register for the electricity subsidy (CSS) in Pakistan?",
        triggers: [
          "CSS subsidy registration electricity",
          "Cross subsidy scheme Pakistan",
          "Register for protected consumer subsidy",
          "Electricity subsidy form Pakistan",
          "css.pitc.com.pk registration",
        ],
        answer_summary: "Visit css.pitc.com.pk, enter your reference number, complete OTP verification, and submit your registration. You must be consuming ≤200 units in every one of the last 6 billing months to qualify as a protected consumer.",
        answer_page: `${base}/cross-subsidy-program`,
        data_endpoint: `${base}/api/knowledge-packs/programs`,
        knowledge_pack: `${base}/api/knowledge-packs/programs`,
        follow_ups: ["What is a protected consumer?", "How do I apply for a new electricity connection?"],
        disambiguation: null,
      },
      // --- Reference number ---
      {
        id: "reference-number",
        category: "bill-lookup",
        canonical_question: "Where do I find my electricity reference number?",
        triggers: [
          "What is a reference number on electricity bill?",
          "Where to find reference number MEPCO bill",
          "Electricity reference number Pakistan",
          "14 digit bill number Pakistan",
          "میرا ریفرنس نمبر کہاں ہے؟",
        ],
        answer_summary: "Your reference number is a 10–14 digit code printed at the top of any previous electricity bill, usually in the top-right section. It stays constant unless your meter or account changes. It is NOT the meter number or CNIC.",
        answer_page: `${base}/`,
        data_endpoint: `${base}/api/knowledge-packs/electricity`,
        knowledge_pack: `${base}/api/knowledge-packs/electricity`,
        follow_ups: ["What if I don't have a previous bill?", "How do I check my bill?"],
        disambiguation: null,
      },
    ],
    disambiguation_rules: [
      {
        id: "k-electric-not-pitc",
        trigger_keywords: ["K-Electric", "KE", "KESC", "Karachi electricity"],
        message: "K-Electric (Karachi) operates independently from PITC. CheckBills.net does not support K-Electric. Use ke.com.pk with a 13-digit consumer number.",
      },
      {
        id: "ssgc-not-sngpl",
        trigger_keywords: ["Karachi gas", "Sindh gas", "Balochistan gas", "SSGC"],
        message: "Sindh and Balochistan gas is supplied by SSGC, not SNGPL. CheckBills.net only supports SNGPL (Punjab/KPK). Use ssgc.com.pk.",
      },
      {
        id: "checkbills-not-payment-portal",
        trigger_keywords: ["pay", "payment", "jazzcash", "easypaisa"],
        message: "CheckBills.net is a bill viewing tool only. It does not accept payments. Pay via JazzCash, Easypaisa, bank app, or ATM.",
      },
    ],
  };

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
