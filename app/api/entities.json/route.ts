import { NextResponse } from "next/server";
import { ENTITIES_PUBLIC } from "@/lib/seo/entityGraph";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";
export const revalidate = 86400;

export function GET() {
  const base = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "schema:version": "1.0",
    "dct:title": "CheckBills.net Entity Registry",
    "dct:description": "Machine-readable entity definitions for Pakistan electricity, gas, water, and payment entities covered by CheckBills.net.",
    "dct:modified": new Date().toISOString().slice(0, 10),
    "dct:source": `${base}/api/entities.json`,
    "dct:license": "https://creativecommons.org/licenses/by/4.0/",
    entities: ENTITIES_PUBLIC.map((e) => ({
      id: `${base}/${e.id}#entity`,
      type: e.type,
      name: e.name,
      alternateName: e.alternateName,
      description: e.description,
      url: e.url,
      sameAs: e.sameAs ?? [],
      parentEntity: e.parentId ?? null,
      relatedEntities: e.relatedIds ?? [],
    })),
  };

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
