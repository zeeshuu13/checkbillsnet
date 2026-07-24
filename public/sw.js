/* CheckBills.net — pass-through service worker (PWA install + no stale bill/API caching) */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

function shouldBypassServiceWorker(pathname) {
  if (
    pathname === "/sitemap.xml" ||
    pathname === "/seo/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname === "/manifest.webmanifest" ||
    pathname.startsWith("/api/bill")
  ) {
    return true;
  }
  /*
   * DISCO bill-check landing + result (e.g. /mepco-bill-check, …/bill, /billcheck/…).
   * Let the browser handle these navigations directly — intercepted fetch + Response.error()
   * surfaces as “FetchEvent … network error” in DevTools and can break offline recovery.
   */
  if (/-bill-check(\/bill)?\/?$/.test(pathname)) {
    return true;
  }
  if (/^\/billcheck\/[^/]+(\/bill)?\/?$/.test(pathname)) {
    return true;
  }
  return false;
}

self.addEventListener("fetch", (e) => {
  try {
    const url = new URL(e.request.url);
    if (url.origin !== self.location.origin) {
      return;
    }
    if (shouldBypassServiceWorker(url.pathname)) {
      return;
    }
  } catch {
    /* fall through */
  }

  e.respondWith(
    fetch(e.request).catch(() => {
      /* Avoid "Uncaught (in promise) TypeError: Failed to fetch" when respondWith rejects. */
      return Response.error();
    })
  );
});
