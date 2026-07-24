import Link from "next/link";
import { billCheckLandingPath } from "@/lib/seo/billCheck";

/**
 * Catches `notFound()` calls from any page inside the `(public)` route group.
 * The parent `(public)/layout.tsx` already wraps this in `<SiteShell>` (header +
 * footer), so this component must NOT render `<SiteShell>` itself — doing so
 * would produce a double header.
 *
 * The root `app/not-found.tsx` (wrapped only by the root layout) still handles
 * truly unmatched URLs that never enter the `(public)` layout tree.
 */

const QUICK = ["mepco", "lesco", "fesco", "iesco"] as const;

export default function PublicNotFound() {
  return (
    <div className="not-found-page">
      <p className="not-found-page__code" aria-hidden>
        404
      </p>
      <h1 className="not-found-page__title">Page not found</h1>
      <p className="not-found-page__text">
        That address is not on CheckBills.net. Use the bill checker, open a DISCO page, or read our
        guides.
      </p>
      <div className="not-found-page__actions">
        <Link href="/" className="not-found-page__btn">
          Back to home
        </Link>
        <Link href="/#bill-search" className="not-found-page__btn not-found-page__btn--ghost">
          Check bill
        </Link>
      </div>
      <nav className="not-found-page__nav" aria-label="Popular pages">
        <span className="not-found-page__nav-label">Quick links</span>
        <ul className="not-found-page__links">
          <li>
            <Link href="/blog">Bill guides</Link>
          </li>
          <li>
            <Link href="/help/electricity-problems-solutions">Problems &amp; solutions</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
          {QUICK.map((id) => (
            <li key={id}>
              <Link href={billCheckLandingPath(id)}>{id.toUpperCase()} bill check</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
