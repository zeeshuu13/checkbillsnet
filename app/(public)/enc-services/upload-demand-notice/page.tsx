import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import UploadDnClient from "@/components/enc/UploadDnClient";
import { ogImages } from "@/lib/seo/ogTwitter";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";

const TITLE = "Upload a Paid Demand Notice";
const DESC =
  "Upload your paid Demand Notice (DN) bank receipt for a new electricity connection or change application. Available for LESCO, MEPCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO and TESCO. Enter your Tracking ID and CNIC to proceed on the official ENC portal."

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${getSiteUrl()}/enc-services/upload-demand-notice` },
  openGraph: {
      images: ogImages(), title: TITLE, description: DESC, url: `${getSiteUrl()}/enc-services/upload-demand-notice`, locale: "en_PK", type: "website" },
  robots: { index: true, follow: true },
};

export default function UploadDemandNoticePage() {
  return (
    <>
      <PageSeoBlocks
        path="/enc-services/upload-demand-notice"
        name={TITLE}
        description={DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "ENC services", path: "/enc-services" },
          { name: "Upload demand notice", path: "/enc-services/upload-demand-notice" },
        ]}
      />
      <div style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)" }}>
        <Link href="/enc-services" style={{ color: "var(--accent)" }}>← ENC Services</Link>
      </div>
      <UploadDnClient />
    </>
  );
}
