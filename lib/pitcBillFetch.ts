/**
 * Fetches bill HTML from PITC (bill.pitc.com.pk/{pitcBillPath}).
 * Same ASP.NET session + POST for every DISCO — only the path changes (mepcobill, lescobill, …).
 *
 * Uses undici with IPv4-only connect: many hosts (e.g. Vercel) return "fetch failed" when IPv6
 * routes to bill.pitc.com.pk are broken or unroutable; the global `fetch` follows DNS order.
 */

import { setDefaultResultOrder } from "node:dns";
import { Agent, fetch as undiciFetch } from "undici";
import { PITC_BILL_PATH_SET } from "@/lib/data/discos";

const ORIGIN = "https://bill.pitc.com.pk";

/* Prefer A/IPv4 ordering for Node’s native fetch fallback (Vercel / some hosts have broken IPv6 to PK). */
setDefaultResultOrder("ipv4first");

/**
 * Wall-clock budget for one full `fetchPitcBill` call (session GET + POST + optional redirect).
 * Must stay well under the Vercel “Function max duration” project setting — on the default Hobby
 * tier that’s 10s, so we aim for ~8s. When you raise the project cap (Pro) or self-host, set
 * `PITC_INVOCATION_BUDGET_MS` and we use the larger value.
 */
function pitcInvocationBudgetMs(): number {
  const override = process.env.PITC_INVOCATION_BUDGET_MS;
  if (override) {
    const ms = Number.parseInt(override, 10);
    if (Number.isFinite(ms) && ms >= 3000) return ms;
  }
  const raw = process.env.VERCEL_FUNCTION_MAX_DURATION;
  if (raw) {
    const sec = Number.parseInt(raw, 10);
    if (Number.isFinite(sec) && sec > 0) {
      return Math.max(4000, sec * 1000 - 1500);
    }
  }
  /*
   * On Vercel we can’t see the project’s real function cap at runtime, so we default to 8.5s —
   * comfortably under the 10s Hobby cap. Raise via PITC_INVOCATION_BUDGET_MS when on Pro.
   * Long per-request budgets made every failure look like a 60s hang in the browser.
   */
  if (process.env.VERCEL) {
    return 8_500;
  }
  /* Self-hosted (Hostinger VPS etc.): PITC can be slow across international hops, allow more room. */
  return 30_000;
}

/** Per-request hard cap — each HTTP hop must finish in this window or we abort and retry / give up. */
function pitcPerRequestBudgetMs(totalBudgetMs: number): number {
  /*
   * One attempt is GET + POST (+ sometimes a GET redirect). We size per-hop to ≈⅓ of the budget so
   * a full attempt still has headroom, and a hung first hop aborts fast enough to leave time for a
   * retry attempt instead of blowing the whole invocation on one slow connect.
   */
  return Math.max(2500, Math.min(6500, Math.floor(totalBudgetMs / 3)));
}

/** Shared pool; force IPv4 for PITC only (does not affect other outbound requests). */
const pitcAgent = new Agent({
  connect: {
    family: 4,
    /* Keep TCP connect short — a hung IPv4 route here would stall the whole invocation. */
    timeout: 4_000,
  },
  /* Ensure body reads don’t silently sit open past the invocation cap. */
  bodyTimeout: 6_000,
  headersTimeout: 6_000,
});

/**
 * One HTTP hop to PITC. Races both transport paths against a hard AbortController deadline so a
 * flaky connect never steals the full serverless budget.
 *
 * Production (Vercel) occasionally returns `fetch failed` from the Node default fetch on the first
 * connect to `bill.pitc.com.pk` while undici succeeds — and vice versa. We try undici first (it
 * honours our IPv4-only Agent) and fall back to the native fetch if it throws immediately.
 */
async function pitcFetch(
  input: string,
  init: RequestInit | undefined,
  perRequestBudgetMs: number,
  parentSignal: AbortSignal
): Promise<Response> {
  if (parentSignal.aborted) throw new DOMException("Aborted", "AbortError");

  const controller = new AbortController();
  const onParentAbort = () => controller.abort(parentSignal.reason);
  parentSignal.addEventListener("abort", onParentAbort, { once: true });
  const hardTimer = setTimeout(() => controller.abort(new Error("PITC request timeout")), perRequestBudgetMs);

  const merged: RequestInit = {
    ...(init ?? {}),
    signal: controller.signal,
    cache: "no-store",
  };

  try {
    try {
      return (await undiciFetch(input, {
        ...merged,
        dispatcher: pitcAgent,
      } as Parameters<typeof undiciFetch>[1])) as unknown as Response;
    } catch (undiciErr) {
      if (controller.signal.aborted) throw undiciErr;
      try {
        return await fetch(input, merged);
      } catch {
        throw undiciErr;
      }
    }
  } finally {
    clearTimeout(hardTimer);
    parentSignal.removeEventListener("abort", onParentAbort);
  }
}

function formatPitcNetworkError(e: unknown): string {
  if (!(e instanceof Error)) {
    return "Could not reach the electricity bill portal. Please try again in a moment.";
  }
  const cause =
    "cause" in e && e.cause instanceof Error ? e.cause.message : "";
  const combined = cause ? `${e.message} ${cause}` : e.message;
  const low = combined.toLowerCase();
  if (
    e.name === "TimeoutError" ||
    low.includes("timeout") ||
    low.includes("aborted")
  ) {
    /* Short copy for visitors — no Vercel/hosting jargon (operators: see HOSTINGER.md). */
    return (
      "The bill portal did not finish in time. Please try again in a minute, or open your bill on the official PITC website using the link below."
    );
  }
  if (
    low.includes("fetch failed") ||
    low.includes("econnreset") ||
    low.includes("etimedout") ||
    low.includes("enotfound") ||
    low.includes("certificate") ||
    low.includes("ssl")
  ) {
    return "Could not reach the electricity bill portal (connection issue). Please try again in a minute.";
  }
  return e.message;
}
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
const ACCEPT =
  "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8";

const BROWSER_HEADERS: HeadersInit = {
  "User-Agent": UA,
  Accept: ACCEPT,
  "Accept-Language": "en-US,en;q=0.9",
};

function cookieHeaderFromResponse(res: Response): string {
  const getSetCookie = res.headers.getSetCookie?.();
  if (getSetCookie && getSetCookie.length) {
    const map = new Map<string, string>();
    for (const line of getSetCookie) {
      const part = line.split(";")[0]?.trim();
      if (!part?.includes("=")) continue;
      const i = part.indexOf("=");
      map.set(part.slice(0, i), part.slice(i + 1));
    }
    return [...map.entries()].map(([k, v]) => `${k}=${v}`).join("; ");
  }
  const raw = res.headers.get("set-cookie");
  if (!raw) return "";
  const parts = raw.split(/,(?=\s*[A-Za-z_][A-Za-z0-9_-]*=)/);
  const map = new Map<string, string>();
  for (const p of parts) {
    const seg = p.trim().split(";")[0];
    if (!seg?.includes("=")) continue;
    const j = seg.indexOf("=");
    map.set(seg.slice(0, j), seg.slice(j + 1));
  }
  return [...map.entries()].map(([k, v]) => `${k}=${v}`).join("; ");
}

function mergeCookies(a: string, b: string): string {
  const map = new Map<string, string>();
  for (const chunk of [a, b]) {
    for (const part of chunk.split(";")) {
      const p = part.trim();
      if (!p.includes("=")) continue;
      const i = p.indexOf("=");
      map.set(p.slice(0, i), p.slice(i + 1));
    }
  }
  return [...map.entries()].map(([k, v]) => `${k}=${v}`).join("; ");
}

function extractHiddenInput(html: string, name: string): string {
  const esc = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(
    `<input[^>]+name="${esc}"[^>]*value="([^"]*)"`,
    "i"
  );
  let m = html.match(re);
  if (m) return m[1];
  const re2 = new RegExp(
    `<input[^>]+value="([^"]*)"[^>]+name="${esc}"`,
    "i"
  );
  m = html.match(re2);
  return m ? m[1] : "";
}

function formBodyFromPage(html: string, ref: string): URLSearchParams {
  const vs = extractHiddenInput(html, "__VIEWSTATE");
  const vsg = extractHiddenInput(html, "__VIEWSTATEGENERATOR");
  const ev = extractHiddenInput(html, "__EVENTVALIDATION");
  const rt = extractHiddenInput(html, "__RequestVerificationToken");
  const body = new URLSearchParams();
  body.set("__EVENTTARGET", "");
  body.set("__EVENTARGUMENT", "");
  body.set("__LASTFOCUS", "");
  body.set("__VIEWSTATE", vs);
  body.set("__VIEWSTATEGENERATOR", vsg);
  body.set("__EVENTVALIDATION", ev);
  body.set("rbSearchByList", "refno");
  body.set("searchTextBox", ref);
  body.set("ruCodeTextBox", "");
  body.set("__RequestVerificationToken", rt);
  body.set("btnSearch", "Search");
  return body;
}

/**
 * PITC returns HTML with user-visible errors (e.g. wrong DISCO for this reference).
 * Example: "The given input does not belongs to LESCO" — we must show it in the iframe, not replace with a generic API error.
 */
function hasPitcUserFeedback(html: string): boolean {
  const compact = html.replace(/\s+/g, " ");
  if (/does not belongs? to\b/i.test(compact)) return true;
  if (/the given input\b/i.test(compact)) return true;
  if (/does not belong\b/i.test(compact)) return true;
  if (/invalid\s+reference/i.test(compact)) return true;
  if (/reference\s+number.*invalid/i.test(compact)) return true;
  if (/consumer\s+id.*invalid/i.test(compact)) return true;
  if (/no\s+record\s+found/i.test(compact)) return true;
  if (/could\s+not\s+be\s+found/i.test(compact)) return true;
  if (/<span[^>]*id="lblSnapError"[^>]*>[\s\S]*?\S[\s\S]*?<\/span>/i.test(html))
    return true;
  return false;
}

/** Successful bill document — same template across DISCOs with different titles. */
function isLikelyBillHtml(html: string): boolean {
  if (
    /<title>[^<]*ONLINE BILL<\/title>/i.test(html) &&
    html.includes("maincontent") &&
    html.includes("fontsize")
  ) {
    return true;
  }
  if (html.includes("MEPCO ONLINE BILL")) return true;
  if (
    html.includes("MULTAN ELECTRIC POWER COMPANY") &&
    (html.includes("maincontent") || html.includes("fontsize"))
  ) {
    return true;
  }
  if (html.includes("LESCO ONLINE BILL")) return true;
  if (
    html.includes("LAHORE ELECTRIC SUPPLY COMPANY") &&
    (html.includes("maincontent") || html.includes("fontsize"))
  ) {
    return true;
  }
  return false;
}

/** Initial search page only (no bill, no known PITC message). */
function isSearchFormHtml(html: string): boolean {
  if (!html.includes("Search Your Electricity Bill")) return false;
  if (hasPitcUserFeedback(html)) return false;
  if (html.includes("maincontent") && html.includes("fontsize")) return false;
  if (/<title>[^<]*ONLINE BILL<\/title>/i.test(html)) return false;
  return true;
}

export type FetchPitcBillResult =
  | { ok: true; html: string; ref: string }
  | {
      ok: false;
      error: string;
      status: number;
      preview?: string;
    };

export function isAllowedPitcBillPath(p: string): boolean {
  const t = p.trim().toLowerCase();
  return PITC_BILL_PATH_SET.has(t);
}

async function fetchPitcBillOnce(
  ref: string,
  base: string,
  signal: AbortSignal,
  perRequestBudgetMs: number
): Promise<FetchPitcBillResult> {
  const sessionRes = await pitcFetch(
    base,
    {
      headers: BROWSER_HEADERS,
      cache: "no-store",
    },
    perRequestBudgetMs,
    signal
  );
  const cookies1 = cookieHeaderFromResponse(sessionRes);
  const sessionHtml = await sessionRes.text();

  if (!sessionRes.ok) {
    return {
      ok: false,
      error: `PITC session page returned ${sessionRes.status}`,
      status: 502,
    };
  }

  if (!cookies1) {
    return {
      ok: false,
      error: "Could not read session cookies from PITC.",
      status: 502,
    };
  }

  const vs = extractHiddenInput(sessionHtml, "__VIEWSTATE");
  if (!vs) {
    return {
      ok: false,
      error:
        "Could not parse PITC search form (missing __VIEWSTATE). The portal layout may have changed.",
      status: 502,
    };
  }

  const body = formBodyFromPage(sessionHtml, ref);

  const postRes = await pitcFetch(
    base,
    {
      method: "POST",
      headers: {
        ...BROWSER_HEADERS,
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        Cookie: cookies1,
        Referer: base,
        Origin: ORIGIN,
      },
      body: body.toString(),
      cache: "no-store",
      redirect: "manual",
    },
    perRequestBudgetMs,
    signal
  );

  const cookies2 = mergeCookies(cookies1, cookieHeaderFromResponse(postRes));

  let html = "";

  if (postRes.status === 302 || postRes.status === 301) {
    const loc = postRes.headers.get("location");
    if (!loc) {
      return {
        ok: false,
        error: "PITC POST returned redirect without Location.",
        status: 502,
      };
    }
    const finalUrl = new URL(loc, ORIGIN).href;
    const getRes = await pitcFetch(
      finalUrl,
      {
        headers: {
          ...BROWSER_HEADERS,
          Cookie: cookies2,
          Referer: base,
        },
        cache: "no-store",
        redirect: "follow",
      },
      perRequestBudgetMs,
      signal
    );
    html = await getRes.text();
    if (!getRes.ok) {
      return {
        ok: false,
        error: `PITC bill page returned ${getRes.status}`,
        status: 502,
      };
    }
  } else if (postRes.ok) {
    html = await postRes.text();
  } else {
    return {
      ok: false,
      error: `PITC search POST returned ${postRes.status}`,
      status: 502,
    };
  }

  if (hasPitcUserFeedback(html)) {
    return { ok: true, html, ref };
  }
  if (isLikelyBillHtml(html)) {
    return { ok: true, html, ref };
  }
  if (isSearchFormHtml(html)) {
    return {
      ok: false,
      error:
        "PITC still showed the search form. Check the reference number or try again.",
      status: 502,
    };
  }

  return {
    ok: false,
    error: "Unexpected response from PITC (not a recognized bill page).",
    status: 502,
    preview: html.slice(0, 280),
  };
}

/**
 * @param ref - digits-only reference, 10–14 chars (caller validates)
 * @param pitcBillPath - e.g. `mepcobill`, `lescobill` (no leading slash)
 */
export async function fetchPitcBill(
  ref: string,
  pitcBillPath: string
): Promise<FetchPitcBillResult> {
  const path = pitcBillPath.trim().replace(/^\/+/, "").toLowerCase();
  if (!isAllowedPitcBillPath(path)) {
    return { ok: false, error: "Unsupported distribution company.", status: 400 };
  }

  const base = `${ORIGIN}/${path}`;

  const budgetMs = pitcInvocationBudgetMs();
  const perRequestBudgetMs = pitcPerRequestBudgetMs(budgetMs);
  const signal = AbortSignal.timeout(budgetMs);
  /*
   * Enable a single retry whenever the overall budget is at least ~1.7× of one full attempt
   * (one attempt is typically 2 hops ≈ 2 × perRequestBudgetMs). On Vercel’s 8.5s default budget
   * this still allows one retry after a fast network failure.
   */
  const maxAttempts = budgetMs >= perRequestBudgetMs * 1.7 ? 2 : 1;

  /*
   * Transient PITC failures that are worth retrying inside our budget. PITC occasionally returns a
   * 200 with no Set-Cookie or a truncated form on the first hit after an idle connection — a second
   * attempt with a fresh session almost always succeeds. We do NOT retry once we have a user-facing
   * PITC message (`hasPitcUserFeedback`) since the wrong reference won’t become right by retrying.
   */
  const isRetryableOk = (r: FetchPitcBillResult) =>
    !r.ok &&
    r.status === 502 &&
    typeof r.error === "string" &&
    (r.error.includes("session cookies") ||
      r.error.includes("__VIEWSTATE") ||
      r.error.includes("still showed the search form") ||
      r.error.startsWith("PITC session page returned"));

  let lastErr: unknown;
  let lastResult: FetchPitcBillResult | null = null;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (signal.aborted) break;
    try {
      const r = await fetchPitcBillOnce(ref, base, signal, perRequestBudgetMs);
      if (r.ok || !isRetryableOk(r)) return r;
      lastResult = r;
    } catch (e) {
      lastErr = e;
      if (signal.aborted) break;
    }
    if (attempt < maxAttempts - 1) {
      await new Promise((r) => setTimeout(r, 250));
    }
  }

  if (lastResult) return lastResult;

  return {
    ok: false,
    error: formatPitcNetworkError(lastErr),
    status: signal.aborted ? 504 : 502,
  };
}

export async function fetchMepcoBill(ref: string): Promise<FetchPitcBillResult> {
  return fetchPitcBill(ref, "mepcobill");
}
