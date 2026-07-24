import { getSiteUrl } from "@/lib/seo/siteUrl";

export function WebSiteJsonLd() {
  const base = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: "CheckBills.net",
    alternateName: "Check Bills Pakistan",
    url: base,
    inLanguage: ["en-PK", "ur-PK"],
    description:
      "Free electricity and gas bill checker for all Pakistani distribution companies. View, download and print duplicate bills for MEPCO, LESCO, FESCO, IESCO, PESCO, GEPCO, HESCO, SEPCO, QESCO, TESCO, HAZECO and SNGPL by reference number. No login required.",
    publisher: { "@id": `${base}/#organization` },
    about: {
      "@type": "Thing",
      name: "Electricity bill check in Pakistan",
      description: "Online lookup of duplicate electricity bills issued by Pakistan's 11 distribution companies through the official PITC portal.",
      sameAs: "https://en.wikipedia.org/wiki/Power_Information_Technology_Company",
    },
    potentialAction: [
      {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${base}/billcheck/{disco}-bill-check?refno={reference_number}`,
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
        "query-input": [
          "required name=disco",
          "required name=reference_number",
        ],
      },
      {
        "@type": "ViewAction",
        name: "Check electricity bill online Pakistan",
        target: `${base}/`,
      },
      {
        "@type": "ViewAction",
        name: "MEPCO bill check",
        target: `${base}/mepco-bill-check`,
      },
      {
        "@type": "ViewAction",
        name: "LESCO bill check",
        target: `${base}/lesco-bill-check`,
      },
    ],
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#hero-h1", ".hp-hero__lead", "#faq"],
    },
    hasPart: [
      { "@type": "WebPage", name: "MEPCO Bill Check",  url: `${base}/mepco-bill-check` },
      { "@type": "WebPage", name: "LESCO Bill Check",  url: `${base}/lesco-bill-check` },
      { "@type": "WebPage", name: "FESCO Bill Check",  url: `${base}/fesco-bill-check` },
      { "@type": "WebPage", name: "GEPCO Bill Check",  url: `${base}/gepco-bill-check` },
      { "@type": "WebPage", name: "IESCO Bill Check",  url: `${base}/iesco-bill-check` },
      { "@type": "WebPage", name: "PESCO Bill Check",  url: `${base}/pesco-bill-check` },
      { "@type": "WebPage", name: "HESCO Bill Check",  url: `${base}/hesco-bill-check` },
      { "@type": "WebPage", name: "SEPCO Bill Check",  url: `${base}/sepco-bill-check` },
      { "@type": "WebPage", name: "QESCO Bill Check",  url: `${base}/qesco-bill-check` },
      { "@type": "WebPage", name: "TESCO Bill Check",  url: `${base}/tesco-bill-check` },
      { "@type": "WebPage", name: "HAZECO Bill Check", url: `${base}/hazeco-bill-check` },
      { "@type": "WebPage", name: "SNGPL Gas Bill Check", url: `${base}/sngpl-bill-check` },
      { "@type": "WebPage", name: "Electricity Bill Calculator", url: `${base}/tools/electricity-bill-calculator` },
      { "@type": "WebPage", name: "Gas Bill Calculator", url: `${base}/tools/gas-bill-calculator` },
      { "@type": "WebPage", name: "K-Electric Subsidy & Lifeline Tariff", url: `${base}/k-electric-subsidy` },
      { "@type": "WebPage", name: "Cross Subsidy Program (CSS)", url: `${base}/cross-subsidy-program` },
      { "@type": "WebPage", name: "Electricity Complaints & Helplines", url: `${base}/complaints` },
      { "@type": "WebPage", name: "Pakistan Electricity Tariff & Bill Components", url: `${base}/tariff` },
      { "@type": "WebPage", name: "How to Pay Electricity Bill Pakistan", url: `${base}/pay` },
      { "@type": "WebPage", name: "SNGPL Gas Bill Check Online", url: `${base}/sngpl-bill-check` },
      { "@type": "WebPage", name: "Water Bill Check Online Pakistan", url: `${base}/water-bill-check` },
      { "@type": "WebPage", name: "Internet Bill Check Online Pakistan", url: `${base}/internet-bill-check` },
      { "@type": "WebPage", name: "Pakistan Electricity Bill Guides & Blog", url: `${base}/blog` },
      { "@type": "WebPage", name: "Solar Energy & Net Metering Pakistan", url: `${base}/guides/solar` },
      { "@type": "WebPage", name: "New Electricity Connection (ENC)", url: `${base}/enc-services` },
      { "@type": "WebPage", name: "DISCO Offices Directory", url: `${base}/offices` },
      { "@type": "WebPage", name: "Help — Electricity Problems & Solutions", url: `${base}/help/electricity-problems-solutions` },
      { "@type": "WebPage", name: "Pakistan Power Sector Resources", url: `${base}/resources` },
      { "@type": "WebPage", name: "About CheckBills.net", url: `${base}/about` },
    ],
    mainEntity: {
      "@type": "Service",
      name: "Pakistan Electricity Bill Check Online",
      description: "Free, instant duplicate electricity bill lookup for all 11 Pakistani DISCOs via the official PITC portal. Enter reference number, view bill, download PDF.",
      provider: { "@id": `${base}/#organization` },
      serviceType: "Utility Bill Lookup",
      areaServed: { "@type": "Country", name: "Pakistan" },
      isAccessibleForFree: true,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
