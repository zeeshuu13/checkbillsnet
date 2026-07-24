import { NextRequest, NextResponse } from "next/server";
import { fetchPitcBill } from "@/lib/pitcBillFetch";
import { resolvePitcBillPath } from "@/lib/data/discos";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
/** Match bill page; project “Function max duration” in Vercel must be ≥ this value or the cap wins. */
export const maxDuration = 100;
export const preferredRegion = ["bom1", "sin1", "hkg1"];

export async function GET(req: NextRequest) {
  const ref = req.nextUrl.searchParams.get("refno")?.replace(/\D/g, "") ?? "";
  if (ref.length < 10 || ref.length > 14) {
    return NextResponse.json(
      { error: "Reference number must be 10–14 digits." },
      { status: 400 }
    );
  }

  const discoRaw = req.nextUrl.searchParams.get("disco");
  const pitcPath = resolvePitcBillPath(discoRaw);
  if (pitcPath === null) {
    return NextResponse.json(
      {
        error:
          "Invalid disco. Use a valid PITC path: lescobill, gepcobill, fescobill, iescobill, mepcobill, pescobill, hazecobill, hescobill, sepcobill, qescobill, tescobill.",
      },
      { status: 400 }
    );
  }

  const result = await fetchPitcBill(ref, pitcPath);
  if (!result.ok) {
    const body: { error: string; preview?: string } = { error: result.error };
    if (result.preview) body.preview = result.preview;
    return NextResponse.json(body, { status: result.status });
  }

  return NextResponse.json({ html: result.html, ref: result.ref, disco: pitcPath });
}
