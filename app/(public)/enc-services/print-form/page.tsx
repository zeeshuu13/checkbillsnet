import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { EncPostFormClient } from "@/components/enc/EncPostFormClient";

const TITLE = "Print Electricity Connection Application Form | New Connection & Change | ENC";
const DESC =
  "Print your new electricity connection or change application form using your Company and Tracking ID. Available for LESCO, MEPCO, IESCO, FESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO and TESCO via the official ENC portal. Also print demand notice after form submission."

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${getSiteUrl()}/enc-services/print-form` },
  openGraph: { title: TITLE, description: DESC, url: `${getSiteUrl()}/enc-services/print-form`, locale: "en_PK", type: "website" },
  robots: { index: true, follow: true },
};

export default function PrintFormPage() {
  return (
    <>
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
