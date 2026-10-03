import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DISCOS } from "./lib/data/discos";
import { ENC_COMPANIES } from "./lib/data/encServices";

/** Turbopack (Next 16 default for `next build`) must resolve `next` from the real app root, not `app/`. */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  /** Remove the "X-Powered-By: Next.js" header — saves ~30 bytes per response and is a security best-practice. */
  poweredByHeader: false,
  /** Gzip all text responses by default. */
  compress: true,
  /**
   * Security / SEO headers. No Content-Security-Policy is set here intentionally:
   * a strict CSP without a per-request nonce blocks Next.js hydration scripts; a nonce-based CSP
   * would force every page to dynamic rendering (losing static generation and CDN caching, which
   * hurts Core Web Vitals and SEO). If CSP is required, configure it at the edge (Nginx/Cloudflare)
   * with `'unsafe-inline'` on `script-src` or add a nonce pipeline in the proxy later.
   *
   * ── DevTools "CSP blocks eval" / script-src ──────────────────────────────────
   * This app does **not** send CSP from Next. If Chrome reports CSP blocking `eval`/`Function`,
   * the policy almost always comes from **your host / CDN** (Cloudflare Transform Rules, host
   * “secure headers”, Nginx `add_header Content-Security-Policy`, etc.). Fix it there, not here:
   * multiple CSP headers combine as an intersection (stricter wins per directive), so a permissive
   * header added in this file cannot loosen a stricter policy set at the edge.
   *
   * The only cross-origin runtime dependency this site has is the PITC bill host — there are no
   * advertising, analytics or tag-manager origins to allow-list.
   */
  async headers() {
    const isProd = process.env.NODE_ENV === "production";
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          /**
           * HSTS: tells browsers to always use HTTPS for 2 years.
           * Passes Lighthouse "Use a strong HSTS policy" audit.
           */
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          /**
           * COOP: same-origin-allow-popups so AdSense popups (ad clicks) still work
           * while preventing cross-origin window access. Passes "Ensure proper origin
           * isolation with COOP" audit without breaking ad revenue.
           */
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
        ],
      },
      /**
       * Production only: Next.js content-hashes every file under _next/static — safe to cache
       * forever. In dev, Turbopack can reuse chunk filenames, so "immutable" makes the browser
       * serve stale client JS/CSS (and Next.js logs a warning). Dev keeps default no-cache.
       */
      ...(isProd
        ? [
            {
              source: "/_next/static/:path*",
              headers: [
                { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
                /**
                 * Prevents Googlebot from treating JS/CSS asset URLs as indexable pages.
                 * Googlebot can still fetch these assets for rendering — the header only
                 * blocks indexing of the asset URL itself, not asset loading during crawl.
                 * Do NOT add /_next/static to robots.txt Disallow: that would break JS rendering.
                 */
                { key: "X-Robots-Tag", value: "noindex" },
              ],
            },
          ]
        : []),
      {
        /** Self-hosted images in /public/images — cache for 7 days, revalidate in background. */
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/photos/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
      {
        /**
         * DISCO marks and brand assets. These were falling through to the generic page rule and
         * getting a 4-hour TTL, which Lighthouse flagged as 76 KiB of avoidable repeat-visit
         * transfer. They are company logos that change roughly never, so 30 days with background
         * revalidation is safe — and not `immutable`, since the filenames carry no content hash
         * and a logo refresh has to be able to propagate.
         */
        source: "/disco/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        /** Brand marks — same reasoning as the DISCO logos above. */
        source: "/:file(checkbills-net-logo\\.png|checkbills-net-mark\\.svg|checkbills-net-icon\\.png|favicon\\.png)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        /**
         * Static pages (all public routes except API, _next, images, bill result pages).
         * s-maxage=600 lets CDN/edge serve stale for 10 min; SWR revalidates in background.
         * Bill result pages are intentionally excluded — they're noindex and reference-specific.
         */
        /* `disco` and the brand files are excluded like `images`: they have their own long-lived
           rule below, and this one would otherwise override it with s-maxage=600. */
        source: "/((?!api|_next|images|disco|checkbills-net-|favicon\\.png|.*\\/bill$).*)",
        headers: [
          { key: "Cache-Control", value: "public, s-maxage=600, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
  turbopack: {
    root: projectRoot,
  },
  /** Self-hosted (Hostinger VPS, Docker): one `node server.js` bundle + copied `public`/`.next/static`. */
  /**
   * NOT enabling `experimental.inlineCss`.
   *
   * Tried it against the render-blocking-CSS finding and measured it as a clear regression: Next
   * emits the full stylesheet once per nested layout segment, so each document carried three
   * copies. /tariff went from 103 KB raw (plus a 21 KB gzipped stylesheet cached once and shared
   * by every route) to 540 KB raw / 86 KB gzipped per document, re-sent on every navigation.
   *
   * The 600 ms Lighthouse attributes to that request is dominated by round-trip latency to a
   * single origin with no CDN in front of it, not by the 21 KB payload. Putting Cloudflare in
   * front of the VPS is the fix; inlining just moves the bytes and multiplies them.
   */
  output: "standalone",
  /** Keep undici on the Node runtime (Agent + IPv4); bundling it into the serverless bundle can break PITC fetches on Vercel. */
  serverExternalPackages: ["undici"],
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  images: {
    /** Serve AVIF first (smaller than WebP), fall back to WebP. Saves 30–50% vs JPEG/PNG. */
    formats: ["image/avif", "image/webp"],
    /** Cache optimised images for 30 days on the CDN edge — reduces origin hits. */
    minimumCacheTTL: 2592000,
    /** Responsive breakpoints matching typical mobile/tablet/desktop widths. */
    deviceSizes: [360, 390, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    /**
     * The whole illustration set under /public/art is first-party SVG generated by
     * `scripts/make-art.mjs` — no user-supplied or remote SVG ever reaches the optimiser, so
     * allowing SVG here is safe. The sandbox + CSP below are belt-and-braces: even if an SVG
     * did carry a script, it could not execute or phone out.
     */
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    /** The only remote image origin is the PITC bill host. No stock-photo CDN is used. */
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bill.pitc.com.pk",
        pathname: "/images/**",
      },
    ],
  },
  /** DISCO URLs: `/pesco-bill-check` → `/billcheck/...`
   *  Service URLs: `/lesco-new-connection` → `/new-connection/lesco` etc.
   */
  async rewrites() {
    const billCheckRewrites = DISCOS.flatMap((d) => {
      const seg = `${d.id}-bill-check`;
      return [
        { source: `/${seg}`,              destination: `/billcheck/${seg}` },
        { source: `/${seg}/bill`,         destination: `/billcheck/${seg}/bill` },
        { source: `/${seg}/how-to-read`,  destination: `/billcheck/${seg}/how-to-read` },
        { source: `/${seg}/load-shedding`,destination: `/billcheck/${seg}/load-shedding` },
        { source: `/${seg}/how-to-find-reference-number`, destination: `/billcheck/${seg}/how-to-find-reference-number` },
      ];
    });

    // Pretty-URL rewrites for ENC service pages.
    // Canonical tags reference /{id}-new-connection, /{id}-track-application etc.
    // but the actual Next.js routes are /new-connection/[disco], /track-application/[disco],
    // /change-application/[disco]. Without these rewrites those canonical URLs 404.
    const serviceRewrites = ENC_COMPANIES.flatMap((c) => [
      // English
      { source: `/${c.id}-new-connection`,    destination: `/new-connection/${c.id}` },
      { source: `/${c.id}-track-application`, destination: `/track-application/${c.id}` },
      { source: `/${c.id}-change-application`,destination: `/change-application/${c.id}` },
      // Urdu
      { source: `/ur/${c.id}-new-connection`,       destination: `/ur/new-connection/${c.id}` },
      { source: `/ur/${c.id}-track-application`,    destination: `/ur/track-application/${c.id}` },
      { source: `/ur/${c.id}-change-application`,   destination: `/ur/change-application/${c.id}` },
    ]);

    return [...billCheckRewrites, ...serviceRewrites];
  },
  /** Old `/company/{id}` URLs → `/{id}-bill-check`; common sitemap filename variants → canonical XML */
  async redirects() {
    const discoRedirects = DISCOS.flatMap((d) => {
      const seg = `${d.id}-bill-check`;
      return [
        {
          source: `/company/${d.id}`,
          destination: `/${seg}`,
          permanent: true,
        },
        {
          source: `/company/${d.id}/bill`,
          destination: `/${seg}/bill`,
          permanent: true,
        },
      ];
    });
    return [
      /**
       * `/sitemap.xml` is the real route and must never appear as a redirect source — redirects
       * match before routes, so it would shadow its own handler.
       *
       * Note also that Next matches these sources case-insensitively. A `/SiteMap.xml` rule
       * therefore also matches `/sitemap.xml` and sends the canonical URL into a 308 loop
       * against itself, which is exactly what happened here. Casing variants need no rule.
       */
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/seo/sitemap.xml", destination: "/sitemap.xml", permanent: true },
      /** Stray bot-injected or mislinked paths that appear in GSC as 404s. */
      { source: "/register", destination: "/", permanent: true },
      { source: "/bangladesh/:path*", destination: "/", permanent: true },
      /**
       * `/gass-bill-check` and `/gass-bill-check-online` were near-duplicate doorway pages
       * (identical SNGPL content/template as `/gas-bill-online`, just a different keyword-variant
       * slug — one was even mislabeled as "SSGC" while serving the same SNGPL content). Consolidated
       * into `/gas-bill-online` as the single canonical gas-bill hub; these 301 preserve any existing
       * links/rankings. Urdu mirrors redirect the same way.
       */
      { source: "/gass-bill-check", destination: "/gas-bill-online", permanent: true },
      { source: "/gass-bill-check-online", destination: "/gas-bill-online", permanent: true },
      { source: "/ur/gass-bill-check", destination: "/ur/gas-bill-online", permanent: true },
      { source: "/ur/gass-bill-check-online", destination: "/ur/gas-bill-online", permanent: true },
      /**
       * `/track-live-train`, `/bill-calculators`, `/internet-speed-test`, and
       * `/aiou-study-resources` were unrelated "partner traffic-funnel" pages with no
       * genuine connection to Pakistani utility bill checking — each existed solely to
       * pass ranking signal to an external affiliated site (railtracking.pk,
       * calculadora.co.uk, speedtester.pk, aioustudio.net). This is a direct match for
       * Google's "site reputation abuse" spam policy, so the pages are removed rather
       * than rewritten. 301s preserve any existing inbound links.
       */
      { source: "/track-live-train", destination: "/", permanent: true },
      { source: "/bill-calculators", destination: "/", permanent: true },
      { source: "/internet-speed-test", destination: "/", permanent: true },
      { source: "/aiou-study-resources", destination: "/", permanent: true },
      ...discoRedirects,
    ];
  },
};

export default nextConfig;
