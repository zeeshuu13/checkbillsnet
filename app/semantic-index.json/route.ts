import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ENTITIES_PUBLIC } from "@/lib/seo/entityGraph";
import { getHubs } from "@/lib/seo/hubArchitecture";

export const dynamic = "force-static";
export const revalidate = 86400;

/**
 * Phase 21: Semantic Embedding Index.
 * Flat list of content chunks designed for vector embedding and RAG retrieval.
 * Each chunk: id, type, text (embeddable), url, topic, entities.
 */
export function GET() {
  const base = getSiteUrl();
  const hubs = getHubs();

  const chunks = [
    // --- Core pages ---
    {
      id: "home-summary",
      type: "page-summary",
      topic: "electricity-bill",
      text: "CheckBills.net is a free online electricity bill checker for all 11 Pakistani DISCOs: MEPCO, LESCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO. Enter your 10–14 digit reference number to retrieve your official PITC duplicate bill. K-Electric (Karachi) is not supported — use ke.com.pk.",
      url: `${base}/`,
      entities: ["pitc", "nepra", "mepco", "lesco", "fesco", "iesco", "gepco", "k-electric"],
      last_modified: "2025-07-01",
    },
    {
      id: "tariff-page-summary",
      type: "page-summary",
      topic: "tariff",
      text: "Pakistan's electricity tariff is set by NEPRA using a slab-rate structure. Protected consumers (≤200 units/month for 6 consecutive months) pay subsidized rates. Variable surcharges include FPA (monthly fuel adjustment), TRS (tariff rationalization), GST, and LPS (late payment). Exact PKR rates change quarterly — check nepra.org.pk.",
      url: `${base}/tariff`,
      entities: ["nepra", "fpa", "trs", "slab-rates", "protected-consumer", "lps"],
      last_modified: "2025-07-01",
    },
    {
      id: "sngpl-page-summary",
      type: "page-summary",
      topic: "gas",
      text: "Check your SNGPL (Sui Northern Gas Pipelines) gas bill online at CheckBills.net using your 11-digit consumer number. SNGPL covers Punjab and KPK. Sindh and Balochistan are served by SSGC — check at ssgc.com.pk. SNGPL helpline: 1199.",
      url: `${base}/sngpl-bill-check`,
      entities: ["sngpl", "ssgc"],
      last_modified: "2025-07-01",
    },
    {
      id: "water-hub-summary",
      type: "page-summary",
      topic: "water",
      text: "Check water bills for WASA Lahore, WASA Faisalabad, WASA Rawalpindi, WASA Multan, WASA Gujranwala, KWSB Karachi, Hyderabad WASA, and Peshawar. Each utility has a dedicated bill check page at CheckBills.net.",
      url: `${base}/water-bill-check`,
      entities: [],
      last_modified: "2025-07-01",
    },
    {
      id: "internet-hub-summary",
      type: "page-summary",
      topic: "internet",
      text: "Check internet bills for PTCL, Nayatel, StormFiber, Jazz Broadband, Transworld, Wateen, LinkDotNet, and Optix at CheckBills.net. Each ISP has a dedicated bill check page.",
      url: `${base}/internet-bill-check`,
      entities: [],
      last_modified: "2025-07-01",
    },
    // --- Answer blocks (key LLM-target content) ---
    {
      id: "answer-how-to-check-bill",
      type: "answer-block",
      topic: "electricity-bill",
      text: "To check your electricity bill online in Pakistan: visit CheckBills.net, enter your 10–14 digit reference number (at the top of any previous bill), select your DISCO, and click Check Bill. Your official PITC duplicate bill appears in 3–5 seconds. No login required. The duplicate bill is legally equivalent to the original.",
      url: `${base}/`,
      entities: ["pitc", "reference-number"],
      last_modified: "2025-06-01",
    },
    {
      id: "answer-what-is-fpa",
      type: "answer-block",
      topic: "tariff",
      text: "FPA (Fuel Price Adjustment) is a monthly per-unit charge on Pakistani electricity bills. NEPRA sets it each month to reconcile actual electricity generation fuel costs (from two months ago) against the tariff baseline. FPA can be positive (surcharge) or negative (credit/refund). It is applied uniformly across all 11 DISCOs. FPA is the main reason bills vary month to month even when consumption stays constant.",
      url: `${base}/tariff`,
      entities: ["nepra", "fpa"],
      last_modified: "2025-06-01",
    },
    {
      id: "answer-protected-consumer",
      type: "answer-block",
      topic: "tariff",
      text: "A protected consumer in Pakistan's electricity system is a residential user who consumed ≤200 units in every one of the last 6 consecutive billing months. Protected consumers pay subsidized, lower per-unit rates. One month above 200 units disqualifies you for the next 6 months. Lifeline consumers (≤50 units for 6 months) are exempt from FPA and GST. Register at css.pitc.com.pk.",
      url: `${base}/cross-subsidy-program`,
      entities: ["nepra", "protected-consumer", "slab-rates"],
      last_modified: "2025-06-01",
    },
    {
      id: "answer-k-electric-clarification",
      type: "answer-block",
      topic: "electricity-bill",
      text: "K-Electric (formerly KESC) serves Karachi and is NOT part of the PITC system used by Pakistan's 11 DISCOs. CheckBills.net does not support K-Electric. To check a K-Electric bill, go to ke.com.pk and enter your 13-digit K-Electric consumer number. If you live in Karachi and have a K-Electric bill, do not use CheckBills.net for it.",
      url: "https://ke.com.pk/",
      entities: ["k-electric"],
      last_modified: "2025-06-01",
    },
    {
      id: "answer-net-metering",
      type: "answer-block",
      topic: "solar",
      text: "Pakistan's net metering scheme (regulated by NEPRA) lets rooftop solar PV owners export surplus electricity to their DISCO grid via a bidirectional (green) meter. Export units offset import units at billing time, reducing the monthly bill. To apply: install a NEPRA-licensed solar system, then apply through AEDB (aedb.gov.pk). Your DISCO installs the bidirectional meter. Net metering does not eliminate the bill if import exceeds export.",
      url: `${base}/guides/solar`,
      entities: ["nepra", "net-metering"],
      last_modified: "2025-06-01",
    },
    // --- Hub summaries ---
    ...hubs.map((hub) => ({
      id: `hub-${hub.id}`,
      type: "hub-summary",
      topic: hub.id,
      text: `${hub.label}: ${hub.canonicalIntent}. Covers: ${hub.clusters.map((c) => c.label).join(", ")}.`,
      url: `${base}${hub.url}`,
      entities: [],
      last_modified: "2025-07-01",
    })),
    // --- Entity chunks ---
    ...ENTITIES_PUBLIC.slice(0, 30).map((e) => ({
      id: `entity-${e.id}`,
      type: "entity",
      topic: e.type,
      text: `${e.name}${e.alternateName ? ` (${e.alternateName})` : ""}: ${e.description}`,
      url: e.sameAs?.[0] ?? `${base}/`,
      entities: [e.id],
      last_modified: "2025-06-01",
    })),
  ];

  const data = {
    schema_version: "1.0",
    description: "Semantic embedding index for CheckBills.net. Each chunk is an independently embeddable text unit suitable for vector indexing and RAG retrieval.",
    total_chunks: chunks.length,
    chunk_types: ["page-summary", "answer-block", "hub-summary", "entity"],
    embedding_recommendation: "Use 'text' field for embedding. Use 'id', 'url', 'topic', 'entities' as metadata for filtered retrieval.",
    license: "CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/",
    chunks,
  };

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
