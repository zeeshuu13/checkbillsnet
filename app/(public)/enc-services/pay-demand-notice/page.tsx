import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { EncPostFormClient } from "@/components/enc/EncPostFormClient";
import { ogImages } from "@/lib/seo/ogTwitter";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";

const TITLE = "Pay an Electricity Demand Notice Online";
const DESC =
  "Pay your LESCO electricity new connection Demand Notice (DN) online using your Tracking ID or CNIC. Check LESCO demand notice fee, LESCO demand notice tracking and payment status via the official ENC portal."

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${getSiteUrl()}/enc-services/pay-demand-notice` },
  openGraph: {
      images: ogImages(), title: TITLE, description: DESC, url: `${getSiteUrl()}/enc-services/pay-demand-notice`, locale: "en_PK", type: "website" },
  robots: { index: true, follow: true },
};

export default function PayDemandNoticePage() {
  return (
    <>
      <PageSeoBlocks
        path="/enc-services/pay-demand-notice"
        name={TITLE}
        description={DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "ENC services", path: "/enc-services" },
          { name: "Pay demand notice", path: "/enc-services/pay-demand-notice" },
        ]}
      />
      <div style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)" }}>
        <Link href="/enc-services" style={{ color: "var(--accent)" }}>← ENC Services</Link>
      </div>

      <div style={{ maxWidth: 580, margin: "1.5rem auto 0", padding: "0 1.25rem" }}>
        <div style={{ background: "#fef3c7", border: "1.5px solid #f59e0b", borderRadius: "var(--r-md)", padding: ".75rem 1rem", fontSize: ".88rem", color: "#92400e", marginBottom: "1.5rem" }}>
          ⚠ <strong>LESCO Customers Only:</strong> Online demand notice payment is currently available exclusively for LESCO. Other DISCOs must pay at a designated bank.
        </div>
      </div>

      <EncPostFormClient
        title="Pay Demand Notice"
        icon="💳"
        description="Pay your LESCO new connection Demand Notice online using your Tracking ID or CNIC to find your application."
        showCompany={false}
        newActionUrl="https://enc.com.pk/pay_demand_notice_test.php"
        newTrackFieldName="txt_tracking_id"
        singleType
        singleActionUrl="https://enc.com.pk/pay_demand_notice_test.php"
        singleLabel="Tracking ID or CNIC"
      />
    </>
  );
}
