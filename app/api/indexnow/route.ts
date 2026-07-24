import { NextRequest, NextResponse } from "next/server";
import { getSitemapEntries } from "@/lib/seo/getSitemapEntries";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const INDEXNOW_KEY = "e7c3b0b911f34feeb639bead6523f2eb";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

// Only allow internal/cron calls with a shared secret
function isAuthorized(req: NextRequest): boolean {
  const secret = req.headers.get("x-indexnow-secret");
  return secret === process.env.INDEXNOW_SECRET;
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const host = new URL(getSiteUrl()).hostname;
  const urlList = getSitemapEntries().map((e) => e.url);

  // IndexNow accepts max 10 000 URLs per request; chunk if needed
  const chunks: string[][] = [];
  for (let i = 0; i < urlList.length; i += 10_000) {
    chunks.push(urlList.slice(i, i + 10_000));
  }

  const results = await Promise.all(
    chunks.map((urls) =>
      fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          host,
          key: INDEXNOW_KEY,
          keyLocation: `${getSiteUrl()}/${INDEXNOW_KEY}.txt`,
          urlList: urls,
        }),
      }).then((r) => ({ status: r.status, urls: urls.length }))
    )
  );

  const allOk = results.every((r) => r.status === 200 || r.status === 202);
  return NextResponse.json({ ok: allOk, submitted: urlList.length, results });
}

export async function GET() {
  return NextResponse.json({
    key: INDEXNOW_KEY,
    keyLocation: `${getSiteUrl()}/${INDEXNOW_KEY}.txt`,
    totalUrls: getSitemapEntries().length,
    endpoint: INDEXNOW_ENDPOINT,
  });
}
