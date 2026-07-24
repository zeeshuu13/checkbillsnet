import { getSiteUrl } from "@/lib/seo/siteUrl";

/** HowTo schema for answer engines / rich results — duplicate bill via reference number. */
export function HowToCheckBillJsonLd() {
  const base = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to check your Pakistan electricity bill online",
    description:
      "Use your 10–14 digit reference number to open an official duplicate bill from the PITC portal via CheckBills.net.",
    totalTime: "PT2M",
    tool: [{ "@type": "HowToTool", name: "Reference number from printed bill or SMS" }],
    step: [
      {
        "@type": "HowToStep",
        name: "Find your reference number",
        text: "Locate the 10–14 digit reference on your previous electricity bill, DISCO SMS, or payment receipt.",
      },
      {
        "@type": "HowToStep",
        name: "Choose your distribution company",
        text: "Select your DISCO (e.g., MEPCO, LESCO) on the home page or open that company’s bill-check page.",
      },
      {
        "@type": "HowToStep",
        name: "Enter the reference and view the bill",
        text: "Type the reference number, submit the form, and wait for the official duplicate bill to load from PITC.",
      },
      {
        "@type": "HowToStep",
        name: "Save or print",
        text: "Use your browser print dialog to print or save as PDF for payment or records.",
        url: `${base}/blog/how-to-check-electricity-bill-online-pakistan`,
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
