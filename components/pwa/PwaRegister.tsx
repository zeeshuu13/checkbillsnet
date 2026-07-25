"use client";

import { useEffect } from "react";

/**
 * Registers the service worker.
 *
 * Runs in development too, not only production: the worker owns the notification surface, so
 * skipping it locally would make that feature impossible to exercise. Safe to register here
 * because the worker caches nothing — every fetch is passed straight through.
 */
export function PwaRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  return null;
}
