"use client";

import { useCallback, useEffect, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

/**
 * Survives React Strict Mode remounts: if we `preventDefault()` on `beforeinstallprompt` and state
 * resets, we still need this reference so `prompt()` can run and DevTools stops warning.
 */
let chromiumDeferredPrompt: BeforeInstallPromptEvent | null = null;

const DISMISS_KEY = "checkbills-pwa-install-dismissed";
const IOS_HINT_KEY = "checkbills-ios-add-hint-dismissed";

function isIOSSafari() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const iOS = /iPad|iPhone|iPod/.test(ua);
  const webkit = /WebKit/.test(ua);
  const noChrome = !/CriOS|FxiOS|EdgiOS/.test(ua);
  return iOS && webkit && noChrome;
}

function isStandalonePwa() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/**
 * Chromium: install banner when `beforeinstallprompt` fires (needs manifest + SW).
 * iOS Safari: dismissible hint only (no programmatic install).
 */
export function InstallAppPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [showChromium, setShowChromium] = useState(false);
  const [showIos, setShowIos] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || isStandalonePwa()) return;
    try {
      if (localStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {
      /* ignore */
    }

    const onBip = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setShowChromium(true);
      setShowIos(false);
    };

    window.addEventListener("beforeinstallprompt", onBip);
    return () => window.removeEventListener("beforeinstallprompt", onBip);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || isStandalonePwa()) return;
    if (!isIOSSafari()) return;
    try {
      if (localStorage.getItem(IOS_HINT_KEY) === "1") return;
    } catch {
      /* ignore */
    }

    const t = window.setTimeout(() => {
      setShowIos((prev) => {
        if (prev) return prev;
        return true;
      });
    }, 4500);

    return () => window.clearTimeout(t);
  }, []);

  const dismissChromium = useCallback(() => {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
    chromiumDeferredPrompt = null;
    setShowChromium(false);
    setDeferred(null);
  }, []);

  const onInstall = useCallback(async () => {
    const ev = chromiumDeferredPrompt ?? deferred;
    if (!ev) return;
    await ev.prompt();
    await ev.userChoice;
    chromiumDeferredPrompt = null;
    setShowChromium(false);
    setDeferred(null);
  }, [deferred]);

  const dismissIos = useCallback(() => {
    try {
      localStorage.setItem(IOS_HINT_KEY, "1");
    } catch {
      /* ignore */
    }
    setShowIos(false);
  }, []);

  if (isStandalonePwa()) return null;

  if (showChromium && deferred) {
    return (
      <div className="install-prompt" role="dialog" aria-labelledby="install-prompt-title">
        <div className="install-prompt__inner">
          <div className="install-prompt__text">
            <p id="install-prompt-title" className="install-prompt__title">
              Install CheckBills.net
            </p>
            <p className="install-prompt__desc">
              Add this site to your device for quick access to the electricity bill checker.
            </p>
          </div>
          <div className="install-prompt__actions">
            <button type="button" className="install-prompt__btn install-prompt__btn--primary" onClick={onInstall}>
              Install app
            </button>
            <button type="button" className="install-prompt__btn install-prompt__btn--ghost" onClick={dismissChromium}>
              Not now
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showIos && !showChromium) {
    return (
      <div className="install-prompt install-prompt--ios" role="dialog" aria-labelledby="ios-hint-title">
        <div className="install-prompt__inner">
          <div className="install-prompt__text">
            <p id="ios-hint-title" className="install-prompt__title">
              Add to Home Screen
            </p>
            <p className="install-prompt__desc">
              Tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>, to open CheckBills.net like an app.
            </p>
          </div>
          <button type="button" className="install-prompt__btn install-prompt__btn--ghost" onClick={dismissIos}>
            OK
          </button>
        </div>
      </div>
    );
  }

  return null;
}
