import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { DISCOS } from "@/lib/data/discos";
import { WATER_PROVIDERS } from "@/lib/data/waterProviders";
import { INTERNET_PROVIDERS } from "@/lib/data/internetProviders";
import { getAllKnowledgePackIds } from "@/lib/content/knowledgePacks";

export const dynamic = "force-static";
export const revalidate = 86400;

/**
 * Phase 21: Full Content Index.
 * Comprehensive catalogue of every URL on CheckBills.net with metadata for AI agent
 * traversal, structured crawling, and content planning.
 */
export function GET() {
  const base = getSiteUrl();

  const pages = [
    // Core pages
    { url: `${base}/`, title: "Pakistan Electricity Bill Check — All DISCOs", type: "hub", topic: "electricity-bill", priority: 1.0 },
    { url: `${base}/tariff`, title: "Pakistan Electricity Tariff Guide", type: "guide", topic: "tariff", priority: 0.9 },
    { url: `${base}/pay`, title: "How to Pay Electricity Bill Online — Pakistan", type: "guide", topic: "payment", priority: 0.9 },
    { url: `${base}/sngpl-bill-check`, title: "SNGPL Gas Bill Check", type: "tool", topic: "gas", priority: 0.9 },
    { url: `${base}/water-bill-check`, title: "Water Bill Check — All Providers", type: "hub", topic: "water", priority: 0.85 },
    { url: `${base}/internet-bill-check`, title: "Internet Bill Check — All ISPs", type: "hub", topic: "internet", priority: 0.85 },
    { url: `${base}/cross-subsidy-program`, title: "Cross Subsidy Program (CSS) — Protected Consumer Guide", type: "guide", topic: "government-programs", priority: 0.8 },
    { url: `${base}/guides/solar`, title: "Solar & Net Metering in Pakistan", type: "guide", topic: "solar", priority: 0.75 },
    { url: `${base}/about`, title: "About CheckBills.net", type: "info", topic: "trust", priority: 0.5 },
    { url: `${base}/contact`, title: "Contact CheckBills.net", type: "info", topic: "trust", priority: 0.5 },
    // DISCO bill check pages
    ...DISCOS.map((d) => ({
      url: `${base}/${d.id}-bill-check`,
      title: `${d.name} (${d.acronym}) Bill Check Online`,
      type: "tool",
      topic: "electricity-bill",
      disco_id: d.id,
      regions: d.regions,
      priority: 0.95,
    })),
    // Water bill check pages
    ...WATER_PROVIDERS.map((p) => ({
      url: `${base}/water-bill-check/${p.id}`,
      title: `${p.name} Water Bill Check`,
      type: "tool",
      topic: "water",
      city: p.city,
      province: p.province,
      priority: 0.8,
    })),
    // Internet bill check pages
    ...INTERNET_PROVIDERS.map((p) => ({
      url: `${base}/internet-bill-check/${p.id}`,
      title: `${p.name} Internet Bill Check`,
      type: "tool",
      topic: "internet",
      coverage: p.coverage,
      priority: 0.8,
    })),
  ];

  const apis = [
    { url: `${base}/api/discos.json`, topic: "electricity-bill", description: "DISCO registry (11 entries)" },
    { url: `${base}/api/entities.json`, topic: "entities", description: "Named entity registry (50+)" },
    { url: `${base}/api/tariffs.json`, topic: "tariff", description: "NEPRA tariff structure and surcharges" },
    { url: `${base}/api/providers.json`, topic: "water,internet,gas", description: "Water, internet, and gas provider registry" },
    { url: `${base}/api/faq.json`, topic: "faq", description: "FAQ bank and LLM-ready answer blocks" },
    { url: `${base}/api/glossary.json`, topic: "tariff", description: "Billing glossary (25+ terms)" },
    { url: `${base}/api/knowledge-graph.json`, topic: "entities", description: "Entity knowledge graph with nodes and edges" },
    { url: `${base}/api/actions.json`, topic: "ai-actions", description: "AI action schemas (OpenAPI-compatible)" },
    { url: `${base}/api/conversations.json`, topic: "conversational", description: "NL intent to answer mappings" },
    ...getAllKnowledgePackIds().map((id) => ({
      url: `${base}/api/knowledge-packs/${id}`,
      topic: id,
      description: `${id.charAt(0).toUpperCase() + id.slice(1)} knowledge pack`,
    })),
  ];

  const agent_resources = [
    { url: `${base}/llms.txt`, description: "LLMs.txt (llmstxt.org spec)" },
    { url: `${base}/mcp/context.json`, description: "MCP context for AI agents" },
    { url: `${base}/mcp/tools.json`, description: "Available tools for AI agents" },
    { url: `${base}/mcp/resources.json`, description: "Resource directory for AI agents" },
    { url: `${base}/agent-map.json`, description: "Navigation map for autonomous agents" },
    { url: `${base}/semantic-index.json`, description: "Semantic embedding index (RAG chunks)" },
    { url: `${base}/topic-map.json`, description: "Topic cluster map" },
    { url: `${base}/content-index.json`, description: "This file — full content catalogue" },
    { url: `${base}/openapi.json`, description: "OpenAPI 3.0 specification" },
    { url: `${base}/sitemap.xml`, description: "XML sitemap" },
    { url: `${base}/robots.txt`, description: "Robots.txt with LLM-bot directives" },
  ];

  const data = {
    schema_version: "1.0",
    description: "Full content index for CheckBills.net. Lists every page, API endpoint, and agent resource with metadata for structured crawling.",
    total_pages: pages.length,
    total_apis: apis.length,
    total_agent_resources: agent_resources.length,
    license: "CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/",
    pages,
    apis,
    agent_resources,
  };

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
