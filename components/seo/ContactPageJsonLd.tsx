import { getSiteUrl } from "@/lib/seo/siteUrl";

/**
 * ContactPage schema for /contact — enables AI systems to understand
 * the contact channel, scope, and email address for CheckBills.net.
 */
export function ContactPageJsonLd() {
  const base = getSiteUrl();
  const url = `${base}/contact`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#webpage`,
        url,
        name: "Contact CheckBills.net",
        description:
          "Contact CheckBills.net for website feedback, media, or general questions at info@checkbills.net. For outages, metering, and billing disputes, contact your DISCO using the helpline on your bill.",
        inLanguage: "en-PK",
        isPartOf: { "@id": `${base}/#website` },
        about: { "@id": `${base}/#organization` },
        publisher: { "@id": `${base}/#organization` },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: base },
            { "@type": "ListItem", position: 2, name: "Contact", item: url },
          ],
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#intro-heading", ".contact-page__lead"],
        },
      },
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: "CheckBills.net",
        url: base,
        email: "info@checkbills.net",
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: "info@checkbills.net",
            availableLanguage: ["English", "Urdu"],
            areaServed: "PK",
          },
          {
            "@type": "ContactPoint",
            contactType: "media enquiries",
            email: "info@checkbills.net",
            availableLanguage: ["English"],
            areaServed: "PK",
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
