import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        /* `/` already allows sitemap; list it explicitly so tools never confuse it with blocked `/api/*` paths. */
        allow: ["/seo/sitemap.xml", "/sitemap.xml", "/", "/llms.txt"],
        disallow: ["/api/bill", "/*-bill-check/bill", "/billcheck/*/bill"],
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
    sitemap: `${base}/seo/sitemap.xml`,
  };
}
