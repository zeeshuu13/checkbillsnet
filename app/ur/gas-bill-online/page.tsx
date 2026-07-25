import type { Metadata } from "next";
import { UrduGasSeoContentPage } from "@/components/gas/UrduGasSeoContentPage";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ogImages } from "@/lib/seo/ogTwitter";

const base = getSiteUrl();
const path = "/ur/gas-bill-online";
const title = "گیس بل آن لائن | SNGPL بل چیک گائیڈ";
const description = "گیس بل آن لائن صفحہ: SNGPL کنزیومر نمبر سے سرکاری بل دیکھنے، ڈپلیکیٹ بل نکالنے اور اہم بل تفصیل سمجھنے کی مکمل رہنمائی۔";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${base}${path}`,
    languages: {
      en: `${base}/gas-bill-online`,
      ur: `${base}${path}`,
    },
  },
  openGraph: {
      images: ogImages(),
    title,
    description,
    url: `${base}${path}`,
    locale: "ur_PK",
    type: "website",
  },
};

export default function UrduGasBillOnlinePage() {
  return (
    <UrduGasSeoContentPage
      path={path}
      pageTitle={title}
      pageDescription={description}
      heroTitle="گیس بل آن لائن"
      heroLead="اس صفحے پر گیس بل آن لائن چیک کرنے کا مکمل طریقہ، SNGPL کنزیومر نمبر فلو اور سرکاری ڈپلیکیٹ بل تک رسائی دی گئی ہے۔"
    />
  );
}
