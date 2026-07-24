/** Canonical site origin for metadata and JSON-LD. Set `NEXT_PUBLIC_SITE_URL` in production. */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) return raw.replace(/\/$/, "");
  return "https://checkbills.net";
}

/** Absolute URL for the machine-readable sitemap (use in `<a href>` to avoid bad relative resolution). */
export function getSitemapXmlUrl(): string {
  return `${getSiteUrl()}/seo/sitemap.xml`;
}
