import { getSiteUrl } from "@/lib/seo/siteUrl";

/** Standalone WebPage node (use when page does not emit WebPage elsewhere, e.g. DiscoJsonLd). */
export function WebPageJsonLd({
  path,
  name,
  description,
  idSuffix = "webpage",
}: {
  path: string;
  name: string;
  description: string;
  /** e.g. `webpage` → `${url}#webpage` */
  idSuffix?: string;
}) {
  const base = getSiteUrl();
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#${idSuffix}`,
    name,
    description,
    url,
    inLanguage: "en-PK",
    isPartOf: { "@id": `${base}/#website` },
    publisher: { "@id": `${base}/#organization` },
    about: { "@id": `${base}/#organization` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
