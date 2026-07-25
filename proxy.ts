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
     *   - `/sitemap.xml` and `/robots.txt` — the proxy adds headers that have no business on
     *     crawler-facing XML/text responses.
     *   - `/disco/*` — the locally generated company marks.
     *   - Static image / manifest assets.
     */
    "/((?!_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|disco/|art/|.*\\.(?:ico|png|jpg|jpeg|svg|gif|webp|webmanifest)$).*)",
  ],
};
