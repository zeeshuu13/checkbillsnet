import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { getHubs } from "@/lib/seo/hubArchitecture";

export const dynamic = "force-static";
export const revalidate = 86400;

/**
 * Phase 19: MCP Context — describes this site to AI agents using Model Context Protocol
 * conventions. Provides site identity, capabilities, data coverage, and navigation hints
 * so an agent can bootstrap understanding of CheckBills.net in a single request.
 */
export function GET() {
  const base = getSiteUrl();
  const hubs = getHubs();

  const data = {
    schema_version: "1.0",
    protocol: "mcp-compatible",
    generated: new Date().toISOString().slice(0, 19) + "Z",
    site: {
      id: `${base}/#site`,
      name: "CheckBills.net",
      domain: "checkbills.net",
      language: "en-PK",
      description: "Pakistan's leading independent electricity bill checker. Serves duplicate bills for all 11 DISCOs via PITC (bill.pitc.com.pk). Also covers SNGPL gas bills, water bills (WASA/KWSB), internet bills, electricity tariff education, and government programs (CSS, ENC).",
      country: "PK",
      audience: "Pakistani utility consumers",
      publisher: {
        name: "CheckBills.net",
        type: "independent-consumer-tool",
        affiliation: "none — not affiliated with WAPDA, NEPRA, PITC, or any DISCO",
        contact: "info@checkbills.net",
      },
    },
    coverage: {
      electricity: {
        description: "All 11 DISCOs billing through PITC portal (bill.pitc.com.pk)",
        discos: ["MEPCO", "LESCO", "FESCO", "IESCO", "GEPCO", "PESCO", "HESCO", "SEPCO", "QESCO", "TESCO", "HAZECO"],
        not_covered: "K-Electric (Karachi) — uses ke.com.pk independently",
        reference_number_format: "10–14 digits",
      },
      gas: { description: "SNGPL gas bills for Punjab and KPK", not_covered: "SSGC (Sindh/Balochistan) — check ssgc.com.pk" },
      water: { description: "WASA Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala; KWSB Karachi; Hyderabad; Peshawar" },
      internet: { description: "PTCL, Nayatel, StormFiber, Jazz Broadband, Transworld, Wateen, LinkDotNet, Optix" },
      tariff_education: { description: "FPA, slab rates, protected/unprotected consumer, TRS, LPS, TOU, net metering" },
      government_programs: { description: "CSS (Cross Subsidy Scheme), ENC (new connections), complaint escalation" },
    },
    data_apis: {
      base_url: `${base}/api`,
      endpoints: [
        { path: "/api/discos.json", description: "11 DISCOs with regions, helplines, Wikipedia" },
        { path: "/api/entities.json", description: "50+ named entities with sameAs and relationships" },
        { path: "/api/tariffs.json", description: "NEPRA tariff structure, slabs, surcharges, TOU, net metering" },
        { path: "/api/providers.json", description: "Water and internet utility providers" },
        { path: "/api/faq.json", description: "53+ Q&As + 8 LLM-ready answer blocks" },
        { path: "/api/glossary.json", description: "25+ DefinedTermSet entries (schema.org)" },
        { path: "/api/knowledge-graph.json", description: "Entity nodes, typed edges, hub-cluster trees" },
        { path: "/api/actions.json", description: "Machine-readable actions with input/output schemas" },
        { path: "/api/conversations.json", description: "Conversational intent mappings and follow-up paths" },
        { path: "/api/knowledge-packs/electricity", description: "Electricity bill knowledge pack" },
        { path: "/api/knowledge-packs/tariff", description: "Tariff system knowledge pack" },
        { path: "/api/knowledge-packs/payments", description: "Payment methods knowledge pack" },
        { path: "/api/knowledge-packs/gas", description: "Gas billing knowledge pack" },
        { path: "/api/knowledge-packs/water", description: "Water billing knowledge pack" },
        { path: "/api/knowledge-packs/solar", description: "Solar and net metering knowledge pack" },
        { path: "/api/knowledge-packs/programs", description: "Government programs knowledge pack" },
        { path: "/mcp/tools.json", description: "Available tools for AI agents" },
        { path: "/mcp/resources.json", description: "Available resources for AI agents" },
        { path: "/llms.txt", description: "LLM-readable site overview (llmstxt.org spec)" },
        { path: "/agent-map.json", description: "Full site navigation map for autonomous agents" },
        { path: "/semantic-index.json", description: "Content index for vector/semantic retrieval" },
        { path: "/topic-map.json", description: "Topic clusters and hub architecture" },
      ],
    },
    authority_hubs: hubs.map((h) => ({
      id: h.id,
      label: h.label,
      url: h.url,
      intent: h.canonicalIntent,
      cluster_count: h.clusters.length,
    })),
    trust: {
      data_source: "Official PITC portal (bill.pitc.com.pk) for electricity; official SNGPL/WASA portals for gas/water",
      data_modification: "none — raw data from official sources, never altered",
      last_infrastructure_update: "2025-07-22",
      content_verified_against: ["nepra.org.pk", "bill.pitc.com.pk", "sngpl.com.pk"],
      license: "CC BY 4.0",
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
