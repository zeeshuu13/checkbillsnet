type Props = {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  regions: string[];
};

/** JSON-LD Service schema for ENC service pages. */
export function EncServiceJsonLd({ name, description, url, serviceType, regions }: Props) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    serviceType,
    provider: {
      "@type": "Organization",
      name: "CheckBills.net",
      url: "https://checkbills.net",
    },
    areaServed: regions.map((r) => ({
      "@type": "City",
      name: `${r}, Pakistan`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
