import { DISCOS } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { knowsAboutList } from "@/lib/seo/topicalAuthority";
import { extendedKnowsAboutList } from "@/lib/seo/entityGraph";

/**
 * Publisher Organization for the whole site (referenced by `#organization`).
 * WebSite is emitted by `WebSiteJsonLd` — we keep them as separate nodes sharing the same `@id` target.
 *
 * `sameAs`, `knowsAbout`, `publishingPrinciples`, and `correctionsPolicy` reinforce brand
 * reputation and topical authority signals Google uses for entity ranking.
 *
 * `hasOfferCatalog` lists every DISCO bill-check service so AI answer engines can enumerate
 * what the site covers when answering "which electricity companies does CheckBills.net support?".
 */
export function OrganizationJsonLd() {
  const url = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${url}/#organization`,
    name: "CheckBills.net",
    alternateName: ["Check Bills Pakistan", "CheckBills", "Pakistan Bill Checker"],
    url,
    logo: {
      "@type": "ImageObject",
      url: `${url}/checkbills-net-logo.png`,
      width: 512,
      height: 512,
    },
    legalName: "CheckBills.net",
    description:
      "Free, independent utility bill lookup tool for Pakistan electricity and gas consumers. Check, download and print duplicate electricity bills for all 11 DISCOs (MEPCO, LESCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO) and SNGPL gas bills. Data sourced live from the official PITC portal at bill.pitc.com.pk. No login or registration required.",
    email: "info@checkbills.net",
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
      sameAs: "https://www.wikidata.org/wiki/Q843",
    },
    serviceArea: [
      { "@type": "State", name: "Punjab", containedInPlace: { "@type": "Country", name: "Pakistan" } },
      { "@type": "State", name: "Sindh", containedInPlace: { "@type": "Country", name: "Pakistan" } },
      { "@type": "State", name: "Khyber Pakhtunkhwa", containedInPlace: { "@type": "Country", name: "Pakistan" } },
      { "@type": "State", name: "Balochistan", containedInPlace: { "@type": "Country", name: "Pakistan" } },
      { "@type": "City", name: "Islamabad", containedInPlace: { "@type": "Country", name: "Pakistan" } },
    ],
    knowsAbout: [...knowsAboutList(), ...extendedKnowsAboutList()],
    knowsLanguage: ["en-PK", "ur-PK"],
    publishingPrinciples: `${url}/about/editorial-standards`,
    correctionsPolicy: `${url}/about/editorial-standards#corrections`,
    ownershipFundingInfo: `${url}/about`,
    actionableFeedbackPolicy: `${url}/contact`,
    /**
     * No `foundingDate` — a specific year isn't substantiated anywhere else in this
     * codebase (footer copyright uses the current year dynamically, not a founding
     * year), so asserting one in structured data would be an unverifiable claim.
     */
    foundingLocation: { "@type": "Country", name: "Pakistan" },
    /**
     * Only list profiles that actually exist. No social or store profile for this site has been
     * created and verified live, so `sameAs` is omitted entirely rather than asserting an
     * unverifiable trust signal. Re-add once a real profile exists and is confirmed reachable.
     */
    subjectOf: {
      "@type": "Thing",
      name: "Pakistan electricity billing",
      description: "Monthly electricity bills issued by Pakistan's 11 DISCOs through the PITC billing platform.",
      sameAs: "https://en.wikipedia.org/wiki/Power_Information_Technology_Company",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        areaServed: "PK",
        availableLanguage: ["English", "Urdu"],
        url: `${url}/contact`,
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Pakistan Electricity & Gas Bill Check Services",
      description: "Free online bill checking for all 11 Pakistani electricity distribution companies (DISCOs) and SNGPL gas bills.",
      itemListElement: [
        ...DISCOS.map((d, i) => ({
          "@type": "Offer",
          position: i + 1,
          itemOffered: {
            "@type": "Service",
            name: `${d.acronym} Bill Check`,
            description: `View, download and print a duplicate ${d.name} (${d.acronym}) electricity bill by reference number. Free, no login required.`,
            url: `${url}${billCheckLandingPath(d.id)}`,
            provider: { "@id": `${url}/#organization` },
            areaServed: { "@type": "Country", name: "Pakistan" },
            serviceType: "Utility Bill Lookup",
          },
          price: "0",
          priceCurrency: "PKR",
          availability: "https://schema.org/InStock",
        })),
        {
          "@type": "Offer",
          position: DISCOS.length + 1,
          itemOffered: {
            "@type": "Service",
            name: "SNGPL Gas Bill Check",
            description: "View and download a duplicate Sui Northern Gas Pipelines (SNGPL) gas bill by 11-digit consumer number. Free, no login required.",
            url: `${url}/sngpl-bill-check`,
            provider: { "@id": `${url}/#organization` },
            areaServed: [
              { "@type": "State", name: "Punjab" },
              { "@type": "State", name: "Khyber Pakhtunkhwa" },
            ],
            serviceType: "Utility Bill Lookup",
          },
          price: "0",
          priceCurrency: "PKR",
          availability: "https://schema.org/InStock",
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
