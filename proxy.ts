import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/** Mirrors HTML robots + Google preview preferences at the HTTP layer. */
const X_ROBOTS_INDEX =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/** Bill HTML result pages stay out of the index (session-like / ref-specific). */
const X_ROBOTS_NOINDEX = "noindex, follow";

function isDiscoBillResultPath(pathname: string): boolean {
  return /-bill-check\/bill\/?$/.test(pathname) || /^\/billcheck\/[^/]+\/bill\/?$/.test(pathname);
}

export function proxy(request: NextRequest) {
  const res = NextResponse.next();
  res.headers.set(
    "X-Robots-Tag",
    isDiscoBillResultPath(request.nextUrl.pathname)
      ? X_ROBOTS_NOINDEX
      : X_ROBOTS_INDEX
  );
  return res;
}

export const config = {
  matcher: [
    /*
     * Skip:
     *   - `/sitemap.xml` (redirects to `/seo/sitemap.xml`) and `/seo/sitemap.xml` (XML route) — keep
     *     the proxy off XML responses.
     *   - `/ads.txt` — AdSense's crawler reads it as plain text and our X-Robots-Tag header
     *     should not appear on this file.
     *   - `/app-ads.txt` — same reasoning, in case it's added later.
     *   - Static image / manifest assets.
     */
    "/((?!_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|seo/sitemap\\.xml|manifest\\.webmanifest|ads\\.txt|app-ads\\.txt|.*\\.(?:ico|png|jpg|jpeg|svg|gif|webp|webmanifest)$).*)",
  ],
};
