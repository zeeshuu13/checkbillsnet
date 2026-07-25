import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WaterProviderPage, buildWaterProviderFaqs } from "@/components/water/WaterProviderPage";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { WATER_PROVIDERS, getWaterProvider, waterProviderPath } from "@/lib/data/waterProviders";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ogImages, twitterImages } from "@/lib/seo/ogTwitter";

const base = getSiteUrl();
const YEAR = new Date().getFullYear();

export function generateStaticParams() {
  return WATER_PROVIDERS.map((p) => ({ provider: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ provider: string }>;
}): Promise<Metadata> {
  const { provider: id } = await params;
  const p = getWaterProvider(id);
  if (!p) return {};

  const title = `${p.name} Water Bill Check ${YEAR}`;
  const description = `Check a ${p.name} water bill by account number: current amount, due date and sewerage charges. Serves ${p.region}.`;
  const path = waterProviderPath(id);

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
      "article:section": "Water Bill",
      publisher: "CheckBills.net",
    },
  };
}

function WaterProviderHowToJsonLd({ provider }: { provider: ReturnType<typeof getWaterProvider> }) {
  if (!provider) return null;
  const path = waterProviderPath(provider.id);
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to check ${provider.name} water bill online`,
    description: `Use your ${provider.accountNumberFormat} to view the official ${provider.name} water bill, due date, and charges for ${provider.region}. ${provider.distinguishingFact}`,
    totalTime: "PT1M",
    tool: [{ "@type": "HowToTool", name: `${provider.accountNumberFormat} from your ${provider.name} bill` }],
    step: [
      { "@type": "HowToStep", position: 1, name: "Find your account number", text: `Locate the ${provider.accountNumberFormat} on your ${provider.name} water bill.` },
      { "@type": "HowToStep", position: 2, name: "Open the bill checker", text: `Visit the ${provider.name} water bill check page on CheckBills.net, covering ${provider.region}.`, url: `${base}${path}` },
      { "@type": "HowToStep", position: 3, name: "Access the portal", text: `Click "Check My ${provider.acronym} Water Bill" to open the official billing portal. ${provider.distinguishingFact}` },
      { "@type": "HowToStep", position: 4, name: "Enter account number", text: `Type your ${provider.accountNumberDigits}-digit account number into the search field.` },
      { "@type": "HowToStep", position: 5, name: "View and download", text: "Your current bill will display. Press Ctrl+P and choose 'Save as PDF' for a duplicate copy." },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default async function WaterProviderDetailPage({
  params,
}: {
  params: Promise<{ provider: string }>;
}) {
  const { provider: id } = await params;
  const p = getWaterProvider(id);
  if (!p) notFound();

  const path = waterProviderPath(id);
  const title = `${p.name} Water Bill Check ${YEAR}`;
  const desc = `Check your ${p.name} water bill online — enter your account number to view the current bill, due date, sewerage charges, and payment history.`;

  return (
    <>
      <PageSeoBlocks
        path={path}
        name={title}
        description={desc}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Water Bill Check", path: "/water-bill-check" },
          { name: `${p.name} Bill Check`, path },
        ]}
        faq={buildWaterProviderFaqs(p)}
      />
      <WaterProviderHowToJsonLd provider={p} />
      <WaterProviderPage provider={p} />
    </>
  );
}
