import Link from "next/link";
import Image from "next/image";
import type { Disco } from "@/lib/data/discos";
import { discoLogoUrl } from "@/lib/data/discos";
import { billCheckBillPath } from "@/lib/seo/billCheck";
import { HOME_IMAGES } from "@/lib/content/homeImages";

type Props = {
  disco: Disco;
  /** Prefilled when arriving from home with ?refno= */
  defaultRefno?: string;
};

export function CompanyLanding({ disco, defaultRefno }: Props) {
  const billAction = billCheckBillPath(disco.id);

  return (
    <article className="company-page-header">
      <section className="hp-hero" aria-labelledby="company-hero-title">
        <Image
          src={HOME_IMAGES.electricBg}
          alt=""
          fill
          className="hp-hero__bg-img"
          priority
          fetchPriority="high"
          loading="eager"
          quality={70}
          sizes="100vw"
          style={{ pointerEvents: "none" }}
        />
        <div className="hp-hero__inner">
          
          {/* Left Text */}
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: "1.5rem" }}>
              <ol className="breadcrumb__list" style={{ color: "rgba(255,255,255,.65)" }}>
                <li>
                  <Link href="/" style={{ color: "rgba(255,255,255,.85)" }}>Home</Link>
                </li>
                <li aria-current="page" style={{ color: "#fff" }}>{disco.acronym} Bill Check</li>
              </ol>
            </nav>

            <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginBottom: "1.25rem" }}>
              <div className="company-landing__logo-img" style={{ display: "flex", flexShrink: 0, overflow: "hidden" }}>
                <Image
                  src={discoLogoUrl(disco.id)}
                  alt={`${disco.acronym} logo`}
                  width={64}
                  height={64}
                  priority
                  fetchPriority="high"
                  sizes="64px"
                  unoptimized
                  style={{ objectFit: "contain" }}
                />
              </div>
              <div>
                <p className="hp-hero__eyebrow" style={{ marginBottom: ".25rem", background: "transparent", padding: 0, border: "none" }}>Official PITC Portal</p>
                <h1 id="company-hero-title" className="hp-hero__h1" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", margin: 0 }}>
                  {disco.name}
                </h1>
              </div>
            </div>
            
            <p className="hp-hero__lead" style={{ maxWidth: "600px" }}>
              Enter your 10–14 digit reference number to instantly view, download, or print your duplicate {disco.acronym} electricity bill. No login required.
            </p>
          </div>

          {/* Right Floating Search Card */}
          <div className="hp-search-card" id="company-bill-search">
            <h2 className="hp-search-card__title">Check {disco.acronym} Bill</h2>
            <form action={billAction} method="get" target="_blank" rel="noopener">
              <div className="hp-search-card__field">
                <label className="hp-search-card__label" htmlFor="refno-company">
                  Reference Number
                </label>
                <input
                  id="refno-company"
                  name="refno"
                  className="hp-search-card__input"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={14}
                  placeholder="e.g. 02 8641 5093 7214"
                  defaultValue={defaultRefno ?? ""}
                  title="10 to 14 digits"
                />
                <p className="hp-search-card__hint">Printed on top of your physical bill</p>
              </div>
              <button type="submit" className="hp-search-card__submit">
                View Bill →
              </button>
            </form>
            <p className="company-landing__aside-note" style={{ color: "var(--text-3)", fontSize: ".82rem", marginTop: "1.5rem", lineHeight: "1.5" }}>
              Always confirm amounts and due dates with your official bill or DISCO channels.
            </p>
          </div>

        </div>
      </section>
    </article>
  );
}
