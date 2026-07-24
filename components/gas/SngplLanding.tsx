"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ReferenceHistoryInput } from "@/components/forms/ReferenceHistoryInput";
import { HOME_IMAGES } from "@/lib/content/homeImages";
import { digitsOnly, formatSngplConsumer, isValidSngplConsumer, SNGPL_PROVIDER } from "@/lib/sngpl";

export function SngplLanding({ defaultConsumer = "" }: { defaultConsumer?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(defaultConsumer);
  const [error, setError] = useState("");

  const consumer = digitsOnly(value);

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (!isValidSngplConsumer(consumer)) {
      setError("Enter a valid 11-digit SNGPL consumer number.");
      return;
    }

    router.push(`/sngpl-bill-check/bill?consumer=${encodeURIComponent(consumer)}`);
  };

  return (
    <article className="company-page-header">
      <section className="hp-hero" aria-labelledby="sngpl-hero-title">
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
            <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: "1.5rem" }}>
              <ol className="breadcrumb__list" style={{ color: "rgba(255,255,255,.65)" }}>
                <li>
                  <Link href="/" style={{ color: "rgba(255,255,255,.85)" }}>Home</Link>
                </li>
                <li aria-current="page" style={{ color: "#fff" }}>SNGPL Gas Bill Check</li>
              </ol>
            </nav>
            <p className="hp-hero__eyebrow" style={{ marginBottom: ".75rem" }}>Official gas bill presentation flow</p>
            <h1 id="sngpl-hero-title" className="hp-hero__h1">
              Check SNGPL Gas Bill Online
            </h1>
            <p className="hp-hero__lead" style={{ maxWidth: "640px" }}>
              View your SNGPL duplicate gas bill using the official SNGPL consumer-number flow. Enter your 11-digit
              consumer number to open the current bill, due date, charges, and monthly history.
            </p>
            <ul className="hp-hero__badges" aria-label="Key benefits">
              <li className="hp-hero__badge">✓ Official SNGPL route</li>
              <li className="hp-hero__badge">✓ Current bill + due date</li>
              <li className="hp-hero__badge">✓ Monthly bill history</li>
              <li className="hp-hero__badge">✓ Mobile friendly</li>
            </ul>
          </div>

          <div className="hp-search-card" id="sngpl-bill-search">
            <h2 className="hp-search-card__title">Check SNGPL Bill</h2>
            <form onSubmit={onSubmit}>
              <div className="hp-search-card__field">
                <label className="hp-search-card__label" htmlFor="sngpl-consumer">Consumer Number</label>
                <ReferenceHistoryInput
                  id="sngpl-consumer"
                  className="hp-search-card__input"
                  placeholder="Enter 11-digit SNGPL consumer number"
                  value={value}
                  maxLength={SNGPL_PROVIDER.consumerDigits}
                  storageKey={SNGPL_PROVIDER.historyKey}
                  isValidHistoryValue={isValidSngplConsumer}
                  formatHistoryValue={formatSngplConsumer}
                  onValueChange={(nextValue) => {
                    setValue(nextValue);
                    setError("");
                  }}
                  recentLabel="Recent SNGPL consumer numbers"
                  clearLabel="Clear history"
                />
                <p className="hp-search-card__hint">Use the 11-digit consumer number printed on your SNGPL bill.</p>
              </div>
              {error ? <p className="hp-search-card__error">{error}</p> : null}
              <button type="submit" className="hp-search-card__submit">Check SNGPL Bill →</button>
            </form>
            <p className="company-landing__aside-note" style={{ color: "var(--text-3)", fontSize: ".82rem", marginTop: "1.5rem", lineHeight: "1.5" }}>
              This opens the official SNGPL bill viewer. Always verify charges and due dates on the official bill.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
