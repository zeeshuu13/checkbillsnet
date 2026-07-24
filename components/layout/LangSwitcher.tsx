"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Language switcher shown in SiteHeader.
 * On English pages → links to /ur (or /ur/[billCheck] if on a disco page)
 * On /ur pages    → links back to English equivalent
 */
export function LangSwitcher() {
  const pathname = usePathname();

  // If already on /ur, show English toggle
  if (pathname.startsWith("/ur")) {
    const enPath = pathname.slice(3) || "/"; // strip /ur prefix
    return (
      <Link href={enPath} className="site-header__lang-btn" title="Switch to English">
        🌐 English
      </Link>
    );
  }

  // Map English disco path → Urdu equivalent
  let urPath = "/ur";
  const discoMatch = pathname.match(/^\/([a-z]+-bill-check)(\/bill)?$/);
  if (discoMatch) {
    urPath = `/ur/${discoMatch[1]}${discoMatch[2] ?? ""}`;
  }

  return (
    <Link href={urPath} className="site-header__lang-btn" title="اردو ورژن">
      اردو
    </Link>
  );
}
