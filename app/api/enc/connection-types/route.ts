import { NextRequest, NextResponse } from "next/server";

/** GET /api/enc/connection-types?cat_id=1 — proxies to enc.com.pk/get_connection_types.php */
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const cat_id = request.nextUrl.searchParams.get("cat_id") ?? "";
  if (!cat_id || !/^\d+$/.test(cat_id)) {
    return new NextResponse("", { status: 400 });
  }
  try {
    const res = await fetch(
      `https://enc.com.pk/get_connection_types.php?cat_id=${encodeURIComponent(cat_id)}`,
      {
        headers: { Referer: "https://enc.com.pk/", "User-Agent": "Mozilla/5.0" },
        next: { revalidate: 3600 },
      }
    );
    const html = await res.text();
    return new NextResponse(html, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  } catch {
    return new NextResponse("", { status: 502 });
  }
}
