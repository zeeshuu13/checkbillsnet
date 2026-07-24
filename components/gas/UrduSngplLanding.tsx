"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ReferenceHistoryInput } from "@/components/forms/ReferenceHistoryInput";
import { HOME_IMAGES } from "@/lib/content/homeImages";
import { digitsOnly, formatSngplConsumer, isValidSngplConsumer, SNGPL_PROVIDER } from "@/lib/sngpl";

export function UrduSngplLanding({ defaultConsumer = "" }: { defaultConsumer?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(defaultConsumer);
  const [error, setError] = useState("");
  const consumer = digitsOnly(value);

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (!isValidSngplConsumer(consumer)) {
      setError("درست 11 ہندسوں والا SNGPL کنزیومر نمبر درج کریں۔");
      return;
    }

    router.push(`/ur/sngpl-bill-check/bill?consumer=${encodeURIComponent(consumer)}`);
  };

  return (
    <article className="company-page-header" dir="rtl">
      <section className="hp-hero" aria-labelledby="sngpl-hero-title-ur">
        <Image
          src={HOME_IMAGES.electricBg}
          alt=""
          fill
          className="hp-hero__bg-img"
          priority
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          style={{ pointerEvents: "none" }}
        />
        <div className="hp-hero__inner">
          <div>
            <nav className="breadcrumb" aria-label="بریڈ کرمب" style={{ marginBottom: "1.5rem" }}>
              <ol className="breadcrumb__list" style={{ color: "rgba(255,255,255,.65)" }}>
                <li>
                  <Link href="/ur" style={{ color: "rgba(255,255,255,.85)" }}>ہوم</Link>
                </li>
                <li aria-current="page" style={{ color: "#fff" }}>SNGPL گیس بل چیک</li>
              </ol>
            </nav>
            <p className="hp-hero__eyebrow" style={{ marginBottom: ".75rem" }}>سرکاری SNGPL بل پریزنٹیشن فلو</p>
            <h1 id="sngpl-hero-title-ur" className="hp-hero__h1">SNGPL گیس بل آن لائن چیک کریں</h1>
            <p className="hp-hero__lead" style={{ maxWidth: "640px" }}>
              SNGPL کے سرکاری کنزیومر-نمبر فلو سے اپنا ڈپلیکیٹ گیس بل دیکھیں۔ 11 ہندسوں کا کنزیومر نمبر درج کریں اور موجودہ بل، آخری تاریخ، چارجز اور ہسٹری چیک کریں۔
            </p>
            <ul className="hp-hero__badges" aria-label="اہم نکات">
              <li className="hp-hero__badge">✓ سرکاری SNGPL روٹ</li>
              <li className="hp-hero__badge">✓ موجودہ بل اور آخری تاریخ</li>
              <li className="hp-hero__badge">✓ ماہانہ بل ہسٹری</li>
              <li className="hp-hero__badge">✓ موبائل فرینڈلی</li>
            </ul>
          </div>

          <div className="hp-search-card" id="sngpl-bill-search-ur" dir="rtl">
            <h2 className="hp-search-card__title">SNGPL بل چیک کریں</h2>
            <form onSubmit={onSubmit}>
              <div className="hp-search-card__field">
                <label className="hp-search-card__label" htmlFor="sngpl-consumer-ur">کنزیومر نمبر</label>
                <ReferenceHistoryInput
                  id="sngpl-consumer-ur"
                  className="hp-search-card__input"
                  placeholder="11 ہندسوں والا SNGPL کنزیومر نمبر درج کریں"
                  value={value}
                  maxLength={SNGPL_PROVIDER.consumerDigits}
                  storageKey={SNGPL_PROVIDER.historyKey}
                  isValidHistoryValue={isValidSngplConsumer}
                  formatHistoryValue={formatSngplConsumer}
                  onValueChange={(nextValue) => {
                    setValue(nextValue);
                    setError("");
                  }}
                  recentLabel="حالیہ SNGPL کنزیومر نمبرز"
                  clearLabel="ہسٹری صاف کریں"
                  dir="rtl"
                  inputDir="ltr"
                />
                <p className="hp-search-card__hint">اپنے SNGPL بل پر درج 11 ہندسوں والا کنزیومر نمبر استعمال کریں۔</p>
              </div>
              {error ? <p className="hp-search-card__error">{error}</p> : null}
              <button type="submit" className="hp-search-card__submit">SNGPL بل چیک کریں</button>
            </form>
          </div>
        </div>
      </section>
    </article>
  );
}
