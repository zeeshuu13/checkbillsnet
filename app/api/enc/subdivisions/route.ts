import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  // Accept both 'company' (our standard) and 'comp' (enc.com.pk native parameter name)
  const company =
    req.nextUrl.searchParams.get("company") ??
    req.nextUrl.searchParams.get("comp");
  if (!company || !/^\d+$/.test(company)) {
    return NextResponse.json({ error: "Missing or invalid company" }, { status: 400 });
  }

  try {
    const resp = await fetch(
      `https://enc.com.pk/get_subdivions.php?company=${encodeURIComponent(company)}`,
      { next: { revalidate: 3600 } }
    );
    if (!resp.ok) {
      return NextResponse.json({ error: "ENC upstream error" }, { status: 502 });
    }
    const data = await resp.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to fetch subdivisions" }, { status: 502 });
  }
}
