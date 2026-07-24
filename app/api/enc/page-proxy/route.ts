import { NextRequest, NextResponse } from "next/server";

/**
 * GET /api/enc/page-proxy?page=consumer_form.php
 *
 * Fetches a full enc.com.pk page, then:
 *  1. Injects <base href="https://enc.com.pk/"> so CSS/JS/images load from enc.com.pk
 *  2. Hides enc.com.pk header/footer/nav via injected CSS so only the form is visible
 *  3. Rewrites relative AJAX endpoint URLs in the JavaScript to our own API proxy routes
 *     (prevents CORS errors since the proxied page is served from our domain)
 *  4. Returns the modified HTML — meant to be shown in a same-origin <iframe>
 */

const ENC_BASE = "https://enc.com.pk";

const ALLOWED_PAGES: Record<string, string> = {
  "consumer_form.php": `${ENC_BASE}/consumer_form.php`,
  "consumer_change_form.php": `${ENC_BASE}/consumer_change_form.php`,
};

export const dynamic = "force-dynamic";

const HIDE_ENC_CHROME = `
<style>
  /* Hide ENC navigation & footer — this form is embedded in CheckBills.net */
  table:first-child > tbody > tr:first-child,
  .nc_header, .enc_nav, nav.navbar, nav.navbar-inverse,
  .col-md-2 .dropdown, #tab_div, .nc_footer, footer,
  .col-md-12 > p:last-child, body > table:first-child,
  a[href*="pitc-logo"] { display: none !important; }
  body { background: #fff !important; padding: 8px !important; margin: 0 !important; }
  .panel, .panel-default { box-shadow: none !important; }
</style>
`;

/** Rewrite JavaScript AJAX URL strings to our API proxies so cross-origin XHR doesn't fail */
function rewriteAjaxUrls(html: string): string {
  return html
    .replace(/(['"])get_subdivions\.php\1/g, '"/api/enc/subdivisions"')
    .replace(/url\s*:\s*'get_subdivions\.php'/g, "url: '/api/enc/subdivisions'")
    .replace(/url\s*:\s*"get_subdivions\.php"/g, 'url: "/api/enc/subdivisions"')
    .replace(/'get_connection_types\.php/g, "'/api/enc/connection-types")
    .replace(/"get_connection_types\.php/g, '"/api/enc/connection-types')
    .replace(/'get_load\.php/g, "'/api/enc/load")
    .replace(/"get_load\.php/g, '"/api/enc/load')
    .replace(/(['"])consumer_form_data_get\.php\1/g, '"/api/enc/form-data"')
    .replace(/url\s*:\s*'consumer_form_data_get\.php'/g, "url: '/api/enc/form-data'")
    .replace(/url\s*:\s*"consumer_form_data_get\.php"/g, 'url: "/api/enc/form-data"');
}

export async function GET(request: NextRequest) {
  const page = request.nextUrl.searchParams.get("page") ?? "";
  const targetUrl = ALLOWED_PAGES[page];

  if (!targetUrl) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const res = await fetch(targetUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Referer: `${ENC_BASE}/`,
        Accept: "text/html,application/xhtml+xml,*/*",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });

    let html = await res.text();

    // 1. Inject base href for CSS/JS/images
    html = html.replace(
      /<head[^>]*>/i,
      (m) => `${m}<base href="${ENC_BASE}/">${HIDE_ENC_CHROME}`
    );

    // 2. Rewrite AJAX URLs to our proxies
    html = rewriteAjaxUrls(html);

    return new NextResponse(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        // Allow this page to be framed by our own site
        "X-Frame-Options": "SAMEORIGIN",
      },
    });
  } catch {
    return new NextResponse(
      `<html><body style="font-family:sans-serif;padding:2rem">
         <h3>Unable to load form</h3>
         <p>The ENC portal may be temporarily unavailable. Please visit
            <a href="${targetUrl}" target="_blank" rel="noopener">enc.com.pk</a> directly.</p>
       </body></html>`,
      { status: 502, headers: { "Content-Type": "text/html; charset=utf-8" } }
    );
  }
}
