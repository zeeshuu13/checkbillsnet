"use client";

import { useEffect } from "react";
import Link from "next/link";
import { saveReferenceHistory } from "@/lib/referenceHistory";
import { buildSngplBillUrl, formatSngplConsumer, isValidSngplConsumer, SNGPL_PROVIDER } from "@/lib/sngpl";

export function SngplBillClient({
  consumer,
  locale = "en",
  landingHref = "/sngpl-bill-check",
}: {
  consumer: string;
  locale?: "en" | "ur";
  landingHref?: string;
}) {
  const officialUrl = buildSngplBillUrl(consumer);
  const isUrdu = locale === "ur";
  const copy = isUrdu
    ? {
        invalidTitle: "غلط کنزیومر نمبر",
        invalidText: "SNGPL کنزیومر نمبر 11 ہندسوں کا ہونا چاہیے۔",
        tryAgain: "دوبارہ کوشش کریں",
        back: "واپس SNGPL تلاش پر جائیں",
        subtitle: "سرکاری گیس بل",
        verified: "تصدیق شدہ",
        consumer: "کنزیومر نمبر",
        provider: "ادارہ",
        source: "ذریعہ",
        sourceVal: "SNGPL پورٹل",
        status: "اسٹیٹس",
        statusVal: "تیار",
        access: "رسائی",
        accessVal: "فوری",
        previewHeading: "سرکاری پورٹل پر آپ کیا دیکھیں گے",
        previewItems: [
          ["اکاؤنٹ تفصیل", "نام، پتہ، ٹیرف، زون، بک/صفحہ تفصیل"],
          ["موجودہ بل", "گیس چارجز، فکسڈ چارجز، GST، بقایا اور قابلِ ادائیگی رقم"],
          ["آخری تاریخ", "اجراء کی تاریخ، آخری تاریخ اور تاخیر کی صورتحال"],
          ["ماہانہ ہسٹری", "حالیہ مہینوں کی کھپت اور ادائیگی ہسٹری"],
        ] as [string, string][],
        cta: "میرا مکمل گیس بل دیکھیں",
        official: "سرکاری SNGPL پورٹل پر کھلے گا",
        safe: "محفوظ اور سیکیور",
        tipsHeading: "اہم مشورے",
        tips: [
          "سرکاری صفحہ کھولنے سے پہلے 11 ہندسوں کا کنزیومر نمبر تیار رکھیں۔",
          "ادائیگی سے پہلے آخری تاریخ اور قابلِ ادائیگی رقم ضرور چیک کریں۔",
          "ریکارڈ کے لیے PDF یا اسکرین شاٹ محفوظ کریں۔",
        ],
      }
    : {
        invalidTitle: "Invalid Consumer Number",
        invalidText: "SNGPL consumer numbers must be exactly 11 digits.",
        tryAgain: "Try again",
        back: "Back to SNGPL Search",
        subtitle: "Official Gas Bill",
        verified: "Verified",
        consumer: "Consumer Number",
        provider: "Provider",
        source: "Source",
        sourceVal: "SNGPL Portal",
        status: "Status",
        statusVal: "Ready",
        access: "Access",
        accessVal: "Instant",
        previewHeading: "What you will see on the official portal",
        previewItems: [
          ["Account details", "Name, address, tariff, zone, book and page details"],
          ["Current bill", "Gas charges, fixed charges, GST, arrears and total amount due"],
          ["Due date", "Issue date, due date and late-payment view"],
          ["Monthly history", "Recent billing months with HM3 consumption and payment history"],
        ] as [string, string][],
        cta: "View My Complete Gas Bill",
        official: "Opens on the official SNGPL portal",
        safe: "Safe & secure",
        tipsHeading: "Quick Tips",
        tips: [
          "Keep your 11-digit consumer number handy before opening the official bill.",
          "Use the official due date and total amount due shown on the SNGPL page for payment.",
          "Save a screenshot or PDF after the bill opens for your records.",
        ],
      };

  useEffect(() => {
    if (isValidSngplConsumer(consumer)) {
      saveReferenceHistory(consumer, {
        storageKey: SNGPL_PROVIDER.historyKey,
        isValid: isValidSngplConsumer,
      });
    }
  }, [consumer]);

  if (!isValidSngplConsumer(consumer)) {
    return (
      <div className="bv-error-shell" dir={isUrdu ? "rtl" : "ltr"}>
        <div className="bv-error-card">
          <div className="bv-error-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <p className="bv-error-title">{copy.invalidTitle}</p>
          <p className="bv-error-text">{copy.invalidText}</p>
          <Link href={landingHref} className="bv-btn bv-btn--primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            {copy.tryAgain}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bv-page" dir={isUrdu ? "rtl" : "ltr"}>
      <div className="bv-page__bg" aria-hidden="true">
        <div className="bv-page__bg-gradient" />
        <div className="bv-page__bg-grid" />
        <div className="bv-page__blob bv-page__blob--1" />
        <div className="bv-page__blob bv-page__blob--2" />
        <div className="bv-page__blob bv-page__blob--3" />
      </div>

      <div className="bv-page__content">
        <Link href={landingHref} className="bv-topnav">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
          </svg>
          {copy.back}
        </Link>

        <div className="bv-card">
          <div className="bv-card__glow" aria-hidden="true" />

          <div className="bv-card__header">
            <div className="bv-card__logo-ring" aria-hidden="true">
              <div className="bv-card__logo-plate">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/Sngpl-bill-check.png"
                  alt="SNGPL logo"
                  width={96}
                  height={96}
                  className="bv-card__logo-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="bv-card__header-text">
              <h1 className="bv-card__title">{SNGPL_PROVIDER.name}</h1>
              <p className="bv-card__subtitle">{copy.subtitle}</p>
            </div>
            <span className="bv-card__badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
              {copy.verified}
            </span>
          </div>

          <div className="bv-refbox">
            <div className="bv-refbox__pulse" aria-hidden="true" />
            <div className="bv-refbox__inner">
              <p className="bv-refbox__label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                {copy.consumer}
              </p>
              <p className="bv-refbox__value" dir="ltr">{formatSngplConsumer(consumer)}</p>
            </div>
            <div className="bv-refbox__disco-tag">SNGPL</div>
          </div>

          <div className="bv-info-grid">
            <div className="bv-info-grid__cell">
              <div className="bv-info-grid__icon bv-info-grid__icon--indigo" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2s4 4.35 4 7.5A4 4 0 1 1 8 9.5C8 6.35 12 2 12 2z"/></svg>
              </div>
              <p className="bv-info-grid__key">{copy.provider}</p>
              <p className="bv-info-grid__val">SNGPL</p>
            </div>
            <div className="bv-info-grid__cell">
              <div className="bv-info-grid__icon bv-info-grid__icon--accent" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <p className="bv-info-grid__key">{copy.source}</p>
              <p className="bv-info-grid__val">{copy.sourceVal}</p>
            </div>
            <div className="bv-info-grid__cell">
              <div className="bv-info-grid__icon bv-info-grid__icon--green" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              </div>
              <p className="bv-info-grid__key">{copy.status}</p>
              <p className="bv-info-grid__val bv-info-grid__val--green">{copy.statusVal}</p>
            </div>
            <div className="bv-info-grid__cell">
              <div className="bv-info-grid__icon bv-info-grid__icon--amber" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <p className="bv-info-grid__key">{copy.access}</p>
              <p className="bv-info-grid__val">{copy.accessVal}</p>
            </div>
          </div>

          <div className="bv-preview">
            <p className="bv-preview__heading">{copy.previewHeading}</p>
            <div className="bv-preview__items">
              {copy.previewItems.map(([title, sub], index) => (
                <div key={title} className="bv-preview__item">
                  <div className="bv-preview__dot" aria-hidden="true">{index + 1}</div>
                  <div>
                    <p className="bv-preview__item-title">{title}</p>
                    <p className="bv-preview__item-sub">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <a href={officialUrl} target="_blank" rel="noopener noreferrer" className="bv-cta-btn">
            <span className="bv-cta-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </span>
            <span className="bv-cta-btn__text">{copy.cta}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="bv-cta-btn__arrow" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>

          <div className="bv-cta-meta">
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              {copy.official}
            </span>
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              {copy.safe}
            </span>
          </div>
        </div>

        <div className="bv-tips">
          <p className="bv-tips__heading">{copy.tipsHeading}</p>
          <ul className="bv-tips__list">
            {copy.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
