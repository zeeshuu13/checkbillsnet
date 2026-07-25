import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InternetProviderPage, buildInternetProviderFaqs } from "@/components/internet/InternetProviderPage";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { INTERNET_PROVIDERS, getInternetProvider, internetProviderPath } from "@/lib/data/internetProviders";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ogImages, twitterImages } from "@/lib/seo/ogTwitter";

const base = getSiteUrl();
const YEAR = new Date().getFullYear();

export function generateStaticParams() {
  return INTERNET_PROVIDERS.map((p) => ({ provider: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ provider: string }>;
}): Promise<Metadata> {
  const { provider: id } = await params;
  const p = getInternetProvider(id);
  if (!p) return {};

  const title = `${p.name} Internet Bill Check ${YEAR}`;
  const description = `Check a ${p.name} broadband bill: subscription charges, FED, withholding tax, arrears and due date. ${p.coverage} coverage, up to ${p.maxSpeed}.`;
  const path = internetProviderPath(id);

  return {
    title,
    description,
    alternates: { canonical: `${base}${path}` },
    openGraph: {
      images: ogImages(),
      title,
      description,
      url: `${base}${path}`,
      siteName: "CheckBills.net",
      type: "website",
      locale: "en_PK",
    },
    twitter: {
      images: twitterImages(),
      card: "summary_large_image",
      title,
      description,
    },
    other: {
      "article:section": "Internet Bill",
      publisher: "CheckBills.net",
    },
  };
}

function InternetProviderHowToJsonLd({ provider }: { provider: ReturnType<typeof getInternetProvider> }) {
  if (!provider) return null;
  const path = internetProviderPath(provider.id);
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to check ${provider.name} internet bill online`,
    description: `Use your ${provider.accountIdFormat} to view the official ${provider.name} broadband bill over its ${provider.technology} network, including charges, FED, and due date. ${provider.distinguishingFact}`,
    totalTime: "PT2M",
    tool: [{ "@type": "HowToTool", name: `${provider.accountIdFormat}` }],
    step: [
      { "@type": "HowToStep", position: 1, name: "Find your account ID", text: `Locate your ${provider.accountIdFormat} from your ${provider.name} contract, welcome email, or previous bill.` },
      { "@type": "HowToStep", position: 2, name: "Open the bill checker page", text: `Visit the ${provider.name} internet bill check page on CheckBills.net, covering ${provider.coverage.toLowerCase()} service across ${provider.cities}.`, url: `${base}${path}` },
      { "@type": "HowToStep", position: 3, name: "Go to official portal", text: `Click "Check My ${provider.name} Bill" to open the official ${provider.name} billing portal for ${provider.technology} customers.` },
      { "@type": "HowToStep", position: 4, name: "Log in or enter account ID", text: "Enter your account ID and any required credentials." },
      { "@type": "HowToStep", position: 5, name: "View and download", text: `Review your bill including subscription, FED, WHT, and arrears. ${provider.distinguishingFact} Download as PDF for your records.` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default async function InternetProviderDetailPage({
  params,
}: {
  params: Promise<{ provider: string }>;
}) {
  const { provider: id } = await params;
  const p = getInternetProvider(id);
  if (!p) notFound();

  const path = internetProviderPath(id);
  const title = `${p.name} Internet Bill Check ${YEAR}`;
  const desc = `Check your ${p.name} broadband bill online — view subscription charges, FED, withholding tax, arrears, and due date for free.`;

  return (
    <>
      <PageSeoBlocks
        path={path}
        name={title}
        description={desc}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Internet Bill Check", path: "/internet-bill-check" },
          { name: `${p.name} Bill Check`, path },
        ]}
        faq={buildInternetProviderFaqs(p)}
      />
      <InternetProviderHowToJsonLd provider={p} />
      <InternetProviderPage provider={p} />
    </>
  );
}
