import { getSiteUrl } from "@/lib/seo/siteUrl";

/**
 * AboutPage schema for /about — signals EEAT, editorial independence, and
 * connects the page to the Organization entity via @id references.
 *
 * Includes:
 * - AboutPage WebPage node
 * - Editorial team Person references (for E-EAT author signals)
 * - Explicit independence/ethics declarations
 */
export function AboutPageJsonLd() {
  const base = getSiteUrl();
  const url = `${base}/about`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        url,
        name: "About CheckBills.net — Pakistan Electricity Bill Checker",
        description:
          "Learn how CheckBills.net helps Pakistanis view official duplicate electricity bills via PITC, which DISCOs we cover, and how we combine free tools with independent consumer education.",
        inLanguage: "en-PK",
        isPartOf: { "@id": `${base}/#website` },
        about: { "@id": `${base}/#organization` },
        publisher: { "@id": `${base}/#organization` },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: base },
            { "@type": "ListItem", position: 2, name: "About", item: url },
          ],
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".about-page__lead", "#mission-heading", "#coverage-heading"],
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${base}/checkbills-net-logo.png`,
          width: 512,
          height: 512,
        },
      },
      /* Organisation node (referenced here to pull it into the about-page @graph) */
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: "CheckBills.net",
        url: base,
        /* No foundingDate — not substantiated anywhere else in the codebase (see OrganizationJsonLd.tsx). */
        foundingLocation: { "@type": "Country", name: "Pakistan" },
        publishingPrinciples: `${base}/about/editorial-standards`,
        correctionsPolicy: `${base}/about/editorial-standards#corrections`,
        ethicsPolicy: `${base}/about/editorial-standards`,
        ownershipFundingInfo: `${base}/about`,
        noBylinesPolicy: `${base}/about/editorial-standards`,
        actionableFeedbackPolicy: `${base}/contact`,
        diversityPolicy: `${base}/about`,
        verificationFactCheckingPolicy: `${base}/about/editorial-standards`,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "editorial",
          email: "info@checkbills.net",
          availableLanguage: ["English", "Urdu"],
          areaServed: "PK",
        },
      },
      /* Editorial Team — generic team entity for E-EAT without exposing personal names */
      {
        "@type": "Organization",
        "@id": `${base}/about/editorial-team#team`,
        name: "CheckBills.net Editorial Team",
        url: `${base}/about/editorial-team`,
        description:
          "The CheckBills.net editorial team researches and writes consumer guides on Pakistan electricity billing, tariff structures, payment methods, DISCO services, and solar energy.",
        parentOrganization: { "@id": `${base}/#organization` },
        knowsAbout: [
          "Pakistan electricity billing and PITC portal",
          "NEPRA tariff regulation and FPA",
          "DISCO billing across all 11 companies",
          "Consumer rights in the Pakistan power sector",
          "Mobile payment methods for utility bills in Pakistan",
          "Residential solar and NEPRA net metering",
          "Gas billing (SNGPL and SSGC)",
        ],
        areaServed: { "@type": "Country", name: "Pakistan" },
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
