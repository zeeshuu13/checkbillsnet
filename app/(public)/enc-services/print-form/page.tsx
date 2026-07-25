import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { EncPostFormClient } from "@/components/enc/EncPostFormClient";
import { ogImages } from "@/lib/seo/ogTwitter";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";

const TITLE = "Print Your Connection Application Form";
const DESC =
  "Print a new-connection or change application form with your company and Tracking ID, for any DISCO on the official ENC portal."

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${getSiteUrl()}/enc-services/print-form` },
  openGraph: {
      images: ogImages(), title: TITLE, description: DESC, url: `${getSiteUrl()}/enc-services/print-form`, locale: "en_PK", type: "website" },
  robots: { index: true, follow: true },
};

export default function PrintFormPage() {
  return (
    <>
      <PageSeoBlocks
        path="/enc-services/print-form"
        name={TITLE}
        description={DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "ENC services", path: "/enc-services" },
          { name: "Print application form", path: "/enc-services/print-form" },
        ]}
      />
      <div style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)" }}>
        <Link href="/enc-services" style={{ color: "var(--accent)" }}>← ENC Services</Link>
      </div>
      <EncPostFormClient
        title="Print Application Form"
        icon="🖨️"
        description="Print your submitted new connection or change application form. Enter your company and Tracking ID (or CNIC) to fetch and print the form."
        showCompany
        newActionUrl="https://enc.com.pk/print_application_form_action.php"
        changeActionUrl="https://enc.com.pk/change_print_app_form_action.php"
        newTrackFieldName="txt_tracking_id"
        changeTrackFieldName="change_txt_tracking_id"
        companyFieldName="combo_company"
      />
    </>
  );
}
