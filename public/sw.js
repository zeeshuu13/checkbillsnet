/*
 * CheckBills.net service worker.
 *
 * Two jobs: stay out of the way of bill fetches (no stale billing data, ever), and own the
 * notification surface. It caches nothing by design — a cached bill is a wrong bill.
 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

function shouldBypassServiceWorker(pathname) {
  if (
    pathname === "/sitemap.xml" ||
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


/* ── Notifications ─────────────────────────────────────────────────────────
 * `notificationclick` focuses an existing tab rather than opening a duplicate — a reminder
 * should take you back to the tab you already have open, not pile up windows.
 *
 * The `push` handler is wired but nothing sends to it yet: real push needs a VAPID key pair and
 * a server holding each subscription endpoint. See lib/notifications.ts for why that is a
 * privacy-policy decision rather than a missing endpoint.
 * ───────────────────────────────────────────────────────────────────────── */

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || "/";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if (client.url.includes(self.location.origin) && "focus" in client) {
          client.navigate(target).catch(() => {});
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    })
  );
});

self.addEventListener("push", (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = { title: "CheckBills.net", body: event.data ? event.data.text() : "" };
  }

  event.waitUntil(
    self.registration.showNotification(payload.title || "CheckBills.net", {
      body: payload.body || "",
      icon: "/favicon.png",
      badge: "/favicon.png",
      tag: payload.tag || "cb-push",
      data: { url: payload.url || "/" },
    })
  );
});
