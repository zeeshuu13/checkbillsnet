import { NextRequest, NextResponse } from "next/server";

/**
 * Server-side POST proxy for enc.com.pk form submissions.
 *
 * For actions that require a PHP session (tracking), the proxy automatically:
 *   1. GETs the source page to establish a PHPSESSID session cookie
 *   2. Extracts the dynamic CSRF token from that page
 *   3. POSTs to the action URL with the session cookie + fresh CSRF
 *
 * For actions that don't require a session (print DN, print form, pay DN),
 * the proxy simply POSTs directly.
 */

const BASE = "https://enc.com.pk/";

/**
 * Actions that require a PHP session and fresh CSRF token.
 * Maps action filename → source page to GET first.
 */
const SESSION_REQUIRED: Record<string, string> = {
  "track_app_action.php": "track_application.php",
  "track_app_action_p.php": "track_application.php",
  "track_change_app_action.php": "track_application.php",
  "upload_dn_action.php": "upload_dn.php",
};

/** Valid action filenames (whitelist). */
const ALLOWED_ACTIONS = new Set([
  "track_app_action.php",
  "track_app_action_p.php",
  "track_change_app_action.php",
  "print_dn_action.php",
  "change_print_dn_action.php",
  "print_application_form_action.php",
  "change_print_app_form_action.php",
  "pay_demand_notice_test.php",
  "upload_dn_action.php",
]);

function extractAction(url: string): string | null {
  if (!url.startsWith(BASE)) return null;
  const file = url.slice(BASE.length).split("?")[0];
  return ALLOWED_ACTIONS.has(file) ? file : null;
}

/**
 * CSS + JS deps that the ENC layout normally provides.
 * Injected into every response so Bootstrap, Highcharts timeline, and
 * Font Awesome render correctly whether we get a full page or a fragment.
 *
 * IMPORTANT:
 * - jQuery must load BEFORE Highcharts (Highcharts registers $.fn.highcharts on load)
 * - Highcharts served from code.highcharts.com returns 403 inside iframes; use jsDelivr
 * - Fragment responses include their own jQuery/Bootstrap JS tags which are stripped
 *   by stripDuplicateScripts() before wrapping, so the head jQuery is the only instance
 */
const ENC_DEPS = `
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@4.5.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://maxcdn.bootstrapcdn.com/font-awesome/4.3.0/css/font-awesome.min.css" rel="stylesheet">
  <link href="layout.css" rel="stylesheet">
  <link href="css.css" rel="stylesheet">
  <link href="newcss.css" rel="stylesheet">
  <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.5.0/dist/js/bootstrap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/highcharts/highcharts.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/highcharts/modules/timeline.js"></script>`;

/**
 * Remove jQuery and Bootstrap JS script tags from a fragment.
 * The fragment already has these in its body, which would overwrite the
 * global jQuery instance that Highcharts registered on at head-load time.
 */
function stripDuplicateScripts(html: string): string {
  return html
    .replace(/<script[^>]+src="[^"]*jquery[^"]*"[^>]*><\/script>/gi, "")
    .replace(/<script[^>]+src="[^"]*bootstrap[^"]*\.js[^"]*"[^>]*><\/script>/gi, "");
}

function prepareHtml(html: string): string {
  const baseTag = `<base href="${BASE}">`;

  // Full HTML page — inject base href + deps into <head>
  if (/<!DOCTYPE|<html\b/i.test(html)) {
    return html.replace(/<head[^>]*>/i, (m) => `${m}${baseTag}${ENC_DEPS}`);
  }

  // Fragment (what action pages return) — wrap in a full HTML document
  const cleanHtml = stripDuplicateScripts(html);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${baseTag}
  ${ENC_DEPS}
  <style>
    /* ---- base ---- */
    * { box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 13px; padding: 16px 20px; margin: 0; background: #fff; color: #333; }

    /* ---- highcharts timeline: scrollable on mobile ---- */
    #chart-scroll-wrapper {
      width: 100%;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      border: 1px solid #E2D8C8;
      border-radius: 8px;
      background: #fafbfc;
      margin-bottom: 24px;
      padding: 8px 0 4px;
    }
    /* hint for mobile users */
    #chart-scroll-wrapper::before {
      display: none;
      content: "← Swipe to see full progress →";
      text-align: center;
      font-size: 11px;
      color: #888;
      padding: 0 0 6px;
      width: 100%;
    }
    #container {
      /* minimum 900px so all stages are always legible; grows to fill wider screens */
      min-width: 900px;
      width: 100%;
      margin: 0 !important;
      min-height: 300px;
    }

    /* ---- consumer info: 2-col grid on ≥600 px, single col on mobile ---- */
    .col-md-12 > .col-md-6 {
      display: inline-flex !important;
      width: calc(50% - 4px) !important;
      float: none !important;
      align-items: baseline;
      padding: 6px 10px 6px 0 !important;
      vertical-align: top;
    }
    .col-md-12 > .col-md-6 .col-md-3,
    .col-md-12 > .col-md-6 .col-md-2 {
      flex: 0 0 148px !important;
      width: 148px !important;
      max-width: 148px !important;
      font-weight: 700 !important;
      color: #444 !important;
      white-space: normal;
      word-break: break-word;
      font-size: 12px;
    }
    .col-md-12 > .col-md-6 .col-md-4 {
      flex: 1 !important;
      width: auto !important;
      color: #1a56ad !important;
      margin-left: 0 !important;
    }
    .col-md-12 > .col-md-6 .col-md-4 .row { margin: 0 !important; }

    /* ---- mobile: stack consumer fields to full width ---- */
    @media (max-width: 599px) {
      body { padding: 12px; font-size: 12px; }
      #chart-scroll-wrapper::before { display: block; }
      .col-md-12 > .col-md-6 {
        width: 100% !important;
        display: flex !important;
        padding: 5px 0 !important;
        border-bottom: 1px solid #F4EFE6;
      }
      .col-md-12 > .col-md-6:last-child { border-bottom: none; }
      .col-md-12 > .col-md-6 .col-md-3,
      .col-md-12 > .col-md-6 .col-md-2 {
        flex: 0 0 130px !important;
        width: 130px !important;
        max-width: 130px !important;
      }
    }

    /* ---- section headings ---- */
    h4[style*='font-weight: bold'], h4 { font-size: 15px; color: #453C55; border-bottom: 2px solid #E2D8C8; padding-bottom: 8px; margin-bottom: 12px; }

    /* ---- application status box ---- */
    #app_status { background: #f0fdf4; border: 1px solid #86efac; border-radius: 6px; padding: 12px 16px; margin-top: 12px; }
    #app_status h4 { border-color: #86efac; }
    #app_status p { margin: 0; font-size: 13px; color: #166534; font-weight: 600; }

    /* ---- days badge ---- */
    span[style*='border-radius: 12px'] { display: inline-block; }

    /* ---- view documents button ---- */
    .btn-success { background-color: #16a34a !important; border-color: #16a34a !important; }
  </style>
</head>
<body>
${cleanHtml}
<script>
/* Wrap #container in a horizontally-scrollable div for mobile */
(function(){
  var c = document.getElementById('container');
  if(c && !document.getElementById('chart-scroll-wrapper')){
    var w = document.createElement('div');
    w.id = 'chart-scroll-wrapper';
    c.parentNode.insertBefore(w, c);
    w.appendChild(c);
  }
  /* Reflow chart to fill scroll wrapper width after DOM settles */
  setTimeout(function(){
    if(typeof Highcharts !== 'undefined'){
      Highcharts.charts.forEach(function(ch){ if(ch) ch.reflow(); });
    }
  }, 200);
})();
</script>
</body>
</html>`;
}

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

async function establishSession(
  sourcePage: string
): Promise<{ sessId: string; csrf: string }> {
  const r = await fetch(`${BASE}${sourcePage}`, {
    headers: { "User-Agent": UA, Accept: "text/html,*/*" },
    signal: AbortSignal.timeout(15_000),
  });
  const cookie = r.headers.get("set-cookie") ?? "";
  const html = await r.text();
  const sessMatch = cookie.match(/PHPSESSID=([^;]+)/);
  const csrfMatch = html.match(/name="csrf"\s+value="([^"]+)"/);
  return {
    sessId: sessMatch?.[1] ?? "",
    csrf: csrfMatch?.[1] ?? "",
  };
}

export async function POST(request: NextRequest) {
  let body: { url: string; fields: Record<string, string> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { url, fields } = body;
  const actionFile = extractAction(url ?? "");

  if (!actionFile) {
    return NextResponse.json(
      { error: "Invalid or disallowed target URL" },
      { status: 400 }
    );
  }

  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(fields ?? {})) {
    // Skip any client-supplied csrf — proxy fetches it fresh where needed
    if (k === "csrf") continue;
    params.set(k, String(v));
  }

  try {
    const sourcePage = SESSION_REQUIRED[actionFile];
    const extraHeaders: Record<string, string> = {};

    if (sourcePage) {
      const { sessId, csrf } = await establishSession(sourcePage);
      if (sessId) extraHeaders["Cookie"] = `PHPSESSID=${sessId}`;
      if (csrf) params.set("csrf", csrf);
    }

    const upstream = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": UA,
        Referer: BASE,
        Origin: "https://enc.com.pk",
        Accept: "text/html,application/xhtml+xml,*/*",
        ...extraHeaders,
      },
      body: params.toString(),
      redirect: "follow",
      signal: AbortSignal.timeout(25_000),
    });

    const html = await upstream.text();

    // If redirected to login.php the session establishment failed
    if (upstream.url.includes("login.php") || html.includes("id=\"loginForm\"")) {
      return new NextResponse(
        "<html><body style='font-family:sans-serif;padding:2rem'><h3>Session error</h3><p>Could not establish a session with the ENC portal. Please try again.</p></body></html>",
        { status: 502, headers: { "Content-Type": "text/html; charset=utf-8" } }
      );
    }

    return new NextResponse(prepareHtml(html), {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  } catch {
    return new NextResponse(
      "<html><body style='font-family:sans-serif;padding:2rem'><h3>Unable to reach ENC server</h3><p>The ENC portal may be temporarily unavailable. Please try again or visit <a href='https://enc.com.pk' target='_blank'>enc.com.pk</a> directly.</p></body></html>",
      { status: 502, headers: { "Content-Type": "text/html; charset=utf-8" } }
    );
  }
}
