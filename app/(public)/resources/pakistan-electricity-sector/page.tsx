import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Pakistan's Electricity Sector Explained";
const PAGE_DESC =
  "Plain-language guide to Pakistan's power sector: generation, NTDC transmission, DISCOs, WAPDA, NEPRA tariffs, CPPA-G, IPPs, circular debt, and the PITC bill portal.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${base}/resources/pakistan-electricity-sector` },
  ...publicIndexOgTwitter("/resources/pakistan-electricity-sector", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

export default function PakistanElectricitySectorPage() {
  return (
    <>
      <PageSeoBlocks
        path="/resources/pakistan-electricity-sector"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Electricity sector", path: "/resources/pakistan-electricity-sector" },
        ]}
        faq={FAQ_LD}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/resources">Resources</Link>
            </li>
            <li aria-current="page">Electricity sector</li>
          </ol>
        </nav>
        <h1 className="legal-page__title">Pakistan electricity sector — a consumer&apos;s guide</h1>
        <p className="legal-page__p disco-lede">
          Understanding how Pakistan&apos;s power sector is organized helps you read your bill, know who to call
          when something goes wrong, and make sense of news about tariff changes. This guide explains the
          chain from power plant to your meter — and where each organization fits in.
        </p>

        <h2 className="legal-page__h2">The chain: generation → transmission → distribution</h2>
        <p className="legal-page__p">
          Pakistan&apos;s electricity system has three distinct layers, each managed by different entities:
        </p>
        <ul className="legal-page__list">
          <li>
            <strong>Generation:</strong> Power plants — hydro dams, gas turbines, coal plants, wind farms,
            and solar — produce electricity. Public-sector generators include WAPDA-owned hydro stations and
            GENCOs (generation companies spun off from WAPDA). Private generators (IPPs — Independent Power
            Producers) are contracted by CPPA-G to supply capacity to the national grid.
          </li>
          <li>
            <strong>Transmission:</strong> The National Transmission and Dispatch Company (NTDC) operates
            the high-voltage transmission grid — the 220kV and 500kV backbone that moves bulk power from
            generation plants to cities and regions. NTDC is a WAPDA subsidiary.
          </li>
          <li>
            <strong>Distribution:</strong> Distribution companies (DISCOs) take power from NTDC at
            33kV or lower voltages, step it down further, and deliver it to homes, shops, factories, and
            farms through the low-tension network ending at your meter. Your DISCO issues your monthly bill.
          </li>
        </ul>
        <p className="legal-page__p">
          When you pay your electricity bill, you are paying your DISCO — not WAPDA, NTDC, or any generation
          company. The bill amount reflects the total cost of the entire chain (generation, transmission,
          distribution) plus taxes, surcharges, and adjustments, bundled into one figure.
        </p>

        <h2 className="legal-page__h2">WAPDA — what it actually controls today</h2>
        <p className="legal-page__p">
          The Water and Power Development Authority (WAPDA) was once the single entity responsible for all of
          Pakistan&apos;s water and power infrastructure. Since the 1990s power-sector reforms, its power
          functions have been restructured into multiple companies. Today WAPDA is primarily responsible for:
        </p>
        <ul className="legal-page__list">
          <li>Major hydropower projects (Tarbela, Mangla, Neelum-Jhelum, Dasu, Diamer-Bhasha under construction)</li>
          <li>Water resource development, irrigation canals, and flood management</li>
          <li>Oversight of NTDC (its transmission subsidiary) and CPPA-G (the power purchase agency)</li>
        </ul>
        <p className="legal-page__p">
          The DISCOs — MEPCO, LESCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, and HAZECO —
          are technically government-owned companies separate from WAPDA, though they are all part of the
          Ministry of Energy (Power Division) group. When a consumer says &quot;WAPDA bill,&quot; they almost always
          mean their DISCO bill — the terminology persists from before the restructuring.
        </p>

        <h2 className="legal-page__h2">DISCOs — the 11 distribution companies</h2>
        <p className="legal-page__p">
          Pakistan&apos;s mainland electricity distribution is divided geographically among 11 DISCOs:
        </p>
        <ul className="legal-page__list">
          <li><strong>MEPCO</strong> — Multan Electric Power Company, serving South Punjab (Multan, Bahawalpur, DG Khan divisions)</li>
          <li><strong>LESCO</strong> — Lahore Electric Supply Company, serving Lahore division</li>
          <li><strong>FESCO</strong> — Faisalabad Electric Supply Company, serving Faisalabad and nearby districts</li>
          <li><strong>IESCO</strong> — Islamabad Electric Supply Company, serving Islamabad, Rawalpindi, Attock, Chakwal</li>
          <li><strong>GEPCO</strong> — Gujranwala Electric Power Company, serving Gujranwala, Sialkot, Gujrat, Hafizabad</li>
          <li><strong>PESCO</strong> — Peshawar Electric Supply Company, serving KPK province (excluding TESCO and HAZECO areas)</li>
          <li><strong>HESCO</strong> — Hyderabad Electric Supply Company, serving Hyderabad and interior Sindh</li>
          <li><strong>SEPCO</strong> — Sukkur Electric Power Company, serving Sukkur and upper Sindh</li>
          <li><strong>QESCO</strong> — Quetta Electric Supply Company, serving Balochistan province</li>
          <li><strong>TESCO</strong> — Tribal Electric Supply Company, serving the former Federally Administered Tribal Areas (FATA)</li>
          <li><strong>HAZECO</strong> — Hazara Electric Supply Company, serving Hazara division in KPK (Abbottabad, Mansehra, Battagram, Kohistan)</li>
        </ul>
        <p className="legal-page__p">
          Each DISCO is licensed by NEPRA and operates within a defined geographic territory. You cannot choose
          your DISCO — it is determined by where your property is located. Your reference number encodes
          which DISCO issues your bill.
        </p>

        <h2 className="legal-page__h2">K-Electric — Karachi&apos;s separate system</h2>
        <p className="legal-page__p">
          Karachi and its adjoining areas are served by K-Electric (KE), a privately owned, vertically
          integrated utility that handles its own generation, transmission, and distribution independently of
          NTDC and the 11 DISCO system. K-Electric has its own billing system and consumer portal — it is
          not connected to the PITC duplicate bill platform that the other 11 DISCOs use.
        </p>
        <p className="legal-page__p">
          CheckBills.net covers the 11 PITC-connected DISCOs and does not support K-Electric bill lookups.
          Karachi consumers must use K-Electric&apos;s own website or app for bill checking and payment.
        </p>

        <h2 className="legal-page__h2">NEPRA — the regulator</h2>
        <p className="legal-page__p">
          The National Electric Power Regulatory Authority (NEPRA) is the independent statutory body established
          under the Regulation of Generation, Transmission and Distribution of Electric Power Act, 1997. Its
          role in the consumer&apos;s everyday life is significant:
        </p>
        <ul className="legal-page__list">
          <li>
            <strong>Tariff setting:</strong> NEPRA determines the tariff rates that DISCOs charge consumers —
            the slab structure, protected vs unprotected categories, commercial and industrial categories, and
            agricultural rates. No DISCO can change its tariff without NEPRA approval.
          </li>
          <li>
            <strong>FPA approvals:</strong> Each month, NEPRA approves the Fuel Price Adjustment (FPA)
            amount — the per-unit surcharge (or credit) that reflects the actual cost of generating electricity
            that month versus the reference cost in the base tariff.
          </li>
          <li>
            <strong>Service quality standards:</strong> NEPRA publishes standards covering new connection
            timelines, complaint resolution, and power quality. DISCOs are measured against these and can
            be fined for persistent non-compliance.
          </li>
          <li>
            <strong>Consumer grievances:</strong> NEPRA operates a consumer complaints portal where consumers
            can escalate unresolved DISCO complaints. This is the main regulatory escalation route after a
            DISCO fails to resolve a dispute.
          </li>
          <li>
            <strong>Licensing:</strong> NEPRA licenses all generation, transmission, and distribution
            companies. It can suspend or revoke licenses for serious violations.
          </li>
        </ul>

        <h2 className="legal-page__h2">CPPA-G — the power purchaser</h2>
        <p className="legal-page__p">
          The Central Power Purchasing Agency — Guaranteed (CPPA-G) acts as the single buyer of electricity
          from generators on behalf of all DISCOs. It negotiates Power Purchase Agreements (PPAs) with
          generation companies, dispatches the national power merit order (which plants run when), and
          reports actual generation costs to NEPRA for monthly FPA determination.
        </p>
        <p className="legal-page__p">
          The &quot;capacity charges&quot; controversy familiar to Pakistani consumers — fixed payments made to IPPs
          even when their plants are not generating — flows through CPPA-G. These charges are part of the
          overall tariff cost that eventually appears on consumer bills.
        </p>

        <h2 className="legal-page__h2">PITC — the bill portal behind your duplicate bill</h2>
        <p className="legal-page__p">
          The Power Information Technology Company (PITC) is a WAPDA subsidiary that provides the shared
          IT infrastructure for the 11 DISCOs — including the centralized billing database accessible at
          bill.pitc.com.pk. When a DISCO generates your monthly bill, it is stored in PITC&apos;s system. Your
          reference number is the key to retrieving that bill from PITC&apos;s database.
        </p>
        <p className="legal-page__p">
          CheckBills.net uses the same PITC lookup that the official portal uses — the bill you see here is
          an official duplicate, not a reconstruction. PITC&apos;s servers can be slow at peak times (month-end
          due dates); if a lookup fails, retrying after a few minutes usually works.
        </p>

        <h2 className="legal-page__h2">IPPs and the capacity payment issue</h2>
        <p className="legal-page__p">
          Independent Power Producers (IPPs) are private electricity generators contracted to supply power to
          the national grid through CPPA-G. Pakistan entered into a large number of IPP contracts during the
          2000s–2010s to address chronic power shortages. Many of these contracts include &quot;take-or-pay&quot;
          capacity payments — the government must pay for the plant&apos;s committed capacity whether or not its
          electricity is actually dispatched.
        </p>
        <p className="legal-page__p">
          As electricity demand growth has slowed relative to installed capacity, the gap between available
          capacity and actual demand has grown — and so have the fixed capacity payments passed to consumers
          through the tariff. This is one of the structural reasons Pakistani electricity tariffs have risen
          significantly in recent years even as international fuel prices have fluctuated.
        </p>

        <h2 className="legal-page__h2">Circular debt — what it means for your bill</h2>
        <p className="legal-page__p">
          &quot;Circular debt&quot; is the accumulated shortfall between what the government collects from consumers
          (through DISCOs) and what it owes to generators, fuel suppliers, and other players in the chain.
          When DISCOs cannot collect enough revenue to pay CPPA-G, CPPA-G cannot pay IPPs, and IPPs cannot
          pay fuel suppliers — creating a cycle of unpaid claims that accumulates over time.
        </p>
        <p className="legal-page__p">
          Reducing circular debt has driven several rounds of tariff increases in Pakistan. Surcharges on
          consumer bills — including the Financing Cost (FC) surcharge — are instruments used to service
          power-sector debt. This is why &quot;reform of the power sector&quot; discussions in Pakistani financial
          news are directly relevant to what you pay every month.
        </p>

        <h2 className="legal-page__h2">Renewable energy and net metering</h2>
        <p className="legal-page__p">
          Pakistan has significant renewable energy potential — in solar irradiance (among the highest
          globally in parts of Punjab and Balochistan), wind (Sindh coastline), and hydro (rivers of KPK
          and northern Pakistan). Recent years have seen significant capacity additions in solar and wind
          IPPs alongside the national grid.
        </p>
        <p className="legal-page__p">
          For consumers, the most relevant renewable policy is <strong>net metering</strong>. Under NEPRA&apos;s
          net metering regulations, a licensed domestic or commercial consumer can install a rooftop solar
          system, export surplus electricity to the grid, and receive credits against their bill for the
          exported units. Our{" "}
          <Link href="/guides/solar" className="seo-tool-page__link">
            solar guides section
          </Link>{" "}
          covers net metering eligibility, the application process, and what to expect from your DISCO.
        </p>

        <h2 className="legal-page__h2">What this means for your monthly bill</h2>
        <p className="legal-page__p">
          Every component of the sector structure described above touches your bill in some way:
        </p>
        <ul className="legal-page__list">
          <li>Generation costs (base tariff + FPA) set the energy charge per unit</li>
          <li>Transmission costs (NTDC wheeling charges) are embedded in the tariff</li>
          <li>Distribution costs (DISCO operations, line losses) form part of the approved tariff</li>
          <li>IPP capacity payments flow through CPPA-G into the tariff as fixed costs</li>
          <li>Circular debt service adds the Financing Cost surcharge</li>
          <li>NEPRA&apos;s Tariff Rationalization surcharge equalizes costs across DISCOs</li>
          <li>Federal and provincial governments add GST, Electricity Duty, TV license fee, and other levies</li>
        </ul>
        <p className="legal-page__p">
          Understanding this chain does not change your bill — but it tells you which number on the bill
          to watch, which regulator to approach for which type of complaint, and why &quot;power sector reform&quot;
          news is financially relevant to every household in Pakistan.
        </p>

        <h2 className="legal-page__h2">Explore</h2>
        <p className="legal-page__p">
          <Link href="/#bill-search" className="seo-tool-page__link">
            Check electricity bill
          </Link>
          {" · "}
          <Link href="/resources/wapda-offices-pakistan" className="seo-tool-page__link">
            WAPDA &amp; DISCO offices
          </Link>
          {" · "}
          <Link href="/tools/electricity-bill-calculator" className="seo-tool-page__link">
            Bill calculator
          </Link>
          {" · "}
          <Link href="/blog/understanding-electricity-bill-pakistan" className="seo-tool-page__link">
            Understand your bill
          </Link>
          {" · "}
          <Link href="/tariff" className="seo-tool-page__link">
            Tariff &amp; slab guide
          </Link>
          {" · "}
          <Link href="/complaints" className="seo-tool-page__link">
            DISCO helplines
          </Link>
        </p>
      </article>
      <BillCheckInterlinkBand />
      <SiteWideFaqSection />
    </>
  );
}
