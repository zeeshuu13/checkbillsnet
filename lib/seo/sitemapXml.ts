import type { MetadataRoute } from "next";

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildSitemapXml(entries: MetadataRoute.Sitemap): string {
  const rows = entries.map((e) => {
    const loc = escapeXml(e.url);
    const lastmod =
      e.lastModified != null
        ? `\n    <lastmod>${escapeXml(new Date(e.lastModified).toISOString().slice(0, 10))}</lastmod>`
        : "";
    const changefreq =
      e.changeFrequency != null ? `\n    <changefreq>${escapeXml(e.changeFrequency)}</changefreq>` : "";
    const priority =
      e.priority != null ? `\n    <priority>${String(e.priority)}</priority>` : "";
    return `  <url>\n    <loc>${loc}</loc>${lastmod}${changefreq}${priority}\n  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows.join("\n")}
</urlset>`;
}
