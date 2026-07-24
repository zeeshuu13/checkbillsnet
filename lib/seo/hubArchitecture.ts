/**
 * Phase 13: Topical Hub Architecture.
 *
 * Defines pillar hubs and their cluster pages for CheckBills.net.
 * Used by:
 *   - JSON-LD @graph isPartOf references
 *   - Internal linking components (BillCheckInterlinkBand, hub nav)
 *   - knowledge-graph.json API route
 *   - llms.txt topical authority section
 */
import { getSiteUrl } from "@/lib/seo/siteUrl";

export type HubCluster = {
  id: string;
  slug: string;
  label: string;
  url: string;
  description?: string;
  primaryEntity: string;
  canonicalQuestion: string;
};

export type Hub = {
  id: string;
  label: string;
  url: string;
  description: string;
  primaryEntity: string;
  /** The one search intent this hub owns */
  canonicalIntent: string;
  clusters: HubCluster[];
};

function hub(base: string): (h: Omit<Hub, "url"> & { path: string }) => Hub {
  return (h) => ({ ...h, url: `${base}${h.path}` });
}

function cluster(base: string): (c: Omit<HubCluster, "url"> & { path: string }) => HubCluster {
  return (c) => ({ ...c, url: `${base}${c.path}` });
}

export function buildHubs(): Hub[] {
  const base = getSiteUrl();
  const h = hub(base);
  const c = cluster(base);

  return [
    h({
      id: "electricity-bill-hub",
      label: "Pakistan Electricity Bill Hub",
      path: "/",
      primaryEntity: "Pakistan electricity bill",
      canonicalIntent: "Check my electricity bill online in Pakistan",
      description: "The definitive resource for checking, understanding, and acting on Pakistani electricity bills for all 11 DISCOs via PITC.",
      clusters: [
        c({ id: "mepco", slug: "mepco-bill-check", path: "/mepco-bill-check", label: "MEPCO Bill Check", primaryEntity: "MEPCO electricity bill", canonicalQuestion: "How do I check my MEPCO bill online?" }),
        c({ id: "lesco", slug: "lesco-bill-check", path: "/lesco-bill-check", label: "LESCO Bill Check", primaryEntity: "LESCO electricity bill", canonicalQuestion: "How do I check my LESCO bill online?" }),
        c({ id: "fesco", slug: "fesco-bill-check", path: "/fesco-bill-check", label: "FESCO Bill Check", primaryEntity: "FESCO electricity bill", canonicalQuestion: "How do I check my FESCO bill online?" }),
        c({ id: "iesco", slug: "iesco-bill-check", path: "/iesco-bill-check", label: "IESCO Bill Check", primaryEntity: "IESCO electricity bill", canonicalQuestion: "How do I check my IESCO bill online?" }),
        c({ id: "gepco", slug: "gepco-bill-check", path: "/gepco-bill-check", label: "GEPCO Bill Check", primaryEntity: "GEPCO electricity bill", canonicalQuestion: "How do I check my GEPCO bill online?" }),
        c({ id: "pesco", slug: "pesco-bill-check", path: "/pesco-bill-check", label: "PESCO Bill Check", primaryEntity: "PESCO electricity bill", canonicalQuestion: "How do I check my PESCO bill online?" }),
        c({ id: "hesco", slug: "hesco-bill-check", path: "/hesco-bill-check", label: "HESCO Bill Check", primaryEntity: "HESCO electricity bill", canonicalQuestion: "How do I check my HESCO bill online?" }),
        c({ id: "sepco", slug: "sepco-bill-check", path: "/sepco-bill-check", label: "SEPCO Bill Check", primaryEntity: "SEPCO electricity bill", canonicalQuestion: "How do I check my SEPCO bill online?" }),
        c({ id: "qesco", slug: "qesco-bill-check", path: "/qesco-bill-check", label: "QESCO Bill Check", primaryEntity: "QESCO electricity bill", canonicalQuestion: "How do I check my QESCO bill online?" }),
        c({ id: "tesco", slug: "tesco-bill-check", path: "/tesco-bill-check", label: "TESCO Bill Check", primaryEntity: "TESCO electricity bill", canonicalQuestion: "How do I check my TESCO bill online?" }),
        c({ id: "hazeco", slug: "hazeco-bill-check", path: "/hazeco-bill-check", label: "HAZECO Bill Check", primaryEntity: "HAZECO electricity bill", canonicalQuestion: "How do I check my HAZECO bill online?" }),
      ],
    }),

    h({
      id: "tariff-hub",
      label: "Pakistan Electricity Tariff Hub",
      path: "/tariff",
      primaryEntity: "Pakistan electricity tariff",
      canonicalIntent: "Understand my Pakistan electricity tariff, FPA, and slab rates",
      description: "Authoritative tariff education hub: slab rates, FPA, TRS, protected consumer status, TOU meters, and all bill surcharges explained.",
      clusters: [
        c({ id: "protected-consumer", slug: "protected-unprotected-consumer", path: "/tariff/protected-unprotected-consumer", label: "Protected vs Unprotected Consumer", primaryEntity: "protected consumer Pakistan", canonicalQuestion: "What is a protected consumer on a Pakistani electricity bill?" }),
        c({ id: "fpa", slug: "fpa-fuel-price-adjustment", path: "/tariff/fpa-fuel-price-adjustment", label: "FPA (Fuel Price Adjustment)", primaryEntity: "FPA electricity bill Pakistan", canonicalQuestion: "What is FPA on my electricity bill?" }),
        c({ id: "slab-rates", slug: "electricity-slab-rates", path: "/tariff/electricity-slab-rates", label: "Electricity Slab Rates", primaryEntity: "Pakistan electricity slab rates", canonicalQuestion: "What are the electricity slab rates in Pakistan?" }),
        c({ id: "tv-gst-trs", slug: "tv-fee-gst-trs", path: "/tariff/tv-fee-gst-trs", label: "TV Fee, GST, TRS Explained", primaryEntity: "TV fee electricity bill Pakistan", canonicalQuestion: "What is the TV fee and TRS on my electricity bill?" }),
      ],
    }),

    h({
      id: "payment-hub",
      label: "Electricity Bill Payment Hub",
      path: "/pay",
      primaryEntity: "Pakistan electricity bill payment online",
      canonicalIntent: "Pay my electricity bill online in Pakistan",
      description: "Complete guide to paying Pakistani electricity bills via JazzCash, Easypaisa, bank apps, ATMs, and payment counters.",
      clusters: [
        c({ id: "pay-jazzcash", slug: "pay-jazzcash", path: "/pay/jazzcash", label: "Pay via JazzCash", primaryEntity: "JazzCash electricity bill payment", canonicalQuestion: "How do I pay my electricity bill with JazzCash?" }),
        c({ id: "pay-easypaisa", slug: "pay-easypaisa", path: "/pay/easypaisa", label: "Pay via Easypaisa", primaryEntity: "Easypaisa electricity bill payment", canonicalQuestion: "How do I pay my electricity bill with Easypaisa?" }),
        c({ id: "pay-bank", slug: "pay-bank", path: "/pay/bank", label: "Pay via Bank", primaryEntity: "Bank electricity bill payment Pakistan", canonicalQuestion: "How do I pay my electricity bill through my bank?" }),
      ],
    }),

    h({
      id: "gas-bill-hub",
      label: "Gas Bill Hub",
      path: "/sngpl-bill-check",
      primaryEntity: "SNGPL gas bill Pakistan",
      canonicalIntent: "Check my SNGPL gas bill online in Pakistan",
      description: "Check and download Sui Northern Gas (SNGPL) bills for Punjab and KPK consumers using your 11-digit consumer number.",
      clusters: [
        c({ id: "sngpl", slug: "sngpl-bill-check", path: "/sngpl-bill-check", label: "SNGPL Gas Bill Check", primaryEntity: "SNGPL gas bill", canonicalQuestion: "How do I check my SNGPL gas bill online?" }),
      ],
    }),

    h({
      id: "water-bill-hub",
      label: "Water Bill Hub",
      path: "/water-bill-check",
      primaryEntity: "WASA water bill Pakistan",
      canonicalIntent: "Check my water bill online in Pakistan",
      description: "Check water bills for WASA Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala, KWSB Karachi, Hyderabad, and Peshawar.",
      clusters: [
        c({ id: "wasa-lahore", slug: "wasa-lahore", path: "/water-bill-check/wasa-lahore", label: "WASA Lahore Water Bill", primaryEntity: "WASA Lahore water bill", canonicalQuestion: "How do I check my WASA Lahore water bill online?" }),
        c({ id: "kwsb", slug: "kwsb-karachi", path: "/water-bill-check/kwsb-karachi", label: "KWSB Karachi Water Bill", primaryEntity: "KWSB Karachi water bill", canonicalQuestion: "How do I check my KWSB Karachi water bill online?" }),
        c({ id: "wasa-rawalpindi", slug: "wasa-rawalpindi", path: "/water-bill-check/wasa-rawalpindi", label: "WASA Rawalpindi Water Bill", primaryEntity: "WASA Rawalpindi water bill", canonicalQuestion: "How do I check my WASA Rawalpindi water bill?" }),
        c({ id: "wasa-faisalabad", slug: "wasa-faisalabad", path: "/water-bill-check/wasa-faisalabad", label: "WASA Faisalabad Water Bill", primaryEntity: "WASA Faisalabad water bill", canonicalQuestion: "How do I check my WASA Faisalabad water bill?" }),
      ],
    }),

    h({
      id: "internet-bill-hub",
      label: "Internet Bill Hub",
      path: "/internet-bill-check",
      primaryEntity: "internet bill check Pakistan online",
      canonicalIntent: "Check my internet bill online in Pakistan",
      description: "Check internet bills for PTCL, Nayatel, StormFiber, Jazz Broadband, Transworld, and other Pakistani ISPs.",
      clusters: [
        c({ id: "ptcl", slug: "ptcl", path: "/internet-bill-check/ptcl", label: "PTCL Internet Bill", primaryEntity: "PTCL internet bill", canonicalQuestion: "How do I check my PTCL internet bill online?" }),
        c({ id: "nayatel", slug: "nayatel", path: "/internet-bill-check/nayatel", label: "Nayatel Internet Bill", primaryEntity: "Nayatel internet bill", canonicalQuestion: "How do I check my Nayatel bill online?" }),
      ],
    }),

    h({
      id: "solar-hub",
      label: "Solar & Net Metering Hub",
      path: "/guides/solar",
      primaryEntity: "solar net metering Pakistan",
      canonicalIntent: "How to apply for net metering in Pakistan",
      description: "Guide to rooftop solar and NEPRA net metering: eligibility, application process, bidirectional meter installation, and how surplus export offsets your bill.",
      clusters: [
        c({ id: "net-metering", slug: "net-metering", path: "/guides/solar", label: "Net Metering Guide", primaryEntity: "net metering Pakistan NEPRA", canonicalQuestion: "What is net metering in Pakistan and how do I apply?" }),
      ],
    }),

    h({
      id: "programs-hub",
      label: "Government Programs Hub",
      path: "/cross-subsidy-program",
      primaryEntity: "electricity subsidy Pakistan CSS program",
      canonicalIntent: "Register for electricity subsidy in Pakistan",
      description: "Government electricity programs: Cross Subsidy Scheme (CSS) for protected consumers, ENC new connections, and complaint escalation via PMDU and NEPRA.",
      clusters: [
        c({ id: "css", slug: "cross-subsidy-program", path: "/cross-subsidy-program", label: "Cross Subsidy Program (CSS)", primaryEntity: "CSS electricity subsidy Pakistan", canonicalQuestion: "How do I register for the electricity subsidy (CSS) in Pakistan?" }),
        c({ id: "enc", slug: "enc-services", path: "/enc-services", label: "New Connection (ENC)", primaryEntity: "electricity new connection Pakistan", canonicalQuestion: "How do I apply for a new electricity connection in Pakistan?" }),
        c({ id: "complaints", slug: "complaints", path: "/complaints", label: "Electricity Complaints", primaryEntity: "electricity complaint Pakistan NEPRA", canonicalQuestion: "How do I file an electricity complaint in Pakistan?" }),
      ],
    }),
  ];
}

let _hubs: Hub[] | null = null;
export function getHubs(): Hub[] {
  if (!_hubs) _hubs = buildHubs();
  return _hubs;
}

export function getHubById(id: string): Hub | undefined {
  return getHubs().find((h) => h.id === id);
}

export function getHubForPath(path: string): Hub | undefined {
  const hubs = getHubs();
  // exact match first, then cluster match
  const exact = hubs.find((h) => h.url.endsWith(path));
  if (exact) return exact;
  return hubs.find((h) => h.clusters.some((c) => c.url.endsWith(path)));
}

export function getClusterHubId(clusterPath: string): string | undefined {
  return getHubs().find((h) => h.clusters.some((c) => c.url.endsWith(clusterPath)))?.id;
}

/** Returns a JSON-LD isPartOf reference for a page that belongs to a hub. */
export function hubIsPartOf(hubId: string): Record<string, string> | undefined {
  const h = getHubById(hubId);
  if (!h) return undefined;
  return { "@type": "WebPage", "@id": `${h.url}#webpage`, name: h.label, url: h.url };
}
