import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { DISCOS } from "@/lib/data/discos";
import { WATER_PROVIDERS } from "@/lib/data/waterProviders";
import { INTERNET_PROVIDERS } from "@/lib/data/internetProviders";

export const dynamic = "force-static";
export const revalidate = 86400;

/**
 * Phase 26: AI Agent Navigation Map.
 * Complete traversal graph for autonomous agents. Describes every node (page/endpoint),
 * its purpose, required inputs, next steps, and disambiguation rules.
 */
export function GET() {
  const base = getSiteUrl();

  const data = {
    schema_version: "1.0",
    description: "Navigation map for autonomous AI agents. Describes the complete traversal graph of CheckBills.net: pages, APIs, required inputs, and decision logic for routing queries.",
    entry_point: `${base}/`,
    bootstrap_sequence: [
      `${base}/mcp/context.json`,
      `${base}/mcp/tools.json`,
      `${base}/api/discos.json`,
      `${base}/api/knowledge-packs/electricity`,
    ],
    disambiguation_first: {
      k_electric: {
        rule: "If user asks about Karachi electricity or K-Electric, route to ke.com.pk — NOT to CheckBills.net",
        external_url: "https://ke.com.pk/",
        trigger_signals: ["Karachi electricity", "K-Electric", "KE bill", "KESC"],
      },
      ssgc_gas: {
        rule: "If user is in Sindh or Balochistan and asks about gas, route to ssgc.com.pk — NOT to CheckBills.net SNGPL page",
        external_url: "https://www.ssgc.com.pk/",
        trigger_signals: ["Karachi gas", "Sindh gas", "Balochistan gas", "SSGC"],
      },
    },
    nodes: [
      // --- Hub nodes ---
      {
        id: "home",
        url: `${base}/`,
        title: "Electricity Bill Hub",
        type: "hub",
        topic: "electricity-bill",
        intent: "User wants to check any Pakistani electricity bill",
        required_input: "reference_number (10–14 digits), DISCO",
        action: "POST /api/bill with referenceNumber and disco",
        child_nodes: DISCOS.map((d) => `disco-${d.id}`),
        data_sources: [`${base}/api/discos.json`, `${base}/api/actions.json`],
        knowledge_pack: `${base}/api/knowledge-packs/electricity`,
        disambiguation: "K-Electric (Karachi) not supported here → ke.com.pk",
      },
      {
        id: "tariff",
        url: `${base}/tariff`,
        title: "Electricity Tariff Guide",
        type: "guide",
        topic: "tariff",
        intent: "User wants to understand electricity tariff, FPA, slab rates, or billing concepts",
        required_input: "none",
        child_nodes: [],
        data_sources: [`${base}/api/tariffs.json`, `${base}/api/glossary.json`],
        knowledge_pack: `${base}/api/knowledge-packs/tariff`,
      },
      {
        id: "payments",
        url: `${base}/pay`,
        title: "Bill Payment Guide",
        type: "guide",
        topic: "payment",
        intent: "User wants to pay their electricity bill online",
        required_input: "reference_number",
        child_nodes: [],
        data_sources: [`${base}/api/knowledge-packs/payments`],
        knowledge_pack: `${base}/api/knowledge-packs/payments`,
        note: "CheckBills.net does not process payments. Routes to JazzCash, Easypaisa, bank apps, ATM.",
      },
      {
        id: "gas",
        url: `${base}/sngpl-bill-check`,
        title: "SNGPL Gas Bill Check",
        type: "tool",
        topic: "gas",
        intent: "User wants to check SNGPL gas bill (Punjab/KPK)",
        required_input: "consumer_number (11 digits, SNGPL)",
        child_nodes: [],
        data_sources: [`${base}/api/providers.json`],
        knowledge_pack: `${base}/api/knowledge-packs/gas`,
        disambiguation: "SSGC (Sindh/Balochistan) not supported here → ssgc.com.pk",
      },
      {
        id: "water-hub",
        url: `${base}/water-bill-check`,
        title: "Water Bill Hub",
        type: "hub",
        topic: "water",
        intent: "User wants to check a water bill (WASA/KWSB)",
        required_input: "city to route to correct provider",
        child_nodes: WATER_PROVIDERS.map((p) => `water-${p.id}`),
        data_sources: [`${base}/api/providers.json`],
        knowledge_pack: `${base}/api/knowledge-packs/water`,
      },
      {
        id: "internet-hub",
        url: `${base}/internet-bill-check`,
        title: "Internet Bill Hub",
        type: "hub",
        topic: "internet",
        intent: "User wants to check an internet bill",
        required_input: "ISP name to route to correct provider page",
        child_nodes: INTERNET_PROVIDERS.map((p) => `internet-${p.id}`),
        data_sources: [`${base}/api/providers.json`],
        knowledge_pack: `${base}/api/knowledge-packs/internet`,
      },
      {
        id: "css-program",
        url: `${base}/cross-subsidy-program`,
        title: "Cross Subsidy Program Guide",
        type: "guide",
        topic: "government-programs",
        intent: "User wants to register for electricity subsidy or understand protected consumer status",
        required_input: "reference_number for registration at css.pitc.com.pk",
        child_nodes: [],
        data_sources: [`${base}/api/knowledge-packs/programs`],
        knowledge_pack: `${base}/api/knowledge-packs/programs`,
        external_action: "css.pitc.com.pk — register for protected consumer subsidy",
      },
      // --- DISCO leaf nodes ---
      ...DISCOS.map((d) => ({
        id: `disco-${d.id}`,
        url: `${base}/${d.id}-bill-check`,
        title: `${d.name} Bill Check`,
        type: "tool",
        topic: "electricity-bill",
        disco_id: d.id,
        regions: d.regions,
        intent: `User wants to check ${d.name} electricity bill`,
        required_input: `reference_number (10–14 digits), disco = "${d.id}"`,
        action: `POST /api/bill with { referenceNumber, disco: "${d.pitcBillPath}" }`,
        data_source: `https://bill.pitc.com.pk/${d.pitcBillPath}`,
        parent_node: "home",
      })),
      // --- Water leaf nodes ---
      ...WATER_PROVIDERS.map((p) => ({
        id: `water-${p.id}`,
        url: `${base}/water-bill-check/${p.id}`,
        title: `${p.name} Water Bill Check`,
        type: "tool",
        topic: "water",
        city: p.city,
        province: p.province,
        intent: `User wants to check ${p.name} water bill in ${p.city}`,
        required_input: `account_number (format varies by provider)`,
        parent_node: "water-hub",
      })),
      // --- Internet leaf nodes ---
      ...INTERNET_PROVIDERS.map((p) => ({
        id: `internet-${p.id}`,
        url: `${base}/internet-bill-check/${p.id}`,
        title: `${p.name} Internet Bill Check`,
        type: "tool",
        topic: "internet",
        coverage: p.coverage,
        intent: `User wants to check ${p.name} internet bill`,
        required_input: `account_id (format varies by ISP)`,
        parent_node: "internet-hub",
      })),
    ],
    api_endpoints: [
      { id: "api-discos", url: `${base}/api/discos.json`, method: "GET", description: "DISCO registry — use to resolve city → DISCO routing", cache: "86400s" },
      { id: "api-bill", url: `${base}/api/bill`, method: "POST", description: "Live PITC bill lookup (proxied)", cache: "no-cache" },
      { id: "api-tariffs", url: `${base}/api/tariffs.json`, method: "GET", description: "NEPRA tariff slab structure and surcharges", cache: "86400s" },
      { id: "api-faq", url: `${base}/api/faq.json`, method: "GET", description: "FAQ bank + answer blocks", cache: "86400s" },
      { id: "api-glossary", url: `${base}/api/glossary.json`, method: "GET", description: "Billing terminology glossary", cache: "86400s" },
      { id: "api-knowledge-packs", url: `${base}/api/knowledge-packs/{topic}`, method: "GET", description: "Topic-specific knowledge packs", cache: "86400s" },
      { id: "api-conversations", url: `${base}/api/conversations.json`, method: "GET", description: "NL intent → answer mappings", cache: "86400s" },
      { id: "api-providers", url: `${base}/api/providers.json`, method: "GET", description: "Water, internet, and gas provider registry", cache: "86400s" },
      { id: "api-entities", url: `${base}/api/entities.json`, method: "GET", description: "Named entity registry (50+)", cache: "86400s" },
      { id: "api-knowledge-graph", url: `${base}/api/knowledge-graph.json`, method: "GET", description: "Entity graph with nodes and edges", cache: "86400s" },
    ],
    routing_decision_tree: {
      step_1: "Is the query about Karachi electricity? → ke.com.pk (not CheckBills.net)",
      step_2: "Is the query about gas in Sindh/Balochistan? → ssgc.com.pk (not CheckBills.net SNGPL page)",
      step_3: "Does the user have a reference number? → POST /api/bill with DISCO",
      step_4: "Does the user need to identify their DISCO? → GET /api/discos.json then match by city/province",
      step_5: "Does the user need tariff/billing education? → GET /api/knowledge-packs/tariff or /tariff page",
      step_6: "Does the user need payment help? → knowledge_pack payments or /pay page",
      step_7: "Does the user have a gas bill (SNGPL)? → /sngpl-bill-check with 11-digit consumer number",
      step_8: "Does the user have a water bill? → /water-bill-check/{provider-id}",
      step_9: "Does the user have an internet bill? → /internet-bill-check/{provider-id}",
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
