import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";
export const revalidate = 86400;

export function GET() {
  const base = getSiteUrl();

  const data = {
    schema_version: "1.0",
    protocol: "mcp-compatible",
    description: "Available tools on CheckBills.net for AI agents. Each tool describes its capability, input parameters, output schema, and the endpoint or page that implements it.",
    tools: [
      {
        name: "check_electricity_bill",
        description: "Look up a duplicate electricity bill for any of Pakistan's 11 DISCOs using a reference number. Returns bill amount, due date, units consumed, and billing month.",
        category: "bill-lookup",
        input_schema: {
          type: "object",
          required: ["reference_number", "disco_id"],
          properties: {
            reference_number: { type: "string", description: "10–14 digit reference number from the consumer's printed bill", pattern: "^[0-9]{10,14}$" },
            disco_id: { type: "string", enum: ["mepco","lesco","fesco","iesco","gepco","pesco","hesco","sepco","qesco","tesco","hazeco"], description: "DISCO identifier (lowercase)" },
          },
        },
        output_schema: {
          type: "object",
          properties: {
            bill_amount_due: { type: "number", description: "PKR amount payable before due date" },
            bill_amount_after_due: { type: "number", description: "PKR amount if paid after due date (includes LPS)" },
            due_date: { type: "string", format: "date" },
            billing_month: { type: "string" },
            units_consumed: { type: "number" },
            tariff_category: { type: "string" },
            consumer_status: { type: "string", enum: ["protected", "unprotected", "lifeline"] },
          },
        },
        endpoint: `${base}/api/bill`,
        page: `${base}/mepco-bill-check`,
        method: "POST",
        latency_ms: "3000–8000",
        data_source: "PITC (bill.pitc.com.pk)",
        note: "K-Electric (Karachi) is not supported — use ke.com.pk",
      },
      {
        name: "check_sngpl_gas_bill",
        description: "Look up a Sui Northern Gas Pipelines (SNGPL) bill for Punjab or KPK consumers using an 11-digit consumer number.",
        category: "bill-lookup",
        input_schema: {
          type: "object",
          required: ["consumer_number"],
          properties: {
            consumer_number: { type: "string", description: "11-digit SNGPL consumer number", pattern: "^[0-9]{11}$" },
          },
        },
        output_schema: {
          type: "object",
          properties: {
            bill_amount: { type: "number" },
            due_date: { type: "string", format: "date" },
            billing_month: { type: "string" },
            units_consumed: { type: "number" },
          },
        },
        page: `${base}/sngpl-bill-check`,
        data_source: "SNGPL official portal",
        note: "SSGC (Sindh/Balochistan) not supported — use ssgc.com.pk",
      },
      {
        name: "find_disco",
        description: "Given a city or district name, identify the correct DISCO that serves that area.",
        category: "entity-lookup",
        input_schema: {
          type: "object",
          required: ["city_or_district"],
          properties: {
            city_or_district: { type: "string", description: "Pakistani city or district name (e.g. 'Lahore', 'Multan', 'Swat')" },
          },
        },
        output_schema: {
          type: "object",
          properties: {
            disco_id: { type: "string" },
            disco_name: { type: "string" },
            acronym: { type: "string" },
            bill_check_page: { type: "string", format: "uri" },
            helpline: { type: "string" },
          },
        },
        data_endpoint: `${base}/api/discos.json`,
      },
      {
        name: "lookup_tariff",
        description: "Explain a tariff concept, surcharge, or billing term from Pakistan's electricity system.",
        category: "knowledge-lookup",
        input_schema: {
          type: "object",
          required: ["term"],
          properties: {
            term: { type: "string", description: "Term to look up (e.g. 'FPA', 'protected consumer', 'LPS', 'slab rate', 'TRS')" },
          },
        },
        output_schema: {
          type: "object",
          properties: {
            term: { type: "string" },
            definition: { type: "string" },
            alternate_names: { type: "array", items: { type: "string" } },
            official_source: { type: "string", format: "uri" },
          },
        },
        data_endpoint: `${base}/api/glossary.json`,
        page: `${base}/tariff`,
      },
      {
        name: "search_faq",
        description: "Search for a question about Pakistani electricity bills, gas, water, payments, or government programs.",
        category: "knowledge-lookup",
        input_schema: {
          type: "object",
          required: ["query"],
          properties: {
            query: { type: "string", description: "Natural language question about utility bills in Pakistan" },
            category: { type: "string", enum: ["electricity","gas","water","tariff","payment","program","general"], description: "Optional category filter" },
          },
        },
        output_schema: {
          type: "object",
          properties: {
            matched_question: { type: "string" },
            answer: { type: "string" },
            source_page: { type: "string", format: "uri" },
            confidence: { type: "string", enum: ["exact","semantic","partial"] },
          },
        },
        data_endpoint: `${base}/api/faq.json`,
      },
      {
        name: "find_water_provider",
        description: "Find the water utility provider and bill check page for a Pakistani city.",
        category: "entity-lookup",
        input_schema: {
          type: "object",
          required: ["city"],
          properties: {
            city: { type: "string", description: "Pakistani city (e.g. 'Lahore', 'Karachi', 'Rawalpindi')" },
          },
        },
        output_schema: {
          type: "object",
          properties: {
            provider_id: { type: "string" },
            provider_name: { type: "string" },
            city: { type: "string" },
            bill_check_page: { type: "string", format: "uri" },
            helpline: { type: "string" },
          },
        },
        data_endpoint: `${base}/api/providers.json`,
      },
      {
        name: "find_internet_provider",
        description: "Find internet bill check page and account details for a Pakistani ISP.",
        category: "entity-lookup",
        input_schema: {
          type: "object",
          required: ["provider_name"],
          properties: {
            provider_name: { type: "string", description: "ISP name (e.g. 'PTCL', 'Nayatel', 'StormFiber')" },
          },
        },
        output_schema: {
          type: "object",
          properties: {
            provider_id: { type: "string" },
            bill_check_page: { type: "string", format: "uri" },
            account_id_format: { type: "string" },
            helpline: { type: "string" },
          },
        },
        data_endpoint: `${base}/api/providers.json`,
      },
      {
        name: "get_knowledge_pack",
        description: "Retrieve a comprehensive knowledge pack on a major topic covering definitions, FAQs, key facts, misconceptions, and official references.",
        category: "knowledge-lookup",
        input_schema: {
          type: "object",
          required: ["topic"],
          properties: {
            topic: { type: "string", enum: ["electricity","tariff","payments","gas","water","internet","solar","programs"], description: "Topic to retrieve" },
          },
        },
        output_schema: {
          type: "object",
          properties: {
            topic: { type: "string" },
            summary: { type: "string" },
            definitions: { type: "array" },
            faqs: { type: "array" },
            key_facts: { type: "array" },
            misconceptions: { type: "array" },
            official_references: { type: "array" },
          },
        },
        data_endpoint: `${base}/api/knowledge-packs/electricity`,
        note: "Replace 'electricity' with the desired topic slug",
      },
      {
        name: "get_customer_support",
        description: "Find DISCO helpline number, complaint process, and escalation path for an electricity consumer.",
        category: "support",
        input_schema: {
          type: "object",
          required: ["disco_id"],
          properties: {
            disco_id: { type: "string", enum: ["mepco","lesco","fesco","iesco","gepco","pesco","hesco","sepco","qesco","tesco","hazeco"] },
          },
        },
        output_schema: {
          type: "object",
          properties: {
            helpline: { type: "string" },
            complaint_page: { type: "string", format: "uri" },
            escalation: { type: "array", items: { type: "string" } },
          },
        },
        page: `${base}/complaints`,
        data_endpoint: `${base}/api/discos.json`,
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
