import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { getHubs } from "@/lib/seo/hubArchitecture";
import { DISCOS } from "@/lib/data/discos";

export const dynamic = "force-static";
export const revalidate = 86400;

/**
 * Phase 21: Topic Cluster Map.
 * Full hub-and-spoke topic architecture with parent-child relationships,
 * canonical intents, and entity associations. Designed for topic-graph retrieval.
 */
export function GET() {
  const base = getSiteUrl();
  const hubs = getHubs();

  const data = {
    schema_version: "1.0",
    description: "Topic cluster map for CheckBills.net. Shows the hub-and-spoke content architecture with parent hubs, child clusters, canonical intents, and entity associations.",
    root_topics: [
      "electricity-bill",
      "gas-bill",
      "water-bill",
      "internet-bill",
      "tariff",
      "payment",
      "solar",
      "government-programs",
    ],
    topic_graph: hubs.map((hub) => ({
      id: hub.id,
      label: hub.label,
      url: hub.url,
      canonical_intent: hub.canonicalIntent,
      primary_entity: hub.primaryEntity,
      child_topics: hub.clusters.map((cluster) => ({
        id: cluster.id,
        label: cluster.label,
        url: cluster.url,
        description: cluster.description,
        primary_entity: cluster.primaryEntity,
        canonical_question: cluster.canonicalQuestion,
      })),
    })),
    disco_topic_tree: {
      id: "electricity-discos",
      label: "Pakistan Electricity DISCOs",
      count: DISCOS.length,
      items: DISCOS.map((d) => ({
        id: d.id,
        name: d.name,
        acronym: d.acronym,
        url: `${base}/${d.id}-bill-check`,
        regions: d.regions,
        pitc_path: d.pitcBillPath,
      })),
    },
    cross_topic_relationships: [
      { from: "tariff", to: "electricity-bill", relationship: "governs" },
      { from: "nepra", to: "tariff", relationship: "sets" },
      { from: "pitc", to: "electricity-bill", relationship: "processes" },
      { from: "wapda", to: "electricity-discos", relationship: "parent-of" },
      { from: "net-metering", to: "tariff", relationship: "affects" },
      { from: "net-metering", to: "solar", relationship: "enables" },
      { from: "protected-consumer", to: "tariff", relationship: "reduces" },
      { from: "fpa", to: "tariff", relationship: "component-of" },
      { from: "sngpl", to: "gas-bill", relationship: "issues" },
      { from: "ssgc", to: "gas-bill", relationship: "issues" },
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
