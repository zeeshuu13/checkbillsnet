import type { Metadata } from "next";
import { Noto_Nastaliq_Urdu } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { HtmlLangSync } from "@/components/layout/HtmlLangSync";
import { buildAlternates } from "@/lib/seo/hreflang";
import "./ur.css";

const urdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-urdu",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "بجلی کا بل آن لائن چیک کریں | CheckBills.net",
    /* Brand only — the old "CheckBills.net اردو" suffix spent 22 characters of the SERP
       title budget on every Urdu page, and the page language is already signalled by
       hreflang plus the Urdu title text itself. */
    template: "%s | CheckBills.net",
  },
  description:
    "پاکستان میں MEPCO، LESCO، FESCO اور تمام ڈسکوز کے بجلی کے بل آن لائن چیک کریں۔ مفت، تیز، لاگ ان کی ضرورت نہیں۔",
  alternates: buildAlternates({ englishPath: "", isUrduPrimary: true }),
};

export default function UrduLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteShell>
      <HtmlLangSync lang="ur" dir="rtl" />
      <div
        dir="rtl"
        lang="ur"
        className={`ur-root ${urdu.variable}`}
      >
        {children}
      </div>
    </SiteShell>
  );
}
