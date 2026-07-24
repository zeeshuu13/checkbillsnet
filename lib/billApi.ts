/** Shared client-side parsing for /api/bill responses. */

export function parseBillApiBody(
  res: Response,
  raw: string,
  pageOrigin: string
):
  | { ok: true; data: { html?: string; error?: string; ref?: string } }
  | { ok: false; error: string } {
  const ct = res.headers.get("content-type") ?? "";
  const trimmed = raw.trimStart();
  if (
    trimmed.startsWith("<") ||
    /text\/html/i.test(ct) ||
    /application\/xhtml\+xml/i.test(ct)
  ) {
    return {
      ok: false,
      error:
        `This tab is at ${pageOrigin}, but /api/bill returned a web page (HTML) instead of JSON — so the Next.js server is probably not serving this URL. ` +
        `In a terminal: cd mepco-web → npm run dev (if the port is busy, npm run dev:3050 and open http://localhost:3050). ` +
        `Use that link in the browser. Do not use Live Server, file://, or opening HTML from the parent MepcoBill folder; those have no API.`,
    };
  }
  try {
    const data = JSON.parse(raw) as { html?: string; error?: string; ref?: string };
    return { ok: true, data };
  } catch {
    return {
      ok: false,
      error: `Unexpected response (HTTP ${res.status}). The server did not return JSON.`,
    };
  }
}

export async function fetchBillFromApi(
  ref: string,
  origin: string,
  signal?: AbortSignal,
  disco?: string
): Promise<
  | { ok: true; html: string; ref: string }
  | { ok: false; error: string; status?: number }
> {
  const q = new URLSearchParams({ refno: ref });
  if (disco) q.set("disco", disco);
  const res = await fetch(`/api/bill?${q.toString()}`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal,
  });
  const raw = await res.text();
  const parsed = parseBillApiBody(res, raw, origin);
  if (!parsed.ok) return { ok: false, error: parsed.error, status: res.status };
  const data = parsed.data;
  if (!res.ok) {
    return { ok: false, error: data.error ?? "Request failed.", status: res.status };
  }
  if (!data.html) {
    return { ok: false, error: "Empty response." };
  }
  return { ok: true, html: data.html, ref: data.ref ?? ref };
}
