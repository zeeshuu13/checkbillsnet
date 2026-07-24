import { getSiteUrl } from "@/lib/seo/siteUrl";

export type BreadcrumbItem = { name: string; path: string };

/** BreadcrumbList for AEO / rich results — paths must be pathname only (e.g. `/about`). */
export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const base = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${base}${it.path.startsWith("/") ? it.path : `/${it.path}`}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
