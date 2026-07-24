import Link from "next/link";
import Image from "next/image";
import type { Disco } from "@/lib/data/discos";
import { discoLogoUrl } from "@/lib/data/discos";

export type BillReadyLabels = {
  /** Small kicker above the heading, e.g. "Bill ready" */
  eyebrow: string;
  /**
   * Main heading template. Use `{acronym}` as a placeholder for the DISCO acronym, e.g.
   * `"Your {acronym} bill is ready"`.
   */
  heading: string;
  /** Tagline under heading */
  subheading: string;
  /** Label above the reference value chip */
  refLabel: string;
  /** CTA text on the primary submit button */
  openBill: string;
  /** Small note shown under the CTA (privacy / session reassurance). */
  sessionNote: string;
  /** Link text to the official PITC portal */
  officialFallback: string;
  /** Link text back to the landing search form */
  changeRef: string;
  /** A11y / fallback label for the "opens in a new tab" indicator next to the CTA. */
  newTabLabel: string;
};

type Props = {
  disco: Disco;
  refno: string;
  /**
   * Final PITC gbill URL — the CTA form POSTs here with `target="_blank"`. Typically
   * `https://bill.pitc.com.pk/gbill.aspx?refno=<refno>&type=U`.
   */
  openHref: string;
  /** URL back to the landing page so the user can enter a different reference. */
  changeHref: string;
  /** PITC landing URL used by the fallback link, e.g. `https://bill.pitc.com.pk/mepcobill`. */
  pitcPortalUrl: string;
  labels: BillReadyLabels;
  dir?: "ltr" | "rtl";
};

/**
 * Intermediate confirmation shown in the new tab after the visitor clicks "Check Bill".
 *
 * The CTA is a plain **POST form** with `target="_blank"` whose action is the PITC
 * `gbill.aspx?refno=…&type=U` URL. PITC bounces cold GETs to a blank page, but accepts a POST
 * with the params in the querystring and renders the duplicate bill directly — so the visitor's
 * browser handles the PITC session end-to-end and we never have to proxy anything.
 *
 * This component is server-rendered (no `"use client"`); the flow needs zero JavaScript.
 */
export function BillReadyPanel({
  disco,
  refno,
  openHref,
  changeHref,
  pitcPortalUrl,
  labels,
  dir = "ltr",
}: Props) {
  return (
    <article className="bill-ready" dir={dir}>
      {/* Highest-viewability slot — rendered ABOVE the card so users see (and
          register an impression on) the ad before the CTA tab-out. */}

      <div className="bill-ready__card">
        <div className="bill-ready__head">
          <span className="bill-ready__logo" aria-hidden>
            <Image
              src={discoLogoUrl(disco.id)}
              alt=""
              width={56}
              height={56}
              unoptimized
              style={{ objectFit: "contain" }}
            />
          </span>
          <div className="bill-ready__head-text">
            <p className="bill-ready__eyebrow">
              <span className="bill-ready__dot" aria-hidden />
              {labels.eyebrow}
            </p>
            <h1 className="bill-ready__title">
              {labels.heading.replaceAll("{acronym}", disco.acronym)}
            </h1>
            <p className="bill-ready__subtitle">{labels.subheading}</p>
          </div>
        </div>

        {/* In-card ad — kept inside the card so it remains glance-visible
            while the user reads the reference number row. */}
        <div className="bill-ready__inline-ads no-print">
        </div>

        <dl className="bill-ready__ref">
          <dt className="bill-ready__ref-label">{labels.refLabel}</dt>
          <dd className="bill-ready__ref-value" dir="ltr">{refno}</dd>
        </dl>

        {/*
         * POST form with the PITC URL in `action`. The body is intentionally empty
         * (`encType="text/plain"` + no named inputs) — PITC reads `refno` and `type` from the
         * querystring, and the POST method is what convinces it to serve the bill instead of
         * redirecting to a blank page.
         */}
        <form
          action={openHref}
          method="POST"
          target="_blank"
          rel="noopener noreferrer"
          encType="text/plain"
          className="bill-ready__cta-form"
        >
          <button type="submit" className="bill-ready__cta">
            <span className="bill-ready__cta-text">{labels.openBill}</span>
            <span className="bill-ready__cta-arrow" aria-hidden>
              {dir === "rtl" ? "←" : "→"}
            </span>
            <span className="visually-hidden">({labels.newTabLabel})</span>
          </button>
        </form>

        <p className="bill-ready__note">{labels.sessionNote}</p>
      </div>

      <div className="bill-ready__links">
        <a
          href={pitcPortalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bill-ready__link"
        >
          {labels.officialFallback}
        </a>
        <span aria-hidden className="bill-ready__sep">·</span>
        <Link href={changeHref} className="bill-ready__link">
          {labels.changeRef}
        </Link>
      </div>
    </article>
  );
}
