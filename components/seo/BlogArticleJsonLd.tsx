import { getSiteUrl } from "@/lib/seo/siteUrl";
import { type EntityId, buildMentions } from "@/lib/seo/entityGraph";

/** BlogPosting + WebPage @graph for blog posts (AEO / rich results). */
export function BlogArticleJsonLd({
  path,
  headline,
  description,
  datePublished,
  dateModified,
  keywords,
  articleSection = "Electricity bills Pakistan",
  image,
  wordCount,
  mentionEntityIds,
}: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  /** Falls back to datePublished when omitted. */
  dateModified?: string;
  keywords: string[];
  /** schema.org Article articleSection (e.g. solar guides). */
  articleSection?: string;
  /** Absolute or root-relative path to a per-article image; falls back to the site logo. */
  image?: string;
  /** Approximate word count for wordCount property. */
  wordCount?: number;
  /** Entity ids from entityGraph.ts that this article mentions. */
  mentionEntityIds?: EntityId[];
}) {
  const base = getSiteUrl();
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;
  const imageUrl = image ? (image.startsWith("http") ? image : `${base}${image}`) : `${base}/checkbills-net-logo.png`;
  const mentions = mentionEntityIds && mentionEntityIds.length > 0 ? buildMentions(mentionEntityIds) : undefined;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: headline,
        description,
        inLanguage: "en-PK",
        isPartOf: { "@id": `${base}/#website` },
        publisher: { "@id": `${base}/#organization` },
        primaryImageOfPage: { "@type": "ImageObject", url: imageUrl },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: base },
            { "@type": "ListItem", position: 2, name: "Guides", item: `${base}/blog` },
            { "@type": "ListItem", position: 3, name: headline, item: url },
          ],
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".blog-post__desc", "#quick-answer", ".blog-post__body h2:first-of-type"],
        },
      },
      {
        "@type": ["BlogPosting", "Article"],
        "@id": `${url}#article`,
        headline,
        description,
        datePublished,
        dateModified: dateModified ?? datePublished,
        image: { "@type": "ImageObject", url: imageUrl, width: 1200, height: 630 },
        author: {
          "@type": "Organization",
          "@id": `${base}/#organization`,
          name: "CheckBills.net Editorial Team",
          url: `${base}/about/editorial-team`,
        },
        publisher: { "@id": `${base}/#organization` },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        isPartOf: { "@id": `${base}/#website` },
        keywords: keywords.join(", "),
        inLanguage: "en-PK",
        articleSection,
        about: {
          "@type": "Thing",
          name: "Electricity bills in Pakistan",
          sameAs: "https://en.wikipedia.org/wiki/Power_Information_Technology_Company",
        },
        ...(wordCount ? { wordCount } : {}),
        ...(mentions ? { mentions } : {}),
        copyrightHolder: { "@id": `${base}/#organization` },
        copyrightYear: new Date(datePublished).getFullYear(),
        countryOfOrigin: { "@type": "Country", name: "Pakistan" },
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
