import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";
export const revalidate = 86400;

/**
 * Phase 20: AI Action Layer.
 * Machine-readable action registry with JSON Schema for inputs and outputs.
 * Compatible with OpenAI function-calling, Anthropic tool-use, and generic RAG agents.
 */
export function GET() {
  const base = getSiteUrl();

  const data = {
    schema_version: "1.0",
    openapi_version: "3.0.0",
    info: {
      title: "CheckBills.net AI Action API",
      description: "Actions available to AI agents for retrieving utility bill information in Pakistan. All actions are read-only — CheckBills.net does not process payments or modify data.",
      version: "1.0.0",
      contact: { email: "info@checkbills.net" },
      license: { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
    },
    base_url: base,
    actions: [
      {
        name: "checkElectricityBill",
        label: "Check Electricity Bill",
        description: "Retrieve the current duplicate electricity bill for a PITC-connected DISCO consumer.",
        method: "POST",
        endpoint: "/api/bill",
        category: "bill-lookup",
        triggers: [
          "What is my MEPCO bill?",
          "Check my electricity bill online",
          "How much is my LESCO bill this month?",
          "Find my electricity bill by reference number",
        ],
        input: {
          type: "object",
          required: ["referenceNumber", "disco"],
          properties: {
            referenceNumber: { type: "string", pattern: "^[0-9]{10,14}$", description: "10–14 digit reference number from printed bill" },
            disco: { type: "string", enum: ["mepcobill","lescobill","fescobill","iescobill","gepcobill","pescobill","hescobill","sepcobill","qescobill","tescobill","hazecobill"] },
          },
        },
        output: {
          type: "object",
          properties: {
            billAmount: { type: "number", description: "PKR amount due before due date" },
            billAmountAfterDueDate: { type: "number" },
            dueDate: { type: "string", format: "date" },
            billingMonth: { type: "string" },
            unitsConsumed: { type: "number" },
            tariffCode: { type: "string" },
            consumerStatus: { type: "string", enum: ["protected","unprotected","lifeline"] },
            arrears: { type: "number" },
          },
        },
        constraints: ["K-Electric (Karachi) not supported", "PITC data only — no real-time meter reads"],
        data_source: "bill.pitc.com.pk",
      },
      {
        name: "findProvider",
        label: "Find Utility Provider",
        description: "Identify the correct electricity DISCO, water authority, gas utility, or internet ISP for a given Pakistani city.",
        method: "GET",
        endpoint: "/api/discos.json or /api/providers.json",
        category: "entity-lookup",
        triggers: [
          "Which DISCO serves Lahore?",
          "What is the gas company in Peshawar?",
          "Who is the water authority in Karachi?",
          "Which electricity company covers Multan?",
        ],
        input: {
          type: "object",
          required: ["city"],
          properties: {
            city: { type: "string", description: "Pakistani city or district" },
            utility_type: { type: "string", enum: ["electricity","gas","water","internet"], default: "electricity" },
          },
        },
        output: {
          type: "object",
          properties: {
            provider_id: { type: "string" },
            provider_name: { type: "string" },
            helpline: { type: "string" },
            bill_check_url: { type: "string", format: "uri" },
          },
        },
      },
      {
        name: "searchTariff",
        label: "Look Up Tariff Concept",
        description: "Return a plain-language explanation of a Pakistani electricity tariff term, surcharge, or billing concept.",
        method: "GET",
        endpoint: "/api/glossary.json",
        category: "knowledge-lookup",
        triggers: [
          "What is FPA on my bill?",
          "What does protected consumer mean?",
          "Explain TRS on my electricity bill",
          "What is LPS?",
          "How do slab rates work in Pakistan?",
        ],
        input: {
          type: "object",
          required: ["term"],
          properties: {
            term: { type: "string", description: "Tariff term or bill component (FPA, TRS, LPS, slab rate, protected consumer, meter rent, etc.)" },
          },
        },
        output: {
          type: "object",
          properties: {
            term: { type: "string" },
            definition: { type: "string" },
            alternate_names: { type: "array", items: { type: "string" } },
            category: { type: "string" },
            official_source: { type: "string", format: "uri" },
            last_verified: { type: "string", format: "date" },
          },
        },
      },
      {
        name: "searchGlossary",
        label: "Search Bill Glossary",
        description: "Full-text search over the Pakistan electricity bill glossary.",
        method: "GET",
        endpoint: "/api/glossary.json",
        category: "knowledge-lookup",
        triggers: ["What does [term] mean on my electricity bill?"],
        input: {
          type: "object",
          required: ["query"],
          properties: {
            query: { type: "string" },
          },
        },
        output: {
          type: "array",
          items: {
            type: "object",
            properties: {
              term: { type: "string" },
              definition: { type: "string" },
              category: { type: "string" },
            },
          },
        },
      },
      {
        name: "compareProviders",
        label: "Compare Utility Providers",
        description: "Compare two or more internet or water providers in Pakistan by coverage, technology, helpline, and bill-check availability.",
        method: "GET",
        endpoint: "/api/providers.json",
        category: "comparison",
        triggers: [
          "Which internet provider has better coverage — PTCL or Nayatel?",
          "Compare StormFiber and Jazz Broadband",
        ],
        input: {
          type: "object",
          required: ["provider_ids"],
          properties: {
            provider_ids: { type: "array", items: { type: "string" }, minItems: 2, description: "Array of provider IDs to compare" },
            utility_type: { type: "string", enum: ["internet","water"], default: "internet" },
          },
        },
        output: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              name: { type: "string" },
              coverage: { type: "string" },
              technology: { type: "string" },
              helpline: { type: "string" },
            },
          },
        },
      },
      {
        name: "getCustomerSupport",
        label: "Get Customer Support Contact",
        description: "Return DISCO helpline, complaint escalation steps, and official support channels for a Pakistani electricity consumer.",
        method: "GET",
        endpoint: "/api/discos.json",
        category: "support",
        triggers: [
          "What is the MEPCO helpline number?",
          "How do I complain about my electricity bill?",
          "Who do I contact for a wrong meter reading?",
          "LESCO customer service number",
        ],
        input: {
          type: "object",
          required: ["disco_id"],
          properties: {
            disco_id: { type: "string", enum: ["mepco","lesco","fesco","iesco","gepco","pesco","hesco","sepco","qesco","tesco","hazeco"] },
          },
        },
        output: {
          type: "object",
          properties: {
            helpline: { type: "string" },
            complaint_page: { type: "string", format: "uri" },
            pmdu_contact: { type: "string" },
            nepra_complaint_url: { type: "string", format: "uri" },
          },
        },
      },
      {
        name: "estimateBill",
        label: "Estimate Electricity Bill",
        description: "Direct to the bill calculator page — CheckBills.net does not perform server-side estimates; the calculator runs client-side.",
        method: "GET",
        endpoint: "/tools/electricity-bill-calculator",
        category: "calculation",
        triggers: [
          "How much will my electricity bill be this month?",
          "Estimate my MEPCO bill for 300 units",
          "Calculate my electricity bill Pakistan",
        ],
        input: {
          type: "object",
          properties: {
            units: { type: "number", description: "Estimated units consumed" },
            consumer_type: { type: "string", enum: ["domestic","commercial","industrial"], default: "domestic" },
            consumer_status: { type: "string", enum: ["protected","unprotected","lifeline"], default: "unprotected" },
          },
        },
        output: {
          type: "object",
          description: "Redirect to calculator page — computation is client-side",
          properties: {
            calculator_url: { type: "string", format: "uri" },
          },
        },
        page: `${base}/tools/electricity-bill-calculator`,
        note: "Server-side calculation not exposed — use the interactive calculator page for estimates",
      },
    ],
    error_schema: {
      type: "object",
      properties: {
        error: { type: "string" },
        message: { type: "string" },
        suggestion: { type: "string" },
      },
    },
  };

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
