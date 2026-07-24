import { getSiteUrl } from "@/lib/seo/siteUrl";

/** Calculator tool — SoftwareApplication + offers. */
export function WebApplicationJsonLd() {
  const base = getSiteUrl();
  const url = `${base}/tools/electricity-bill-calculator`;
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Electricity bill calculator (Pakistan domestic estimate)",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "PKR",
    },
    url,
    description:
      "Rough PKR estimate from monthly kWh units using illustrative domestic slab rates. Not an official DISCO bill.",
    provider: { "@id": `${base}/#organization` },
    isPartOf: { "@id": `${base}/#website` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
