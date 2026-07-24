import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";
export const revalidate = 86400;

/**
 * Phase 28: OpenAPI 3.0 spec.
 * Used by ChatGPT plugins, Claude connectors, and API consumers.
 */
export function GET() {
  const base = getSiteUrl();

  const spec = {
    openapi: "3.0.0",
    info: {
      title: "CheckBills.net API",
      description: "Read-only API for Pakistan utility bill information. Provides DISCO registry, NEPRA tariff data, FAQ/glossary, knowledge packs, conversational mappings, and live electricity bill lookup (via PITC). All data APIs are statically cached and CC BY 4.0 licensed. CheckBills.net does not process payments.",
      version: "1.0.0",
      contact: { name: "CheckBills.net", email: "info@checkbills.net", url: "https://checkbills.net" },
      license: { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
      "x-llm-summary": "CheckBills.net is Pakistan's leading electricity bill checker. It serves duplicate bills for all 11 DISCOs via PITC. It is NOT affiliated with WAPDA, NEPRA, PITC, or any DISCO. K-Electric (Karachi) is not supported.",
    },
    servers: [{ url: base, description: "CheckBills.net production" }],
    paths: {
      "/api/discos.json": {
        get: {
          operationId: "getDiscos",
          summary: "List all 11 Pakistani electricity DISCOs",
          description: "Returns all 11 DISCOs with region, helpline, established year, billing portal, and Wikipedia link.",
          responses: {
            "200": {
              description: "DISCO registry",
              content: { "application/json": { schema: { $ref: "#/components/schemas/DiscoRegistry" } } },
            },
          },
          tags: ["discos"],
        },
      },
      "/api/tariffs.json": {
        get: {
          operationId: "getTariffs",
          summary: "NEPRA tariff structure for Pakistan electricity",
          description: "Returns residential and commercial slab rates, variable surcharges (FPA, TRS, GST, LPS, meter rent), TOU hours, and net metering rules.",
          responses: {
            "200": {
              description: "Tariff structure",
              content: { "application/json": { schema: { $ref: "#/components/schemas/TariffStructure" } } },
            },
          },
          tags: ["tariff"],
        },
      },
      "/api/glossary.json": {
        get: {
          operationId: "getGlossary",
          summary: "Electricity billing glossary (25+ terms)",
          description: "Returns a schema.org DefinedTermSet with definitions for all electricity bill components (FPA, TRS, LPS, slab rate, protected consumer, meter rent, etc.).",
          responses: {
            "200": {
              description: "Glossary",
              content: { "application/json": { schema: { $ref: "#/components/schemas/GlossaryResponse" } } },
            },
          },
          tags: ["knowledge"],
        },
      },
      "/api/faq.json": {
        get: {
          operationId: "getFaq",
          summary: "FAQ bank and LLM-ready answer blocks",
          description: "Returns 53+ Q&As grouped by topic and 8 LLM-ready answer blocks with direct answers, key facts, misconceptions, and official sources.",
          responses: {
            "200": {
              description: "FAQ and answer blocks",
              content: { "application/json": { schema: { type: "object" } } },
            },
          },
          tags: ["knowledge"],
        },
      },
      "/api/providers.json": {
        get: {
          operationId: "getProviders",
          summary: "Water, internet, and gas provider registry",
          description: "Returns water utilities (WASA/KWSB), internet ISPs, and gas companies (SNGPL/SSGC) with coverage and bill check page URLs.",
          responses: {
            "200": {
              description: "Provider registry",
              content: { "application/json": { schema: { type: "object" } } },
            },
          },
          tags: ["providers"],
        },
      },
      "/api/entities.json": {
        get: {
          operationId: "getEntities",
          summary: "Named entity registry (50+ entities)",
          description: "Returns all named entities in the CheckBills.net knowledge graph with schema.org type, alternate names, description, sameAs links, and relationships.",
          responses: {
            "200": { description: "Entity registry", content: { "application/json": { schema: { type: "object" } } } },
          },
          tags: ["knowledge-graph"],
        },
      },
      "/api/knowledge-graph.json": {
        get: {
          operationId: "getKnowledgeGraph",
          summary: "Entity knowledge graph (nodes + edges)",
          description: "Returns the full entity knowledge graph with typed nodes (Organization, RegulatedEntity, Concept) and typed edges (regulates, owned_by, governs, etc.).",
          responses: {
            "200": { description: "Knowledge graph", content: { "application/json": { schema: { type: "object" } } } },
          },
          tags: ["knowledge-graph"],
        },
      },
      "/api/conversations.json": {
        get: {
          operationId: "getConversations",
          summary: "Natural language intent to answer mappings",
          description: "Maps natural language user queries to canonical answers, data endpoints, knowledge packs, and follow-up suggestions. Designed for chatbot and plugin use.",
          responses: {
            "200": { description: "Conversational mappings", content: { "application/json": { schema: { type: "object" } } } },
          },
          tags: ["ai"],
        },
      },
      "/api/knowledge-packs/{topic}": {
        get: {
          operationId: "getKnowledgePack",
          summary: "Topic knowledge pack (definitions, FAQs, key facts, misconceptions)",
          description: "Returns a comprehensive, self-contained knowledge pack for a major topic. Suitable for LLM context injection and RAG retrieval.",
          parameters: [
            {
              name: "topic",
              in: "path",
              required: true,
              schema: { type: "string", enum: ["electricity", "tariff", "payments", "gas", "water", "internet", "solar", "programs"] },
              description: "Topic slug",
            },
          ],
          responses: {
            "200": { description: "Knowledge pack", content: { "application/json": { schema: { type: "object" } } } },
            "404": { description: "Topic not found" },
          },
          tags: ["knowledge"],
        },
      },
      "/api/actions.json": {
        get: {
          operationId: "getActions",
          summary: "AI action registry with JSON Schema",
          description: "Returns all available actions for AI agents: bill lookup, provider lookup, tariff lookup, glossary search, comparison, and support. Each action includes input/output schemas and natural language triggers.",
          responses: {
            "200": { description: "Action registry", content: { "application/json": { schema: { type: "object" } } } },
          },
          tags: ["ai"],
        },
      },
      "/api/bill": {
        post: {
          operationId: "checkBill",
          summary: "Check electricity bill (live PITC lookup)",
          description: "Fetch the current electricity bill for a PITC-registered DISCO consumer using their reference number. Data is retrieved live from bill.pitc.com.pk. K-Electric is not supported.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["referenceNumber", "disco"],
                  properties: {
                    referenceNumber: { type: "string", pattern: "^[0-9]{10,14}$", description: "10–14 digit reference number from printed bill" },
                    disco: { type: "string", enum: ["mepcobill", "lescobill", "fescobill", "iescobill", "gepcobill", "pescobill", "hescobill", "sepcobill", "qescobill", "tescobill", "hazecobill"] },
                  },
                },
              },
            },
          },
          responses: {
            "200": { description: "Bill data", content: { "application/json": { schema: { type: "object" } } } },
            "404": { description: "Bill not found for the given reference number" },
          },
          tags: ["bill-lookup"],
        },
      },
      "/mcp/context.json": {
        get: {
          operationId: "getMcpContext",
          summary: "MCP context (site overview for AI agents)",
          description: "Bootstrap context for AI agents using Model Context Protocol conventions. Describes coverage, data APIs, authority hubs, and trust signals.",
          responses: {
            "200": { description: "MCP context", content: { "application/json": { schema: { type: "object" } } } },
          },
          tags: ["ai"],
        },
      },
      "/mcp/tools.json": {
        get: {
          operationId: "getMcpTools",
          summary: "Available tools for AI agents (MCP-compatible)",
          responses: {
            "200": { description: "Tool registry", content: { "application/json": { schema: { type: "object" } } } },
          },
          tags: ["ai"],
        },
      },
      "/agent-map.json": {
        get: {
          operationId: "getAgentMap",
          summary: "Navigation map for autonomous agents",
          description: "Full traversal graph with routing decision tree, node descriptions, required inputs, and disambiguation rules.",
          responses: {
            "200": { description: "Agent map", content: { "application/json": { schema: { type: "object" } } } },
          },
          tags: ["ai"],
        },
      },
      "/semantic-index.json": {
        get: {
          operationId: "getSemanticIndex",
          summary: "Semantic embedding index (RAG-ready chunks)",
          responses: {
            "200": { description: "Semantic chunks", content: { "application/json": { schema: { type: "object" } } } },
          },
          tags: ["ai"],
        },
      },
      "/llms.txt": {
        get: {
          operationId: "getLlmsTxt",
          summary: "LLMs.txt — human-readable site overview for LLMs (llmstxt.org spec)",
          responses: {
            "200": { description: "LLMs.txt content", content: { "text/plain": { schema: { type: "string" } } } },
          },
          tags: ["ai"],
        },
      },
    },
    components: {
      schemas: {
        DiscoRegistry: {
          type: "object",
          properties: {
            schema_version: { type: "string" },
            discos: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: { type: "string" },
                  name: { type: "string" },
                  acronym: { type: "string" },
                  province: { type: "string" },
                  helpline: { type: "string" },
                  billingPortal: { type: "string", format: "uri" },
                  checkBillsPage: { type: "string", format: "uri" },
                  wikipedia: { type: "string", format: "uri" },
                },
              },
            },
          },
        },
        TariffStructure: {
          type: "object",
          properties: {
            schema_version: { type: "string" },
            disclaimer: { type: "string" },
            categories: { type: "object" },
            surcharges: { type: "array" },
            net_metering: { type: "object" },
            tou: { type: "object" },
          },
        },
        GlossaryResponse: {
          type: "object",
          properties: {
            "@type": { type: "string", example: "DefinedTermSet" },
            hasDefinedTerm: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  "@type": { type: "string", example: "DefinedTerm" },
                  name: { type: "string" },
                  description: { type: "string" },
                  termCode: { type: "string" },
                  alternateName: { type: "array", items: { type: "string" } },
                  category: { type: "string" },
                  inDefinedTermSet: { type: "string" },
                  officialSource: { type: "string", format: "uri" },
                  lastVerified: { type: "string", format: "date" },
                },
              },
            },
          },
        },
      },
    },
    tags: [
      { name: "discos", description: "Pakistan electricity distribution companies" },
      { name: "tariff", description: "NEPRA tariff structure and surcharges" },
      { name: "knowledge", description: "FAQ, glossary, and knowledge packs" },
      { name: "knowledge-graph", description: "Entity registry and knowledge graph" },
      { name: "providers", description: "Water, internet, and gas providers" },
      { name: "bill-lookup", description: "Live bill retrieval via PITC" },
      { name: "ai", description: "AI agent resources: MCP, actions, conversations, agent map" },
    ],
    "x-logo": { url: "https://checkbills.net/logo.png", altText: "CheckBills.net" },
    "x-ai-purpose": "This API is designed for AI agent integration. Start with /mcp/context.json for bootstrap context, then use /agent-map.json for routing decisions.",
    "x-k-electric-note": "K-Electric (Karachi) is NOT supported by this API. For K-Electric, use ke.com.pk.",
  };

  return NextResponse.json(spec, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
