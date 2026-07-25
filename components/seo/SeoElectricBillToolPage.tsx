import Image from "next/image";
import { IconBuilding, IconClipboard, IconCoins, IconLightbulb, IconSmartphone } from "@/components/icons/SvgIcon";
import Link from "next/link";
import { CompanyLanding } from "@/components/company/CompanyLanding";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { type Disco, DISCOS } from "@/lib/data/discos";
import { getDiscoServiceArea } from "@/lib/data/discoServiceAreas";
import { DiscoJsonLd } from "@/components/seo/DiscoJsonLd";
import { DiscoMonthlyBillSeoSection } from "@/components/seo/DiscoMonthlyBillSeoSection";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { SeoIllustratedCard } from "@/components/seo/SeoIllustratedCard";
import { SeoToolKnowledgeSection } from "@/components/seo/SeoToolKnowledgeSection";
import { DiscoIntentSections } from "@/components/seo/DiscoIntentSections";
import { DiscoGuideCluster } from "@/components/interlink/DiscoGuideCluster";
import { getDiscoBillCheckFaqs } from "@/lib/content/discoPageFaq";
import { SEO_TOOL_SECTION_IMAGES } from "@/lib/content/seoToolImages";

export function SeoElectricBillToolPage({
  disco,
  defaultRefno,
}: {
  disco: Disco;
  defaultRefno?: string;
}) {
  const otherDiscos = DISCOS.filter((d) => d.id !== disco.id);
  const serviceArea = getDiscoServiceArea(disco.id);
  const areaHeadline =
    serviceArea?.headline ??
    `${disco.acronym} operates under Pakistan’s national distribution framework, serving residential, commercial, agricultural, and industrial consumers across its licensed region.`;
  const areaParagraph =
    serviceArea?.paragraph ??
    `Across towns, feeders, and sub-divisions, ${disco.acronym} customers compare month-to-month units consumed, watch for FPA movement, and use duplicate PDFs for banking, wallets, and record-keeping. Your reference number remains the fastest path to an official PITC duplicate bill without visiting a customer service center.`;

  const faqs = getDiscoBillCheckFaqs(disco);

  return (
    <>
      <OrganizationJsonLd />
      <DiscoJsonLd disco={disco} faqs={faqs} />

      <CompanyLanding disco={disco} defaultRefno={defaultRefno} />

      <div className="seo-tool-page">
        <div className="seo-tool-page__inner">

          <SeoIllustratedCard
            title={`About ${disco.name} bills`}
            icon={<IconBuilding size={20} />}
            imageSrc={SEO_TOOL_SECTION_IMAGES.about}
            imageAlt={`Electricity distribution and ${disco.acronym} service area`}
          >
            <p className="seo-tool-page__p">{areaHeadline}</p>
            <p className="seo-tool-page__p">{areaParagraph}</p>
            <p className="seo-tool-page__p">
              Accessing your <strong>{disco.acronym} electricity bill</strong> online is a streamlined process designed for instant retrieval of your monthly statement. As a distribution company (DISCO) in Pakistan’s power market—upstream of generation and transmission, and downstream of consumers—<strong>{disco.name}</strong> issues bills that reflect CPPA/NEPRA tariff rules, meter rent where applicable, and the same PITC duplicate bill you would obtain manually. Enter your <strong>reference number</strong> (10–14 digits) or, where printed, your <strong>consumer number</strong>; our form forwards the lookup to the centralized <strong>PITC</strong> pathway so you see the official <strong>duplicate bill</strong>, not a recreation.
            </p>
            <p className="seo-tool-page__p">
              Think of this page as your shortcut past paper delays: confirm <strong>arrears</strong>, <strong>billing month</strong>, <strong>issue date</strong>, <strong>unit price</strong> tiers, and <strong>due date</strong> before you pay through <strong>online payment</strong> rails—<strong>JazzCash</strong>, <strong>Easypaisa</strong>, bank apps, or over-the-counter banking—using the same digits printed on your <strong>WAPDA</strong>-style bill layout.
            </p>
          </SeoIllustratedCard>

          <DiscoMonthlyBillSeoSection disco={disco} />

          <SeoIllustratedCard
            title={`Anatomy of your ${disco.acronym} duplicate bill`}
            icon={<IconClipboard size={20} />}
            imageSrc={SEO_TOOL_SECTION_IMAGES.anatomy}
            imageAlt={`Reading line items on a ${disco.acronym} electricity bill`}
            imageRight
          >
            <p className="seo-tool-page__p">
              Deciphering your printed <strong>{disco.acronym} web bill</strong> can be confusing due to the sheer volume of metrics. To maintain control over your <strong>electricity tariff</strong>, familiarize yourself with these critical data points prominently displayed on your document:
            </p>
            <ul className="seo-tool-page__ul">
              <li><strong>Reference Number:</strong> The permanent 10–14 digit identifier allocated to your specific electricity meter.</li>
              <li><strong>Consumer Number:</strong> Sometimes shown alongside the reference; still verify against your printed bill before payments.</li>
              <li><strong>Billing Month & Issue Date:</strong> The precise billing cycle reflecting previous and current meter readings.</li>
              <li><strong>Units Consumed:</strong> Your total kWh usage, directly influencing which specific <strong>slab rate</strong> you fall into.</li>
              <li><strong>Unit Price & Tariff Category:</strong> Domestic, commercial, industrial, or agricultural classifications—each with different NEPRA-notified rates and <strong>subsidies</strong> where policy allows.</li>
              <li><strong>Peak Hours / Off-Peak:</strong> For TOU metering, energy charges may split across time bands—compare against your own usage habits.</li>
              <li><strong>Amount Due & Due Date:</strong> The final payable amount within the grace period, and the escalated amount including a <strong>Late Payment Surcharge (LPS)</strong> if delayed.</li>
              <li><strong>Arrears:</strong> Any deferred or unpaid balance carried forward from the preceding billing cycle.</li>
            </ul>
            <p className="seo-tool-page__p">
              When you <strong>download duplicate PDF</strong> output from your browser, you preserve the same line-item structure auditors expect: <strong>FPA</strong>, <strong>GST</strong>, <strong>TV fee</strong>, <strong>meter rent</strong>, and any financing or rationalization surcharges—ideal for expense claims, landlord reconciliation, or loan documentation.
            </p>
            <p className="seo-tool-page__p">
              Dive deeper into the components of your monthly invoice by reading our comprehensive guide on{" "}
              <Link className="seo-tool-page__link" href="/blog/understanding-electricity-bill-pakistan">
                understanding your electricity bill in Pakistan
              </Link>.
            </p>
          </SeoIllustratedCard>

          <SeoIllustratedCard
            title={`${disco.acronym} taxes, FPA & surcharges`}
            icon={<IconCoins size={20} />}
            imageSrc={SEO_TOOL_SECTION_IMAGES.charges}
            imageAlt={`Taxes and charges on ${disco.acronym} electricity bills`}
          >
            <p className="seo-tool-page__p">
              The base cost of your electricity is heavily subsidized or taxed depending on NEPRA&apos;s quarterly reviews. The final payable amount on your <strong>{disco.acronym} bill</strong> often includes a multitude of government-mandated taxes and fluctuating operational levies:
            </p>
            <ul className="seo-tool-page__ul">
              <li><strong>Fuel Price Adjustment (FPA):</strong> A dynamic charge added (or sometimes subtracted as a subsidy) based on the global price fluctuations of imported fuel, oil, and LNG.</li>
              <li><strong>Fuel Charge Adjustment (FCA):</strong> Related terminology you may see in commentary; your bill still presents the consolidated adjustment as approved by regulators.</li>
              <li><strong>Financing Cost (F.C.) Surcharge:</strong> An additional tariff applied to each unit to cover national debt servicing.</li>
              <li><strong>General Sales Tax (GST):</strong> A standard consumption tax calculated as a percentage of your total electric usage.</li>
              <li><strong>TV Fee:</strong> A mandatory flat fee universally applied to residential consumers for national broadcasting maintenance.</li>
              <li><strong>TR Surcharge:</strong> Tariff Rationalization surcharge designated to balance the uniform power rates across different parts of the country.</li>
              <li><strong>Slab Rate Ladder:</strong> As units consumed rise, marginal pricing can jump—watch month-to-month kWh, not only the total rupees.</li>
            </ul>
            <p className="seo-tool-page__p">
              National policy, <strong>NEPRA</strong> determinations, and exchange-rate effects on imported fuels all feed into the numbers you see on a {disco.acronym} printout—often before <strong>peak hours</strong> usage even enters the story. If your <strong>unit consumption</strong> is stable but rupees swing, scan FPA first, then verify whether your <strong>tariff</strong> category or <strong>protected</strong> status changed.
            </p>
            <p className="seo-tool-page__p">
              If your current charges have spiked unexpectedly, it is often due to the FPA. Learn how this is calculated in our article on{" "}
              <Link className="seo-tool-page__link" href="/blog/what-is-fpa-in-electricity-bill">
                what FPA means in your electricity bill
              </Link>.
            </p>
          </SeoIllustratedCard>

          <SeoIllustratedCard
            title={`How to pay your ${disco.acronym} online bill`}
            icon={<IconSmartphone size={20} />}
            imageSrc={SEO_TOOL_SECTION_IMAGES.payment}
            imageAlt={`Paying ${disco.acronym} bill with mobile wallet or bank app`}
            imageRight
          >
            <p className="seo-tool-page__p">
              After executing a successful <strong>online bill check</strong> on CheckBills.net, you no longer need the physical paper to complete a transaction. The digital <strong>reference number</strong> is sufficient for nearly every financial institution in the country.
            </p>
            <ul className="seo-tool-page__ul">
              <li><strong>Digital Wallets:</strong> Apps like <strong>JazzCash, Easypaisa, NayaPay, and SadaPay</strong> have dedicated utility payment portals. Simply select {disco.acronym} from the DISCO list and punch in the digits.</li>
              <li><strong>Mobile Banking Apps:</strong> All major commercial banks (HBL, UBL, Allied Bank, Meezan Bank, MCB) allow zero-fee online utility payments directly from your checking account.</li>
              <li><strong>1Link / ATM Bill Payment:</strong> Many ATMs and shared switch flows accept electricity utilities—keep your reference number handy.</li>
              <li><strong>Physical Counters & Post Office:</strong> If you prefer tangible receipts, print the <strong>duplicate PDF</strong> from our site and pay at authorized counters.</li>
            </ul>
            <p className="seo-tool-page__p">
              You do not need a courier-delivered paper bill for most <strong>online payment</strong> journeys: the <strong>reference number</strong> is the key. After you <strong>check bill</strong> here, screenshot or PDF-archive the page for your records—especially if you are reconciling <strong>arrears</strong> or proving payment to a landlord.
            </p>
            <p className="seo-tool-page__p">
              Follow our exact step-by-step tutorial on{" "}
              <Link className="seo-tool-page__link" href="/blog/how-to-pay-electricity-bill-jazzcash-easypaisa">
                paying electricity bills using mobile wallets
              </Link>.
            </p>
          </SeoIllustratedCard>

          <SeoIllustratedCard
            title={`Strategies to reduce your ${disco.acronym} bill`}
            icon={<IconLightbulb size={20} />}
            imageSrc={SEO_TOOL_SECTION_IMAGES.savings}
            imageAlt={`Energy saving and lower ${disco.acronym} electricity costs`}
          >
            <p className="seo-tool-page__p">
              Consistently high {disco.acronym} charges can heavily impact your household budget. Because the tariff penalizes higher consumption through escalating slab rates, efficiency is the best form of savings:
            </p>
            <ul className="seo-tool-page__ul">
              <li><strong>Navigate Peak Hours:</strong> If you possess a Time of Use (TOU) digital smart meter, strictly avoid running heavy inductive loads (Air Conditioners, Iron, Washing Machines) during <strong>Peak Hours</strong> (typically 6 PM to 10 PM) when rates skyrocket.</li>
              <li><strong>Shift Loads to Off-Peak:</strong> Water heaters, pool pumps, and batch laundry can often move to <strong>off-peak hours</strong> where TOU discounts apply.</li>
              <li><strong>Appliance Upgrades:</strong> Transition to DC Inverter Air Conditioners and Energy-saver LED bulbs to significantly reduce your baseline kilowatt-hour consumption.</li>
              <li><strong>Power Factor & Demand:</strong> Commercial consumers should watch maximum demand indicators where billed—poor PF can add costs beyond simple kWh.</li>
              <li><strong>Solar Net Metering:</strong> Installing a localized solar PV system and acquiring a green meter can allow you to offset your daytime consumption and export surplus energy back to the {disco.acronym} grid.</li>
            </ul>
            <p className="seo-tool-page__p">
              Small behavior changes stack: sealing rooms, servicing AC filters, and staggering appliances reduce the odds of crossing into a higher <strong>slab rate</strong> band—where each extra <strong>unit price</strong> hurts disproportionately. Pair conservation with policy awareness: <strong>subsidies</strong> and <strong>tariff</strong> notifications can change eligibility or fixed charges overnight.
            </p>
            <p className="seo-tool-page__p">
              Read our highly detailed strategic guide detailing{" "}
              <Link className="seo-tool-page__link" href="/blog/how-to-reduce-electricity-bill-pakistan">
                10 proven ways to reduce your electricity bill in Pakistan
              </Link>.
            </p>
          </SeoIllustratedCard>


          <SeoToolKnowledgeSection discoId={disco.id} discoAcronym={disco.acronym} />

          <article className="seo-tool-page__card seo-tool-page__card--faq-wide">
            <div className="seo-tool-faq-strip">
              <Image
                src={SEO_TOOL_SECTION_IMAGES.faq}
                alt=""
                fill
                className="seo-tool-faq-strip__img"
                sizes="100vw"
                loading="lazy"
              />
              <div className="seo-tool-faq-strip__overlay" />
              <p className="seo-tool-faq-strip__label">Support</p>
              <h2 className="seo-tool-faq-strip__title">Frequently asked questions</h2>
            </div>
            <div className="seo-tool-page__faq-list">
              {faqs.map((item) => (
                <details key={item.question} className="seo-tool-page__faq-item">
                  <summary className="seo-tool-page__faq-q">{item.question}</summary>
                  <p className="seo-tool-page__faq-a">{item.answer}</p>
                </details>
              ))}
            </div>
          </article>

          {/* Hub-to-cluster: this DISCO's own three guide sub-pages. */}
          <DiscoGuideCluster disco={disco} />

          {/* Search-intent sections — see DiscoIntentSections for the demand each one answers. */}
          <DiscoIntentSections disco={disco} />

          <section className="seo-tool-other-discos" aria-labelledby="other-discos-title">
            <h2 id="other-discos-title" className="seo-tool-other-discos__title">
              Check other company bills
            </h2>
            <p className="seo-tool-other-discos__lead">
              Jump to another DISCO or return to the{" "}
              <Link className="seo-tool-page__link" href="/#bill-search">home bill checker</Link>.
            </p>
            <nav className="seo-tool-other-discos__grid">
              {otherDiscos.map((d) => (
                <Link
                  key={d.id}
                  href={billCheckLandingPath(d.id)}
                  className="seo-tool-other-discos__link"
                >
                  <span className="seo-tool-other-discos__acronym">{d.acronym}</span>
                  <span className="seo-tool-other-discos__name">{d.name}</span>
                </Link>
              ))}
            </nav>
          </section>
        </div>
      </div>
    </>
  );
}
