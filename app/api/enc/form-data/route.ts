import { NextRequest, NextResponse } from "next/server";

/** GET /api/enc/form-data?type=Domestic — proxies to enc.com.pk/consumer_form_data_get.php */
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get("type") ?? "";
  try {
    const res = await fetch(
      `https://enc.com.pk/consumer_form_data_get.php?type=${encodeURIComponent(type)}`,
      {
        headers: { Referer: "https://enc.com.pk/", "User-Agent": "Mozilla/5.0" },
      }
    );
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}
