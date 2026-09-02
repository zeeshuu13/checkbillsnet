import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/content/blogPosts";
import { SOLAR_GUIDES } from "@/lib/content/solarGuides";
import { BILL_DECODER_TERMS } from "@/lib/content/billDecoderContent";
import { DISCOS } from "@/lib/data/discos";
import { evergreenMonthlyBillSlugs } from "@/lib/content/monthlyBillContent";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { gitLastModified, gitLastModifiedForPath } from "@/lib/seo/gitLastModified";

function lastModFromDateString(isoDate: string | undefined, fallback: Date): Date {
  if (!isoDate) return fallback;
  const t = Date.parse(isoDate);
  return Number.isNaN(t) ? fallback : new Date(t);
}

type StaticEntry = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

/**
 * English marketing / tool / informational URLs. Bill **result** pages (the `/bill` leaf under each
 * DISCO landing) are deliberately excluded (they carry `X-Robots-Tag: noindex`).
 */
const STATIC_ENTRIES_EN: StaticEntry[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/blog", priority: 0.9, changeFrequency: "weekly" },
  { path: "/resources", priority: 0.88, changeFrequency: "weekly" },
  { path: "/resources/wapda-offices-pakistan", priority: 0.82, changeFrequency: "monthly" },
  { path: "/resources/electricity-customer-care", priority: 0.82, changeFrequency: "monthly" },
  { path: "/resources/pakistan-electricity-sector", priority: 0.8, changeFrequency: "monthly" },
  { path: "/guides/solar", priority: 0.84, changeFrequency: "weekly" },
  { path: "/tools/electricity-bill-calculator", priority: 0.85, changeFrequency: "monthly" },
  { path: "/tools/gas-bill-calculator", priority: 0.72, changeFrequency: "monthly" },
  { path: "/help/electricity-problems-solutions", priority: 0.88, changeFrequency: "weekly" },
  { path: "/reference-desk", priority: 0.85, changeFrequency: "weekly" },
  { path: "/discos", priority: 0.86, changeFrequency: "weekly" },

  /* Cross Subsidy Program cluster (css.pitc.com.pk funnel) */
  { path: "/cross-subsidy-program", priority: 0.88, changeFrequency: "weekly" },
  { path: "/cross-subsidy-program/check-eligibility", priority: 0.82, changeFrequency: "weekly" },
  { path: "/cross-subsidy-program/who-qualifies", priority: 0.8, changeFrequency: "monthly" },
  { path: "/cross-subsidy-program/how-to-register", priority: 0.82, changeFrequency: "monthly" },
  { path: "/cross-subsidy-program/benefits-and-savings", priority: 0.78, changeFrequency: "monthly" },
  { path: "/qr-code-cross-subsidy-program", priority: 0.87, changeFrequency: "weekly" },

  /* K-Electric subsidy */
  { path: "/k-electric-subsidy", priority: 0.82, changeFrequency: "weekly" },

  /* Topical hubs (Koray-style cluster pages) */
  { path: "/tariff", priority: 0.9, changeFrequency: "weekly" },
  { path: "/tariff/protected-unprotected-consumer", priority: 0.82, changeFrequency: "monthly" },
  { path: "/tariff/slab-benefit-explained", priority: 0.82, changeFrequency: "monthly" },
  { path: "/tariff/fpa-fuel-price-adjustment", priority: 0.82, changeFrequency: "monthly" },
  { path: "/tariff/tv-fee-gst-trs", priority: 0.8, changeFrequency: "monthly" },
  { path: "/pay", priority: 0.9, changeFrequency: "weekly" },
  { path: "/pay/jazzcash", priority: 0.82, changeFrequency: "monthly" },
  { path: "/pay/easypaisa", priority: 0.82, changeFrequency: "monthly" },
  { path: "/pay/bank-app", priority: 0.8, changeFrequency: "monthly" },
  { path: "/pay/1link", priority: 0.78, changeFrequency: "monthly" },
  { path: "/pay/atm", priority: 0.78, changeFrequency: "monthly" },
  { path: "/complaints", priority: 0.9, changeFrequency: "weekly" },
  { path: "/offices", priority: 0.88, changeFrequency: "monthly" },

  /* ENC / connection flows */
  { path: "/enc-services", priority: 0.82, changeFrequency: "weekly" },
  { path: "/enc-services/print-demand-notice", priority: 0.7, changeFrequency: "monthly" },
  { path: "/enc-services/upload-demand-notice", priority: 0.7, changeFrequency: "monthly" },
  { path: "/enc-services/pay-demand-notice", priority: 0.7, changeFrequency: "monthly" },
  { path: "/enc-services/print-form", priority: 0.68, changeFrequency: "monthly" },
  { path: "/new-connection", priority: 0.76, changeFrequency: "monthly" },
  { path: "/change-application", priority: 0.74, changeFrequency: "monthly" },
  { path: "/track-application", priority: 0.74, changeFrequency: "monthly" },

  /* Gas (SNGPL / SSGC) */
  { path: "/gas-bill-online", priority: 0.78, changeFrequency: "weekly" },
  { path: "/sngpl-bill-check", priority: 0.78, changeFrequency: "weekly" },

  /* Water bills (WASA / KWSB) */
  { path: "/water-bill-check", priority: 0.82, changeFrequency: "weekly" },
  { path: "/water-bill-check/wasa-lahore", priority: 0.78, changeFrequency: "monthly" },
  { path: "/water-bill-check/wasa-faisalabad", priority: 0.76, changeFrequency: "monthly" },
  { path: "/water-bill-check/wasa-rawalpindi", priority: 0.76, changeFrequency: "monthly" },
  { path: "/water-bill-check/wasa-multan", priority: 0.74, changeFrequency: "monthly" },
  { path: "/water-bill-check/wasa-gujranwala", priority: 0.74, changeFrequency: "monthly" },
  { path: "/water-bill-check/kwsb-karachi", priority: 0.78, changeFrequency: "monthly" },
  { path: "/water-bill-check/wasa-hyderabad", priority: 0.72, changeFrequency: "monthly" },
  { path: "/water-bill-check/wasa-peshawar", priority: 0.72, changeFrequency: "monthly" },

  /* Internet bills (ISPs) */
  { path: "/internet-bill-check", priority: 0.82, changeFrequency: "weekly" },
  { path: "/internet-bill-check/ptcl", priority: 0.8, changeFrequency: "monthly" },
  { path: "/internet-bill-check/nayatel", priority: 0.76, changeFrequency: "monthly" },
  { path: "/internet-bill-check/stormfiber", priority: 0.76, changeFrequency: "monthly" },
  { path: "/internet-bill-check/transworld", priority: 0.74, changeFrequency: "monthly" },
  { path: "/internet-bill-check/wateen", priority: 0.72, changeFrequency: "monthly" },
  { path: "/internet-bill-check/optix", priority: 0.7, changeFrequency: "monthly" },
  { path: "/internet-bill-check/jazz-broadband", priority: 0.74, changeFrequency: "monthly" },
  { path: "/internet-bill-check/linkdotnet", priority: 0.7, changeFrequency: "monthly" },

  /* Editorial / brand / legal */
  { path: "/about", priority: 0.75, changeFrequency: "monthly" },
  { path: "/about/editorial-team", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about/editorial-standards", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.65, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.5, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.5, changeFrequency: "yearly" },
  { path: "/disclaimer", priority: 0.5, changeFrequency: "yearly" },
  { path: "/sitemap", priority: 0.55, changeFrequency: "monthly" },
];

/** Urdu mirror root + high-traffic static paths. Dynamic Urdu URLs are added below. */
const STATIC_ENTRIES_UR: StaticEntry[] = [
  { path: "/ur", priority: 0.85, changeFrequency: "weekly" },
  { path: "/ur/sngpl-bill-check", priority: 0.7, changeFrequency: "weekly" },
  { path: "/ur/gas-bill-online", priority: 0.7, changeFrequency: "weekly" },
  { path: "/ur/enc-services", priority: 0.7, changeFrequency: "weekly" },
];

type PushFn = (path: string, priority: number, changeFrequency: StaticEntry["changeFrequency"], lastModified?: Date) => void;

function makeEntries(): { entries: MetadataRoute.Sitemap; push: PushFn; now: Date; base: string } {
  const base = getSiteUrl();
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];
  const push: PushFn = (path, priority, changeFrequency, lastModified = now) =>
    entries.push({ url: `${base}${path}`, lastModified, changeFrequency, priority });
  return { entries, push, now, base };
}

/** English static marketing / tool / hub pages (including the new tariff / pay / complaints / offices hubs). */
export function getEnglishSitemapEntries(): MetadataRoute.Sitemap {
  const { entries, push, now } = makeEntries();
  for (const s of STATIC_ENTRIES_EN) push(s.path, s.priority, s.changeFrequency, gitLastModifiedForPath(s.path, now));
  const solarGuideMod = gitLastModified("app/(public)/guides/solar/[slug]/page.tsx", now);
  for (const g of SOLAR_GUIDES) push(`/guides/solar/${g.slug}`, 0.78, "monthly", solarGuideMod);
  const billDecoderMod = gitLastModified("app/(public)/bill-decoder/[term]/page.tsx", now);
  push("/bill-decoder", 0.88, "monthly", gitLastModifiedForPath("/bill-decoder", now));
  for (const t of BILL_DECODER_TERMS) push(`/bill-decoder/${t.slug}`, 0.75, "monthly", billDecoderMod);
  return entries;
}

/** Urdu mirror pages. */
export function getUrduSitemapEntries(): MetadataRoute.Sitemap {
  const { entries, push, now, base } = makeEntries();
  const urBillCheckMod = gitLastModified("app/ur/[billCheck]/page.tsx", now);
  const urNewConnMod = gitLastModified("app/ur/new-connection/[disco]/page.tsx", now);
  const urTrackMod = gitLastModified("app/ur/track-application/[disco]/page.tsx", now);
  const urChangeAppMod = gitLastModified("app/ur/change-application/[disco]/page.tsx", now);
  const urEncMod = gitLastModified("app/ur/enc-services/[disco]/page.tsx", now);

  for (const s of STATIC_ENTRIES_UR) push(s.path, s.priority, s.changeFrequency, gitLastModifiedForPath(s.path, now));
  for (const d of DISCOS) {
    push(`/ur/${d.id}-bill-check`, 0.72, "weekly", urBillCheckMod);
    // Canonical pretty URLs — /ur/new-connection/[disco] etc. 307-redirect here.
    push(`/ur/${d.id}-new-connection`, 0.58, "monthly", urNewConnMod);
    push(`/ur/${d.id}-track-application`, 0.56, "monthly", urTrackMod);
    push(`/ur/${d.id}-change-application`, 0.55, "monthly", urChangeAppMod);
    push(`/ur/enc-services/${d.id}`, 0.58, "monthly", urEncMod);
  }
  const urMonthlyMod = gitLastModified("lib/content/monthlyBillContent.ts", now);
  for (const slug of evergreenMonthlyBillSlugs()) push(`/ur/${slug}`, 0.58, "weekly", urMonthlyMod);
  void base;
  return entries;
}

/** Blog + long-form guides. */
export function getBlogSitemapEntries(): MetadataRoute.Sitemap {
  const { entries, now, base } = makeEntries();
  for (const post of BLOG_POSTS) {
    entries.push({
      url: `${base}/blog/${post.slug}`,
      lastModified: lastModFromDateString(post.date, now),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }
  return entries;
}

/** DISCO landings + per-DISCO sub-pages + monthly English pages (highest ranking pressure). */
export function getDiscoSitemapEntries(): MetadataRoute.Sitemap {
  const { entries, push, now } = makeEntries();
  const billCheckMod = gitLastModified("app/(public)/billcheck/[billCheck]/page.tsx", now);
  const howToReadMod = gitLastModified("app/(public)/billcheck/[billCheck]/how-to-read/page.tsx", now);
  const loadSheddingMod = gitLastModified("app/(public)/billcheck/[billCheck]/load-shedding/page.tsx", now);
  const referenceNumberMod = gitLastModified("app/(public)/billcheck/[billCheck]/how-to-find-reference-number/page.tsx", now);
  const complaintsMod = gitLastModified("app/(public)/complaints/[discoId]/page.tsx", now);
  const officesMod = gitLastModified("app/(public)/offices/[discoId]/page.tsx", now);
  const newConnMod = gitLastModified("app/(public)/new-connection/[disco]/page.tsx", now);
  const changeAppMod = gitLastModified("app/(public)/change-application/[disco]/page.tsx", now);
  const trackAppMod = gitLastModified("app/(public)/track-application/[disco]/page.tsx", now);
  const encMod = gitLastModified("app/(public)/enc-services/[disco]/page.tsx", now);
  const discoHubMod = gitLastModified("app/(public)/discos/[disco]/page.tsx", now);

  for (const d of DISCOS) {
    push(`/discos/${d.id}`, 0.84, "weekly", discoHubMod);
    push(`/${d.id}-bill-check`, 0.9, "weekly", billCheckMod);
    push(`/${d.id}-bill-check/how-to-read`, 0.78, "monthly", howToReadMod);
    push(`/${d.id}-bill-check/load-shedding`, 0.78, "weekly", loadSheddingMod);
    push(`/${d.id}-bill-check/how-to-find-reference-number`, 0.76, "monthly", referenceNumberMod);
    push(`/complaints/${d.id}`, 0.8, "monthly", complaintsMod);
    push(`/offices/${d.id}`, 0.78, "monthly", officesMod);
    // Canonical pretty URLs (see next.config.ts serviceRewrites) — the underlying
    // /new-connection/[disco] etc. routes 307-redirect here, so list the destination
    // Google should actually crawl/index, not the redirect source.
    push(`/${d.id}-new-connection`, 0.72, "monthly", newConnMod);
    push(`/${d.id}-change-application`, 0.7, "monthly", changeAppMod);
    push(`/${d.id}-track-application`, 0.7, "monthly", trackAppMod);
    push(`/enc-services/${d.id}`, 0.72, "monthly", encMod);
  }
  const monthlyMod = gitLastModified("lib/content/monthlyBillContent.ts", now);
  for (const slug of evergreenMonthlyBillSlugs()) push(`/${slug}`, 0.72, "weekly", monthlyMod);
  return entries;
}

/**
 * Full flat URL list. The XML handler at `/sitemap.xml` emits this as a single `<urlset>` —
 * deliberately, not a sitemap index — since that sitemap is already verified in Search Console
 * and splitting it into child sitemaps now would mean submitting new sitemap URLs to GSC for no
 * ranking benefit, only a reporting-granularity one. See the comment in
 * `app/sitemap.xml/route.ts` for the reasoning.
 */
export function getSitemapEntries(): MetadataRoute.Sitemap {
  return [
    ...getEnglishSitemapEntries(),
    ...getUrduSitemapEntries(),
    ...getBlogSitemapEntries(),
    ...getDiscoSitemapEntries(),
  ];
}
