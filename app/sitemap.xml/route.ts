import { NextResponse } from "next/server";
import { buildSitemapXml } from "@/lib/seo/sitemapXml";
import { getSitemapEntries } from "@/lib/seo/getSitemapEntries";

/**
 * The site's only sitemap, served at the conventional `/sitemap.xml`.
 *
 * Every URL — English, Urdu, blog, per-DISCO, monthly and the hub pages — is emitted as one flat
 * `<urlset>` rather than a sitemap index. At this scale (a few hundred URLs, well under the
 * 50,000 limit) an index adds a fetch without adding anything, and it keeps Search Console to a
 * single submitted property.
 */
export async function GET() {
  const xml = buildSitemapXml(getSitemapEntries());
  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
