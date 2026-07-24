import { NextResponse } from "next/server";
import { ENTITIES_PUBLIC } from "@/lib/seo/entityGraph";
import { DISCOS } from "@/lib/data/discos";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";
export const revalidate = 86400;

export function GET() {
  const base = getSiteUrl();

  // Build nodes and edges for the knowledge graph
  const nodes = ENTITIES_PUBLIC.map((e) => ({
    id: e.id,
    label: e.name,
    type: Array.isArray(e.type) ? e.type[0] : e.type,
    description: e.description,
    url: e.url ?? `${base}/${e.id}`,
    sameAs: e.sameAs ?? [],
  }));

  const edges: { source: string; target: string; relation: string }[] = [];
  for (const e of ENTITIES_PUBLIC) {
    if (e.parentId) {
      edges.push({ source: e.id, target: e.parentId, relation: "childOf" });
    }
    if (e.relatedIds) {
      for (const rel of e.relatedIds) {
        edges.push({ source: e.id, target: rel, relation: "relatedTo" });
      }
    }
  }

  // Add hub→page relationships
  const hubClusters = [
    {
      hubId: "electricity-bill-hub",
      hubLabel: "Electricity Bill Hub",
      hubUrl: `${base}/`,
      children: DISCOS.map((d) => ({
        id: `${d.id}-bill-check`,
        label: `${d.acronym} Bill Check`,
        url: `${base}/${d.id}-bill-check`,
        relation: "clusterOf",
      })),
    },
    {
      hubId: "tariff-knowledge-hub",
      hubLabel: "Pakistan Electricity Tariff Hub",
      hubUrl: `${base}/tariff`,
      children: [
        { id: "tariff-protected-consumer", label: "Protected vs Unprotected Consumer", url: `${base}/tariff/protected-unprotected-consumer`, relation: "clusterOf" },
        { id: "tariff-fpa", label: "FPA Fuel Price Adjustment", url: `${base}/tariff/fpa-fuel-price-adjustment`, relation: "clusterOf" },
        { id: "tariff-slab-rates", label: "Electricity Slab Rates", url: `${base}/tariff/electricity-slab-rates`, relation: "clusterOf" },
        { id: "tariff-tv-gst", label: "TV Fee, GST, TRS", url: `${base}/tariff/tv-fee-gst-trs`, relation: "clusterOf" },
      ],
    },
    {
      hubId: "payment-methods-hub",
      hubLabel: "Electricity Bill Payment Methods Hub",
      hubUrl: `${base}/pay`,
      children: [
        { id: "pay-jazzcash", label: "Pay via JazzCash", url: `${base}/pay/jazzcash`, relation: "clusterOf" },
        { id: "pay-easypaisa", label: "Pay via Easypaisa", url: `${base}/pay/easypaisa`, relation: "clusterOf" },
        { id: "pay-bank", label: "Pay via Bank", url: `${base}/pay/bank`, relation: "clusterOf" },
      ],
    },
    {
      hubId: "gas-bill-hub",
      hubLabel: "Gas Bill Hub",
      hubUrl: `${base}/sngpl-bill-check`,
      children: [
        { id: "sngpl-bill-check", label: "SNGPL Gas Bill Check", url: `${base}/sngpl-bill-check`, relation: "clusterOf" },
      ],
    },
    {
      hubId: "water-bill-hub",
      hubLabel: "Water Bill Hub",
      hubUrl: `${base}/water-bill-check`,
      children: [
        { id: "wasa-lahore-bill", label: "WASA Lahore Bill", url: `${base}/water-bill-check/wasa-lahore`, relation: "clusterOf" },
        { id: "kwsb-bill", label: "KWSB Karachi Bill", url: `${base}/water-bill-check/kwsb-karachi`, relation: "clusterOf" },
      ],
    },
    {
      hubId: "solar-hub",
      hubLabel: "Solar & Net Metering Hub",
      hubUrl: `${base}/guides/solar`,
      children: [
        { id: "net-metering-guide", label: "Net Metering Guide", url: `${base}/guides/solar`, relation: "clusterOf" },
      ],
    },
  ];

  const data = {
    "@context": {
      "@vocab": "https://schema.org/",
      "dct": "http://purl.org/dc/terms/",
      "kg": `${base}/api/knowledge-graph.json#`,
    },
    "dct:title": "CheckBills.net Knowledge Graph",
    "dct:description": "Entity relationship graph for CheckBills.net covering Pakistan electricity, gas, water, and payment entities. Machine-readable for LLM knowledge retrieval.",
    "dct:modified": new Date().toISOString().slice(0, 10),
    "dct:source": `${base}/api/knowledge-graph.json`,
    "dct:license": "https://creativecommons.org/licenses/by/4.0/",
    siteRoot: base,
    entityGraph: {
      nodes,
      edges,
      nodeCount: nodes.length,
      edgeCount: edges.length,
    },
    hubClusters,
    topicalAuthority: {
      centralEntity: "Pakistan electricity bill online",
      centralUrl: base,
      macro: [
        "DISCO electricity bill lookup (11 DISCOs via PITC)",
        "Electricity tariff education (FPA, slabs, protected/unprotected)",
        "Bill payment guidance (JazzCash, Easypaisa, bank)",
        "Government programs (CSS, ENC, net metering)",
        "Gas bills (SNGPL)",
        "Water bills (WASA, KWSB)",
        "Internet bills (PTCL, Nayatel, StormFiber)",
      ],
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
