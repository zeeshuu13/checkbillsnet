import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { DISCOS } from "@/lib/data/discos";
import { WATER_PROVIDERS } from "@/lib/data/waterProviders";
import { INTERNET_PROVIDERS } from "@/lib/data/internetProviders";

export const dynamic = "force-static";
export const revalidate = 86400;

export function GET() {
  const base = getSiteUrl();

  const data = {
    schema_version: "1.0",
    protocol: "mcp-compatible",
    description: "Resource directory for CheckBills.net. Each resource is a retrievable data object that an AI agent can access. Resources are grouped by type.",
    resource_groups: [
      {
        id: "disco-pages",
        type: "WebPage",
        label: "DISCO Bill Check Pages",
        description: "One page per DISCO. Enter a reference number to retrieve the official PITC duplicate bill.",
        count: DISCOS.length,
        resources: DISCOS.map((d) => ({
          uri: `${base}/${d.id}-bill-check`,
          id: d.id,
          name: `${d.name} Bill Check`,
          mime_type: "text/html",
          primary_entity: d.name,
          acronym: d.acronym,
          input_required: "reference_number (10–14 digits)",
          data_source: `https://bill.pitc.com.pk/${d.pitcBillPath}`,
        })),
      },
      {
        id: "data-apis",
        type: "Dataset",
        label: "Structured Data APIs",
        description: "Machine-readable JSON datasets for AI retrieval, vector indexing, and RAG pipelines.",
        resources: [
          { uri: `${base}/api/discos.json`, id: "discos", name: "DISCO Registry", mime_type: "application/json", schema: "https://schema.org/Organization" },
          { uri: `${base}/api/entities.json`, id: "entities", name: "Entity Registry", mime_type: "application/json", schema: "https://schema.org/Thing" },
          { uri: `${base}/api/tariffs.json`, id: "tariffs", name: "Tariff Structure", mime_type: "application/json", schema: "https://schema.org/Dataset" },
          { uri: `${base}/api/providers.json`, id: "providers", name: "Utility Providers", mime_type: "application/json", schema: "https://schema.org/Organization" },
          { uri: `${base}/api/faq.json`, id: "faq", name: "FAQ Bank + Answer Blocks", mime_type: "application/json", schema: "https://schema.org/FAQPage" },
          { uri: `${base}/api/glossary.json`, id: "glossary", name: "Glossary", mime_type: "application/json", schema: "https://schema.org/DefinedTermSet" },
          { uri: `${base}/api/knowledge-graph.json`, id: "knowledge-graph", name: "Knowledge Graph", mime_type: "application/json" },
          { uri: `${base}/api/actions.json`, id: "actions", name: "Action Schemas", mime_type: "application/json" },
          { uri: `${base}/api/conversations.json`, id: "conversations", name: "Conversational Mappings", mime_type: "application/json" },
        ],
      },
      {
        id: "knowledge-packs",
        type: "KnowledgePack",
        label: "Topic Knowledge Packs",
        description: "Self-contained knowledge packs covering each major topic with definitions, FAQs, key facts, and misconceptions.",
        resources: [
          "electricity","tariff","payments","gas","water","internet","solar","programs",
        ].map((slug) => ({
          uri: `${base}/api/knowledge-packs/${slug}`,
          id: `knowledge-pack-${slug}`,
          name: `${slug.charAt(0).toUpperCase() + slug.slice(1)} Knowledge Pack`,
          mime_type: "application/json",
        })),
      },
      {
        id: "navigation-resources",
        type: "NavigationResource",
        label: "Agent Navigation Files",
        description: "Files designed for autonomous agent traversal and semantic retrieval.",
        resources: [
          { uri: `${base}/llms.txt`, id: "llms-txt", name: "LLMs.txt (llmstxt.org spec)", mime_type: "text/plain" },
          { uri: `${base}/agent-map.json`, id: "agent-map", name: "Agent Navigation Map", mime_type: "application/json" },
          { uri: `${base}/semantic-index.json`, id: "semantic-index", name: "Semantic Content Index", mime_type: "application/json" },
          { uri: `${base}/topic-map.json`, id: "topic-map", name: "Topic Cluster Map", mime_type: "application/json" },
          { uri: `${base}/content-index.json`, id: "content-index", name: "Full Content Index", mime_type: "application/json" },
          { uri: `${base}/mcp/context.json`, id: "mcp-context", name: "MCP Context", mime_type: "application/json" },
          { uri: `${base}/mcp/tools.json`, id: "mcp-tools", name: "MCP Tools", mime_type: "application/json" },
          { uri: `${base}/sitemap.xml`, id: "sitemap", name: "XML Sitemap", mime_type: "application/xml" },
          { uri: `${base}/robots.txt`, id: "robots", name: "Robots.txt", mime_type: "text/plain" },
        ],
      },
      {
        id: "water-pages",
        type: "WebPage",
        label: "Water Bill Check Pages",
        count: WATER_PROVIDERS.length,
        resources: WATER_PROVIDERS.map((p) => ({
          uri: `${base}/water-bill-check/${p.id}`,
          id: p.id,
          name: `${p.name} Water Bill Check`,
          mime_type: "text/html",
          city: p.city,
          province: p.province,
        })),
      },
      {
        id: "internet-pages",
        type: "WebPage",
        label: "Internet Bill Check Pages",
        count: INTERNET_PROVIDERS.length,
        resources: INTERNET_PROVIDERS.map((p) => ({
          uri: `${base}/internet-bill-check/${p.id}`,
          id: p.id,
          name: `${p.name} Internet Bill Check`,
          mime_type: "text/html",
          coverage: p.coverage,
        })),
      },
    ],
    total_resources:
      DISCOS.length + WATER_PROVIDERS.length + INTERNET_PROVIDERS.length + 9 + 8 + 9,
  };

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
