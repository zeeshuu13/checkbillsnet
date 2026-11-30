"use client";

import { useEffect, useState } from "react";

const PLAY_URL =
  "https://play.google.com/store/apps/details?id=pk.checkbills.app&referrer=utm_source%3Dcheckbills.net%26utm_medium%3Dhome_popup";
const STORAGE_KEY = "cb-app-popup-dismissed";
const SNOOZE_MS = 3 * 24 * 60 * 60 * 1000; // show again after 3 days
const DELAY_MS = 3500; // let the page (and the bill form) load first

const PAINS = [
  "ہر مہینے ریفرنس نمبر ڈھونڈنے کی جھنجھٹ؟",
  "بار بار براؤزر کھول کر لمبا انتظار؟",
  "بل کی آخری تاریخ گزر جاتی ہے اور جرمانہ لگ جاتا ہے؟",
];

const GAINS = [
  "تمام بجلی کمپنیاں ایک ہی ایپ میں",
  "ایک ٹیپ میں تازہ بل، فوری اور تیز",
  "بالکل مفت — کوئی رجسٹریشن نہیں",
];

/** Urdu "install our Android app" popup, shown on the home pages only. */
export function AppInstallPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const last = Number(localStorage.getItem(STORAGE_KEY) || 0);
      if (Date.now() - last < SNOOZE_MS) return;
    } catch {
      /* storage blocked: still show once */
    }
    const t = setTimeout(() => setOpen(true), DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  function close() {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
  }

  if (!open) return null;

  return (
    <div className="aip-overlay" onClick={close}>
      <div
        className="aip"
        role="dialog"
        aria-modal="true"
        aria-labelledby="aip-title"
        dir="rtl"
        lang="ur"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="aip__x" onClick={close} aria-label="بند کریں">
          ×
        </button>

        <div className="aip__head">
          <img src="/images/app/icon.webp" alt="" width={64} height={64} className="aip__icon" />
          <div>
            <span className="aip__badge">نئی ایپ · مفت</span>
            <h2 id="aip-title" className="aip__title">
              بجلی کا بل اب موبائل ایپ پر!
            </h2>
            <p className="aip__rating">
              <span aria-hidden="true">★★★★☆</span> ۴٫۳ ریٹنگ · ۱ ہزار+ ڈاؤن لوڈز
            </p>
          </div>
        </div>

        <ul className="aip__pains">
          {PAINS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <div className="aip__shots" aria-hidden="true">
          <img src="/images/app/shot1.webp" alt="" loading="lazy" />
          <img src="/images/app/shot2.webp" alt="" loading="lazy" />
          <img src="/images/app/shot3.webp" alt="" loading="lazy" />
        </div>

        <ul className="aip__gains">
          {GAINS.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>

        <a className="aip__cta" href={PLAY_URL} target="_blank" rel="noopener" onClick={close}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path fill="currentColor" d="M3.6 1.8 13.5 12l-9.9 10.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Zm11 11.3 2.6 2.6-11.5 6.6 8.9-9.2Zm3.9-3.9 2.7 1.6c.8.5.8 1.7 0 2.2l-2.7 1.6-2.9-2.8 2.9-2.6ZM5.7 1.7l11.5 6.6-2.6 2.6-8.9-9.2Z" />
          </svg>
          ابھی مفت انسٹال کریں — گوگل پلے
        </a>

        <button type="button" className="aip__later" onClick={close}>
          بعد میں
        </button>
      </div>
    </div>
  );
}
