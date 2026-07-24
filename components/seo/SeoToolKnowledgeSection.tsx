import Image from "next/image";
import Link from "next/link";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { DISCOS } from "@/lib/data/discos";
import { SEO_TOOL_SECTION_IMAGES } from "@/lib/content/seoToolImages";

const QUICK = ["mepco", "lesco", "fesco", "iesco", "pesco", "gepco"] as const;

export function SeoToolKnowledgeSection({
  discoId,
  discoAcronym,
}: {
  discoId: string;
  discoAcronym: string;
}) {
  return (
    <section className="seo-tool-kb" aria-labelledby="seo-tool-kb-title">
      <div className="seo-tool-kb__hero">
        <Image
          src={SEO_TOOL_SECTION_IMAGES.knowledge}
          alt=""
          fill
          className="seo-tool-kb__hero-img"
          sizes="100vw"
          loading="lazy"
        />
        <div className="seo-tool-kb__hero-overlay" />
        <div className="seo-tool-kb__hero-inner">
          <p className="seo-tool-kb__eyebrow">Knowledge base</p>
          <h2 id="seo-tool-kb-title" className="seo-tool-kb__title">
            Guides, tips &amp; {discoAcronym} bill help
          </h2>
          <p className="seo-tool-kb__lead">
            Learn how tariffs, FPA, and payment apps work—then jump back to your bill check above.
          </p>
        </div>
      </div>
      <div className="seo-tool-kb__grid">
        <Link href="/blog" className="seo-tool-kb__tile">
          <span className="seo-tool-kb__tile-label">Guides</span>
          <span className="seo-tool-kb__tile-title">Electricity bill articles</span>
          <span className="seo-tool-kb__tile-desc">FPA, slabs, JazzCash &amp; Easypaisa walkthroughs.</span>
        </Link>
        <Link href="/blog/understanding-electricity-bill-pakistan" className="seo-tool-kb__tile">
          <span className="seo-tool-kb__tile-label">Deep dive</span>
          <span className="seo-tool-kb__tile-title">Read your bill line by line</span>
          <span className="seo-tool-kb__tile-desc">Reference numbers, units, and charges explained.</span>
        </Link>
        <Link href="/about" className="seo-tool-kb__tile">
          <span className="seo-tool-kb__tile-label">About</span>
          <span className="seo-tool-kb__tile-title">How CheckBills.net works</span>
          <span className="seo-tool-kb__tile-desc">PITC portal access without storing your data.</span>
        </Link>
      </div>
      <nav className="seo-tool-kb__discos" aria-label="Quick bill check links">
        <Link
          href={`${billCheckLandingPath(discoId)}#company-bill-search`}
          className="seo-tool-kb__disco-link seo-tool-kb__disco-link--accent"
        >
          {discoAcronym} form on this page
        </Link>
        {QUICK.map((id) => {
          const d = DISCOS.find((x) => x.id === id);
          if (!d) return null;
          return (
            <Link key={id} href={billCheckLandingPath(id)} className="seo-tool-kb__disco-link">
              {d.acronym} bill check
            </Link>
          );
        })}
        <Link href="/#bill-search" className="seo-tool-kb__disco-link">
          Home bill checker
        </Link>
      </nav>
    </section>
  );
}
