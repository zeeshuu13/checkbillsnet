import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Quick diagnostics for production issues (temp domain, Hostinger, Vercel).
 * Open: GET /api/health
 */
export async function GET() {
  const started = Date.now();
  let pitcStatus: number | null = null;
  let pitcError: string | null = null;

  try {
    const res = await fetch("https://bill.pitc.com.pk/mepcobill", {
      method: "GET",
      headers: { "User-Agent": "CheckBillsHealth/1.0" },
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    });
    pitcStatus = res.status;
  } catch (e) {
    pitcError = e instanceof Error ? e.message : "unknown";
  }

  return NextResponse.json({
    ok: true,
    uptimeMs: Date.now() - started,
    node: process.version,
    vercel: Boolean(process.env.VERCEL),
    region: process.env.VERCEL_REGION ?? null,
    pitcSessionProbe: {
      status: pitcStatus,
      error: pitcError,
      reachable: pitcStatus !== null && pitcStatus < 500,
    },
    hint:
      pitcError || (pitcStatus !== null && pitcStatus >= 500)
        ? "Server cannot reach PITC reliably from this host (common on cloud IPs). Your laptop may still work."
        : "PITC responded to a quick probe from this server.",
  });
}
