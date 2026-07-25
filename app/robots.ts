import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        /* `/` already covers the sitemap; listing it explicitly stops audit tools reporting it
           as blocked by the `/api/*` disallow below. */
        allow: ["/sitemap.xml", "/", "/llms.txt"],
        disallow: [
          "/api/bill",
          "/*-bill-check/bill",
          "/billcheck/*/bill",
          "/api/enc/",
          "/api/health",
          "/api/indexnow",
        ],
      },
      // Explicitly allow AI/LLM crawlers so they can index our content and llms.txt
      { userAgent: "GPTBot",          allow: ["/"] },
      { userAgent: "ChatGPT-User",    allow: ["/"] },
      { userAgent: "CCBot",           allow: ["/"] },
      { userAgent: "anthropic-ai",    allow: ["/"] },
      { userAgent: "ClaudeBot",       allow: ["/"] },
      { userAgent: "Google-Extended", allow: ["/"] },
      { userAgent: "PerplexityBot",   allow: ["/"] },
      { userAgent: "cohere-ai",       allow: ["/"] },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
