import { NextResponse } from "next/server";
import { buildSitemapXml } from "@/lib/seo/sitemapXml";
import { getSitemapEntries } from "@/lib/seo/getSitemapEntries";

/**
 * Single canonical sitemap at `/seo/sitemap.xml` — already verified in Google Search Console.
 * All URLs (English + Urdu + blog + DISCO + monthly + hubs) are emitted as one flat `<urlset>` so
 * we never have to re-submit a new sitemap property.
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
