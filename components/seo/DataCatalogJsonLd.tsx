import { getSiteUrl } from "@/lib/seo/siteUrl";

export function DataCatalogJsonLd() {
  const base = getSiteUrl();
  const today = new Date().toISOString().slice(0, 10);

  // Inline Organization without @id — avoids repeating the /#organization
  // named node definition multiple times in one JSON-LD block, which
  // causes Google's validator to fail merging on conflicting @id nodes.
  const creator = {
    "@type": "Organization",
    name: "CheckBills.net",
    url: base,
  };

  const pakistan = {
    "@type": "Place",
    name: "Pakistan",
    sameAs: "https://www.wikidata.org/wiki/Q843",
  };

  const sharedDatasetProps = {
    creator,
    temporalCoverage: "2024/2025",
    spatialCoverage: pakistan,
    dateModified: today,
    license: "https://creativecommons.org/licenses/by/4.0/",
    isAccessibleForFree: true,
    inLanguage: "en",
  };

  const data = {
    "@context": "https://schema.org",
    "@type": "DataCatalog",
    "@id": `${base}/#data-catalog`,
    name: "CheckBills.net Utility Data Catalog",
    description: "Open machine-readable datasets covering Pakistan's electricity DISCOs, tariff structures, utility providers, bill terminology, and consumer FAQs. Updated regularly from official government sources.",
    url: base,
    inLanguage: "en-PK",
    license: "https://creativecommons.org/licenses/by/4.0/",
    isAccessibleForFree: true,
    creator,
    publisher: {
      "@type": "Organization",
      "@id": `${base}/#organization`,
    },
    dateModified: today,
    spatialCoverage: pakistan,
    keywords: [
      "Pakistan electricity bill",
      "DISCO",
      "NEPRA",
      "PITC",
      "utility bills Pakistan",
      "electricity tariff Pakistan",
    ],
    dataset: [
      {
        "@type": "Dataset",
        "@id": `${base}/api/discos.json#dataset`,
        name: "Pakistan DISCO Registry",
        description: "All 11 electricity distribution companies (DISCOs) in Pakistan: names, regions, helplines, PITC bill paths, and Wikipedia links.",
        url: `${base}/api/discos.json`,
        keywords: ["DISCO", "MEPCO", "LESCO", "FESCO", "IESCO", "GEPCO", "electricity distribution Pakistan"],
        variableMeasured: ["DISCO name", "Service regions", "Helpline", "PITC billing path"],
        citation: {
          "@type": "CreativeWork",
          name: "NEPRA Annual Report",
          url: "https://nepra.org.pk/",
        },
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: `${base}/api/discos.json`,
          },
        ],
        ...sharedDatasetProps,
      },
      {
        "@type": "Dataset",
        "@id": `${base}/api/tariffs.json#dataset`,
        name: "Pakistan Residential Electricity Tariff Structure",
        description: "NEPRA residential slab tiers, protected/unprotected consumer classification, TOU peak hours, net metering rules, and all surcharge types including FPA, TRS, GST, and LPS.",
        url: `${base}/api/tariffs.json`,
        keywords: ["electricity tariff Pakistan", "FPA", "slab rate", "protected consumer", "NEPRA tariff"],
        variableMeasured: ["Slab rate tiers", "Surcharge types", "Protected consumer threshold", "TOU peak hours"],
        citation: {
          "@type": "CreativeWork",
          name: "NEPRA Tariff Determination",
          url: "https://nepra.org.pk/",
        },
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: `${base}/api/tariffs.json`,
          },
        ],
        ...sharedDatasetProps,
      },
      {
        "@type": "Dataset",
        "@id": `${base}/api/providers.json#dataset`,
        name: "Pakistan Utility Provider Registry",
        description: "Water providers (WASA Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala, KWSB Karachi) and internet service providers (PTCL, Nayatel, StormFiber, Jazz) supported by CheckBills.net.",
        url: `${base}/api/providers.json`,
        keywords: ["WASA Pakistan", "KWSB Karachi", "PTCL bill", "internet bill Pakistan", "water bill Pakistan"],
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: `${base}/api/providers.json`,
          },
        ],
        ...sharedDatasetProps,
      },
      {
        "@type": "Dataset",
        "@id": `${base}/api/entities.json#dataset`,
        name: "CheckBills.net Entity Registry",
        description: "50+ named entities covering Pakistan power sector infrastructure, DISCOs, payment providers, tariff concepts, and government programs with sameAs Wikipedia and Wikidata links.",
        url: `${base}/api/entities.json`,
        keywords: ["Pakistan utility entities", "PITC", "NEPRA", "electricity entities Pakistan"],
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: `${base}/api/entities.json`,
          },
        ],
        ...sharedDatasetProps,
      },
      {
        "@type": "Dataset",
        "@id": `${base}/api/faq.json#dataset`,
        name: "Pakistan Electricity Bill FAQ Bank",
        description: "53+ structured Q&A pairs covering electricity bill lookup, K-Electric disambiguation, gas, water, tariffs, payments, government programs, and complaint processes in Pakistan.",
        url: `${base}/api/faq.json`,
        keywords: ["electricity bill FAQ Pakistan", "K-Electric", "MEPCO bill FAQ", "bill check Pakistan"],
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: `${base}/api/faq.json`,
          },
        ],
        ...sharedDatasetProps,
      },
      {
        "@type": "Dataset",
        "@id": `${base}/api/glossary.json#dataset`,
        name: "Pakistan Electricity Bill Glossary",
        description: "25+ defined terms covering electricity billing terminology, tariff components, infrastructure entities, government programs, and payment methods in Pakistan.",
        url: `${base}/api/glossary.json`,
        keywords: ["FPA meaning", "LPS electricity", "slab rate definition", "electricity bill terms Pakistan"],
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: `${base}/api/glossary.json`,
          },
        ],
        ...sharedDatasetProps,
      },
      {
        "@type": "Dataset",
        "@id": `${base}/api/knowledge-graph.json#dataset`,
        name: "CheckBills.net Knowledge Graph",
        description: "Entity nodes and typed relationships for the Pakistan electricity and utility knowledge graph. Covers 50+ entities across DISCOs, regulators, payment providers, and tariff concepts.",
        url: `${base}/api/knowledge-graph.json`,
        keywords: ["Pakistan electricity knowledge graph", "DISCO entities", "utility knowledge base Pakistan"],
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: `${base}/api/knowledge-graph.json`,
          },
        ],
        ...sharedDatasetProps,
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
