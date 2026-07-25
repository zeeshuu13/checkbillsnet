import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { EncPostFormClient } from "@/components/enc/EncPostFormClient";
import { ogImages } from "@/lib/seo/ogTwitter";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";

const TITLE = "Print Your Electricity Demand Notice";
const DESC =
  "Print your electricity new connection Demand Notice (DN) online using your Tracking ID or CNIC. Check and download demand notice for LESCO, MEPCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO and TESCO via the official ENC portal."

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${getSiteUrl()}/enc-services/print-demand-notice` },
  openGraph: {
      images: ogImages(), title: TITLE, description: DESC, url: `${getSiteUrl()}/enc-services/print-demand-notice`, locale: "en_PK", type: "website" },
  robots: { index: true, follow: true },
};

export default function PrintDemandNoticePage() {
  return (
    <>
      <PageSeoBlocks
        path="/enc-services/print-demand-notice"
        name={TITLE}
        description={DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "ENC services", path: "/enc-services" },
          { name: "Print demand notice", path: "/enc-services/print-demand-notice" },
        ]}
      />
      <div style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)" }}>
        <Link href="/enc-services" style={{ color: "var(--accent)" }}>← ENC Services</Link>
      </div>
      <EncPostFormClient
        title="Print Demand Notice"
        icon="📄"
        description="Print your Demand Notice (DN) for your new connection or change application. You need your Tracking ID or CNIC. The Demand Notice must be paid at a designated bank before your connection is processed."
        showCompany={false}
        newActionUrl="https://enc.com.pk/print_dn_action.php"
        changeActionUrl="https://enc.com.pk/change_print_dn_action.php"
        newTrackFieldName="txt_tracking_id"
        changeTrackFieldName="change_txt_tracking_id"
        singleLabel="Tracking ID or CNIC"
      />
    </>
  );
}
