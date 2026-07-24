import { NextResponse } from "next/server";
import { getKnowledgePack, getAllKnowledgePackIds } from "@/lib/content/knowledgePacks";

export const dynamic = "force-static";
export const revalidate = 86400;

export function generateStaticParams() {
  return getAllKnowledgePackIds().map((topic) => ({ topic }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const pack = getKnowledgePack(topic);

  if (!pack) {
    return NextResponse.json(
      {
        error: "not_found",
        message: `Knowledge pack '${topic}' does not exist.`,
        available: getAllKnowledgePackIds(),
      },
      {
        status: 404,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      }
    );
  }

  const response = {
    schema_version: "1.0",
    "@context": "https://schema.org/",
    "@type": "Dataset",
    license: "https://creativecommons.org/licenses/by/4.0/",
    ...pack,
  };

  return NextResponse.json(response, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
