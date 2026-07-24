import { type Disco } from "@/lib/data/discos";
import { getDiscoBillCheckFaqs, type FaqItem } from "@/lib/content/discoPageFaq";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { getDiscoEntity, discoDefinitionSentence } from "@/lib/seo/topicalAuthority";
import { citationProps } from "@/lib/seo/citationMeta";

/**
 * Rich semantic graph for a DISCO landing page. Emits a single `@graph` so Google reads
 * the DISCO (Organization), the service it provides, the page itself, the breadcrumb,
 * the FAQ, and the HowTo as one connected entity network.
 *
 * Connects the DISCO to its parent WAPDA, regulator NEPRA, and biller PITC via `sameAs`
 * and `parentOrganization` to strengthen entity disambiguation.
 *
 * Pass `faqs` explicitly with the same FAQ items rendered visibly on the page (e.g. the
 * Urdu FAQ list on Urdu pages) — this component is the only FAQPage schema this page
 * should emit; do not also render a standalone `FaqJsonLd` alongside it, or the page
 * will carry two duplicate FAQPage blocks.
 */
export function DiscoJsonLd({
  disco,
  faqs,
  faqLang = "en-PK",
}: {
  disco: Disco;
  faqs?: FaqItem[];
  /** Language of the `faqs` text passed in (e.g. "ur-PK" for the Urdu page's FAQ copy). */
  faqLang?: string;
}) {
  const base = getSiteUrl();
  const url = `${base}${billCheckLandingPath(disco.id)}`;
  const entity = getDiscoEntity(disco.id);
  const definition = discoDefinitionSentence(disco.id) || `${disco.name} (${disco.acronym}) is the Pakistani DISCO responsible for electricity distribution and billing in its service area.`;

  const discoOrganizationId = `${url}#disco`;
  const publisherId = `${base}/#organization`;
  const webPageId = `${url}#webpage`;
  const serviceId = `${url}#service`;
  const breadcrumbId = `${url}#breadcrumb`;
  const faqId = `${url}#faq`;
  const howToId = `${url}#howto`;

  const discoOrganization = {
    "@type": "GovernmentOrganization",
    "@id": discoOrganizationId,
    name: disco.name,
    alternateName: disco.acronym,
    url,
    description: definition,
    areaServed: disco.regions.map((r) => ({ "@type": "City", name: r, addressCountry: "PK" })),
    parentOrganization: {
      "@type": "GovernmentOrganization",
      name: "Water and Power Development Authority",
      alternateName: "WAPDA",
      url: "https://www.wapda.gov.pk/",
      sameAs: ["https://en.wikipedia.org/wiki/Water_and_Power_Development_Authority"],
    },
    memberOf: {
      "@type": "GovernmentOrganization",
      name: "National Electric Power Regulatory Authority",
      alternateName: "NEPRA",
      url: "https://nepra.org.pk/",
    },
    ...(entity
      ? {
          address: { "@type": "PostalAddress", addressLocality: entity.headquarters, addressRegion: entity.province, addressCountry: "PK" },
          sameAs: entity.sameAs,
        }
      : {}),
  };

  const service = {
    "@type": "Service",
    "@id": serviceId,
    name: `${disco.acronym} Electricity Billing and Supply`,
    serviceType: "Electricity distribution and billing",
    provider: { "@id": discoOrganizationId },
    areaServed: disco.regions.map((r) => r),
    audience: { "@type": "Audience", audienceType: "Pakistani electricity consumers" },
    termsOfService: "https://nepra.org.pk/consumer.php",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "PKR",
      description: "Metered electricity supply with monthly bill generation via PITC.",
    },
  };

  const webPage = {
    "@type": "WebPage",
    "@id": webPageId,
    url,
    name: `${disco.acronym} Bill Check Online — Duplicate Electricity Bill Pakistan`,
    description: `Check and download duplicate electricity bills online for ${disco.name} (${disco.acronym}). Official PITC duplicate bill lookup.`,
    inLanguage: "en-PK",
    isPartOf: { "@id": `${base}/#website` },
    about: { "@id": discoOrganizationId },
    breadcrumb: { "@id": breadcrumbId },
    mainEntity: { "@id": serviceId },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#faq", "h1", ".disco-lede"],
    },
    primaryImageOfPage: { "@type": "ImageObject", url: `${base}/checkbills-net-logo.png` },
    ...citationProps("pitc"),
    sdPublisher: { "@type": "Organization", name: "CheckBills.net", url: `${base}/` },
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: "DISCOs", item: `${base}/#companies` },
      { "@type": "ListItem", position: 3, name: `${disco.acronym} Bill Check`, item: url },
    ],
  };

  const faqItems = faqs ?? getDiscoBillCheckFaqs(disco);
  const faq = {
    "@type": "FAQPage",
    "@id": faqId,
    inLanguage: faqLang,
    isPartOf: { "@id": webPageId },
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const howTo = {
    "@type": "HowTo",
    "@id": howToId,
    name: `How to check your ${disco.acronym} bill online`,
    description: `Look up and download your ${disco.acronym} electricity bill using your 14-digit reference number.`,
    inLanguage: "en-PK",
    totalTime: "PT1M",
    tool: [{ "@type": "HowToTool", name: `${disco.acronym} reference number from a previous bill` }],
    step: [
      { "@type": "HowToStep", position: 1, name: "Open the bill check page", text: `Open ${url} on any device.` },
      { "@type": "HowToStep", position: 2, name: "Enter your reference number", text: "Type the 14-digit reference number printed at the top of any previous bill." },
      { "@type": "HowToStep", position: 3, name: "Submit the form", text: `Tap Check Bill. We fetch the current bill from PITC (bill.pitc.com.pk/${disco.pitcBillPath}).` },
      { "@type": "HowToStep", position: 4, name: "View, download, or print", text: "Your duplicate bill loads with the amount, due date, and barcode. Download a PDF or print directly." },
    ],
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [discoOrganization, service, webPage, breadcrumb, faq, howTo],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}
