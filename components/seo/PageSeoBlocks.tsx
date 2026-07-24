import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { BreadcrumbJsonLd, type BreadcrumbItem } from "@/components/seo/BreadcrumbJsonLd";
import { WebPageJsonLd } from "@/components/seo/WebPageJsonLd";

type Faq = { question: string; answer: string };

/**
 * Standard AEO bundle: BreadcrumbList + WebPage + optional FAQPage (must match visible FAQ copy).
 */
export function PageSeoBlocks({
  path,
  name,
  description,
  breadcrumb,
  faq,
}: {
  path: string;
  name: string;
  description: string;
  breadcrumb: BreadcrumbItem[];
  faq?: Faq[];
}) {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumb} />
      <WebPageJsonLd path={path} name={name} description={description} />
      {faq && faq.length > 0 ? <FaqJsonLd faqs={faq} /> : null}
    </>
  );
}
