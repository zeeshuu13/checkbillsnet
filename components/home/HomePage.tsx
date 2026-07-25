import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  IconArrowRight,
  IconBolt,
  IconBook,
  IconBuilding,
  IconCheckCircle,
  IconChevronRight,
  IconCoins,
  IconDocument,
  IconDownload,
  IconGauge,
  IconHeadset,
  IconLightbulb,
  IconMeter,
  IconSearch,
  IconShieldOff,
  IconSmartphone,
  IconSun,
  IconWallet,
} from "@/components/icons/SvgIcon";
import { HOME_IMAGES } from "@/lib/content/homeImages";
import { HOME_FAQ_ITEMS } from "@/lib/content/homeFaq";
import type { HomeBlogPreviewItem } from "@/lib/content/homeBlogPreview";
import { HomeHero, QuickPills } from "./HomeHero";
import { HomeSiteIndex } from "./HomeSiteIndex";
import { DISCOS } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { DISCO_HOW_TO_READ_INFOGRAPHIC, DISCO_REFERENCE_NUMBER_INFOGRAPHIC } from "@/lib/content/howToReadInfographics";

/**
 * Company grid is interactive (filter + card selection) but below the fold —
 * lazy-load it so its JS doesn't block the initial hydration budget.
 */
const HomeCompanies = dynamic(() => import("./HomeCompanies").then(m => m.HomeCompanies), {
  ssr: true,
  /*
    Skeleton only — deliberately carries no `id` or heading. It previously duplicated
    HomeCompanies' own `id="companies"` and `id="companies-title"`, so the rendered home
    page contained each id twice: `aria-labelledby="companies-title"` resolved
    ambiguously and the `/#companies` anchor had two possible targets.
  */
  loading: () => (
    <section className="section" aria-hidden="true">
      <div className="section-inner">
        <div className="section-head section-head--center">
          <span className="sk sk--line" style={{ width: "12rem", height: ".8rem", margin: "0 auto" }} />
          <span className="sk sk--line" style={{ width: "min(100%, 22rem)", height: "1.9rem", margin: ".7rem auto 0" }} />
        </div>
      </div>
    </section>
  ),
});


/**
 * Long-form explainers rendered below the fold as alternating illustrated rows.
 *
 * Held as data rather than inline JSX so the ordering, numbering and figure pairing stay obvious,
 * and so a section can be moved without dragging its markup around.
 */
const EXPLAINERS: ReadonlyArray<{
  id: string;
  art: string;
  alt: string;
  title: string;
  body: React.ReactNode;
}> = [
  {
    id: "pitc-path",
    art: "/art/plate-path.svg",
    alt: "A reference number sent to the PITC system, returning an official bill",
    title: "WAPDA electricity bill check online, without the paperwork",
    body: (
      <>
        <p>
        Almost everyone in Pakistan still says <strong>WAPDA bill</strong>, but the document
        that lands at your door is issued by a distribution company and generated centrally by{" "}
        <strong>PITC</strong>, the Power Information Technology Company. That central system is
        what this page talks to. Put in the <strong>reference number</strong> and you get the
        same <strong>duplicate bill</strong> the counter at your sub-division office would hand
        over — the real <strong>electricity tariff</strong> applied to your meter, the arrears
        if there are any, the <strong>FPA</strong> for the month and the <strong>due date</strong>{" "}
        you actually have to meet. A tube-well account and a house in a 5-marla street go
        through exactly the same lookup.
        </p>
      </>
    ),
  },
  {
    id: "duplicate-bill",
    art: "/art/plate-lookup.svg",
    alt: "A duplicate bill located by its reference number",
    title: "Getting the duplicate bill from a reference number",
    body: (
      <>
        <p>
        One field does it. The <strong>reference number</strong> is 10 to 14 digits, printed at
        the top of any bill you have kept; a few regions print a shorter{" "}
        <strong>consumer number</strong> beside it. There is no account to open and no password
        to lose. Once the bill is on screen, your browser's print dialog will save it as a{" "}
        <strong>duplicate PDF</strong> or push it to a printer, and that copy is what banks —
        HBL, UBL, Meezan, Allied — post offices and the mobile wallets all work from. Landlords,
        employers and tax filings generally accept it for the same reason: it is the official
        document, not a reconstruction.
        </p>
      </>
    ),
  },
  {
    id: "slab-rates",
    art: "/art/plate-slabs.svg",
    alt: "Stepped tariff bands rising with monthly units consumed",
    title: "Slab rates, NEPRA tariffs and why the total moves",
    body: (
      <>
        <p>
        What you pay per unit is set by <strong>NEPRA</strong>, and it is not one flat number.
        The tariff is banded: the first units cost less than the last ones, with the breaks that
        matter falling around 100 and 200 <strong>units consumed</strong> for domestic accounts.
        A household that stays at or under 200 units a month is treated as{" "}
        <strong>protected</strong> and billed at subsidised rates; going over moves you to the
        unprotected schedule and the jump is bigger than the extra units alone suggest. On top
        of that, anyone with a <strong>TOU</strong> smart meter pays more during{" "}
        <strong>peak hours</strong> in the evening than <strong>off-peak</strong>. Between the
        slab structure, the monthly FPA and the quarterly tariff revisions, three separate
        things can move your bill in a month when your habits have not changed at all.
        </p>
      </>
    ),
  },
  {
    id: "all-discos",
    art: "/art/band-companies.svg",
    alt: "Eleven distribution company tiles",
    title: "Every DISCO on the PITC platform",
    body: (
      <>
        <p>
        Eleven distribution companies, covering the whole country outside Karachi. In Punjab
        that is <strong>MEPCO</strong> (Multan, Bahawalpur, Dera Ghazi Khan),{" "}
        <strong>LESCO</strong> (Lahore, Kasur, Okara), <strong>FESCO</strong> (Faisalabad,
        Sargodha, Jhang), <strong>GEPCO</strong> (Gujranwala, Sialkot, Gujrat) and{" "}
        <strong>IESCO</strong> (Islamabad, Rawalpindi, Attock). In Khyber Pakhtunkhwa,{" "}
        <strong>PESCO</strong> (Peshawar, Mardan, Swat), <strong>HAZECO</strong> across Hazara
        and <strong>TESCO</strong> in the tribal districts. Sindh is served by{" "}
        <strong>HESCO</strong> (Hyderabad, Nawabshah) and <strong>SEPCO</strong> (Sukkur,
        Larkana), and Balochistan by <strong>QESCO</strong> (Quetta, Gwadar, Sibi). Karachi is
        the exception — K-Electric bills on its own system and cannot be looked up here or
        anywhere else outside ke.com.pk.
        </p>
      </>
    ),
  },
  {
    id: "bill-charges",
    art: "/art/plate-charges.svg",
    alt: "A bill with its charge lines itemised down the right side",
    title: "The charges underneath the total: FPA, GST, TV fee and the rest",
    body: (
      <>
        <p>
        Very little of a Pakistani electricity bill is the plain cost of the units. The line
        that moves most is <strong>FPA</strong> — Fuel Price Adjustment, sometimes written{" "}
        <strong>FCA</strong> — which tracks what furnace oil, coal and imported LNG actually
        cost the generators that month, and which can be a credit as easily as a charge. Around
        it sit the PTV <strong>TV fee</strong>, <strong>GST</strong> as a percentage, the
        Financing Cost surcharge, <strong>meter rent</strong> where it applies, and income tax
        for commercial and industrial accounts. Your duplicate shows all of them broken out,
        along with the previous and current <strong>meter reading</strong>, the issue date and
        the <strong>billing month</strong> — which is the fastest way to work out whether a
        surprising total came from your usage or from a policy line.
        </p>
      </>
    ),
  },
  {
    id: "sector-chain",
    art: "/art/plate-chain.svg",
    alt: "Generation, transmission, distribution and household in sequence",
    title: "Who does what: DISCOs, CPPA, NEPRA and the WAPDA name",
    body: (
      <>
        <p>
        The chain behind the bill is longer than most people need to care about. Generation
        companies produce the power, the transmission network moves it, the{" "}
        <strong>CPPA</strong> handles the purchasing arrangements that feed into tariff and
        adjustment mechanics, <strong>NEPRA</strong> regulates and sets the rates, and your{" "}
        <strong>DISCO</strong> delivers the electricity and issues the bill. WAPDA is the older
        parent name that stuck in everyday speech. It is worth knowing the vocabulary only
        because tariff notices and news coverage use it — day to day, the job is smaller: find
        the reference number, check the units, watch the slab, pay before the due date.
        </p>
      </>
    ),
  },
  {
    id: "what-we-do",
    art: "/art/plate-passthrough.svg",
    alt: "A document passed through unchanged and check-marked",
    title: "What we do and do not do with your bill",
    body: (
      <>
        <p>
        PITC decides how a <strong>web bill</strong> renders; we pass your reference through and
        show the result. Nothing is estimated here — not the <strong>unit price</strong>, not
        the slab arithmetic, not the arrears. That matters when the document has to satisfy
        someone else, because what you print carries the same structure and the same figures as
        the copy your DISCO holds. It also sets the boundary: if a reading is wrong, we cannot
        fix it, and the honest answer is to take it to your distribution company rather than to
        a third-party site.
        </p>
      </>
    ),
  },
  {
    id: "reference-number",
    art: "/art/plate-anatomy.svg",
    alt: "A bill with its key fields called out",
    title: "Reference number, consumer number, and what else is on the sheet",
    body: (
      <>
        <p>
        The <strong>reference number</strong> is the key to every <strong>bill check online</strong>{" "}
        lookup, and because it belongs to the meter rather than to you, an old receipt from
        years ago usually still works. Bills also carry the feeder name, the sub-division and
        the <strong>connection type</strong> — single-phase or three-phase. Households can
        mostly ignore the rest and watch kWh and slab tier, especially through the seasonal
        swings when cooling or heating is running. Commercial and industrial consumers have
        more to read: <strong>maximum demand</strong>, power factor, and separate time-of-use
        registers.
        </p>
      </>
    ),
  },
  {
    id: "paying",
    art: "/art/plate-rails.svg",
    alt: "One reference number fanning out to four payment channels",
    title: "Paying: wallets, bank apps, ATMs and counters",
    body: (
      <>
        <p>
        Once you have the amount, the <strong>reference number</strong> is the only thing any
        payment channel asks for. <strong>JazzCash</strong> and <strong>Easypaisa</strong> cover
        most of the country, including over <strong>*786#</strong> on a basic handset; NayaPay
        and SadaPay work the same way; every mainstream banking app has a bill-payment section;
        and ATMs and post office counters still take cash against the number. Whichever route
        you use, keep the transaction ID until the payment shows up on the following month's
        bill — that receipt is the only quick evidence you have if a payment goes astray.
        </p>
      </>
    ),
  },
  {
    id: "reducing-bills",
    art: "/art/plate-savings.svg",
    alt: "A consumption line trending downward",
    title: "Cutting the bill: timing, hardware and the slab boundary",
    body: (
      <>
        <p>
        If you are on a <strong>TOU</strong> meter, moving flexible load out of the evening{" "}
        <strong>peak hours</strong> — water heating, laundry, a second air conditioner — is the
        cheapest change available, because it costs nothing but attention. Everything else is
        about reducing baseline <strong>units consumed</strong>: inverter cooling instead of
        conventional, LED lighting, and insulation or shading where the heat is actually
        getting in. The reason it pays to know roughly where your monthly total lands is the{" "}
        <strong>slab rate</strong> structure — a household hovering just above a boundary gets
        back more than the units saved, and is far less exposed when <strong>FPA</strong> rises.
        </p>
      </>
    ),
  },
  {
    id: "search-terms",
    art: "/art/plate-intents.svg",
    alt: "Many differently-worded searches converging on one lookup",
    title: "MEPCO, LESCO, QESCO — the same task under different names",
    body: (
      <>
        <p>
        People arrive here searching for a <strong>MEPCO bill</strong>, a{" "}
        <strong>LESCO duplicate bill</strong>, a <strong>FESCO online bill</strong>, an{" "}
        <strong>IESCO bill check</strong>, a <strong>PESCO bill</strong> by reference number,{" "}
        <strong>GEPCO bill online</strong>, HAZECO, a <strong>HESCO duplicate</strong>, a{" "}
        <strong>SEPCO bill</strong>, <strong>QESCO bill check online</strong> or a{" "}
        <strong>TESCO bill</strong> — and behind every one of those phrasings is a single task:
        retrieve the official duplicate for a valid reference number. The neighbouring questions
        are just as common. What is the <strong>unit rate</strong> now, what are the fixed and
        minimum charges, why did a <strong>late payment surcharge</strong> appear, when is the{" "}
        <strong>load shedding</strong> on this feeder, how does <strong>net metering</strong>{" "}
        paperwork go, is <strong>solar</strong> worth it at these tariffs. We answer what can be
        answered accurately — the bill itself, and how tariff, slabs, FPA and peak hours show up
        on it — and point you at your DISCO for anything that requires access to your account.
        </p>
      </>
    ),
  },
];

export function HomePage({ blogPreview }: { blogPreview: HomeBlogPreviewItem[] }) {
  return (
    <div>
      {/* ═══ 1. HERO (client island — search form + DISCO select) ═══ */}
      <HomeHero />

      {/* ═══ 2. QUICK PILLS (client island) ═══ */}
      <QuickPills />

      {/* ═══ 2a. AT A GLANCE ═══ */}
      {/* Four hard numbers in a ruled row. Every figure is verifiable from the site itself —
          nothing here is a claimed user count or an invented satisfaction score. */}
      <section className="hp-stats" aria-label="At a glance">
        <div className="hp-stats__inner">
          <div className="hp-stat">
            <p className="hp-stat__num">11</p>
            <p className="hp-stat__label">Distribution companies</p>
            <p className="hp-stat__note">Every DISCO on the PITC platform</p>
          </div>
          <div className="hp-stat">
            <p className="hp-stat__num">10–14</p>
            <p className="hp-stat__label">Digits needed</p>
            <p className="hp-stat__note">Your reference number, nothing else</p>
          </div>
          <div className="hp-stat">
            <p className="hp-stat__num">Rs 0</p>
            <p className="hp-stat__label">Cost to use</p>
            <p className="hp-stat__note">No account, no subscription</p>
          </div>
          <div className="hp-stat">
            <p className="hp-stat__num">0</p>
            <p className="hp-stat__label">Tracking scripts</p>
            <p className="hp-stat__note">No ads, no analytics, no cookies</p>
          </div>
        </div>
      </section>

      {/* ═══ 2a-ii. HOW TO FIND YOUR REFERENCE NUMBER ═══ */}
      <section className="section" aria-labelledby="find-refno-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">Step-by-step guide</p>
            <h2 id="find-refno-title" className="section-title">
              How to find your reference number
            </h2>
            <p className="section-deck">
              The 10–14 digit reference number is the only thing this site needs — here&apos;s exactly where it
              sits on the printed bill.
            </p>
          </div>
          <div className="hp-howtoread">
            <Link href="/mepco-bill-check/how-to-find-reference-number" className="hp-howtoread__figure">
              <Image
                src={DISCO_REFERENCE_NUMBER_INFOGRAPHIC.mepco}
                alt="How to find the reference number on a MEPCO electricity bill — step-by-step infographic"
                width={1536}
                height={1024}
                className="hp-howtoread__img"
                sizes="(min-width: 800px) 340px, 100vw"
              />
              <span className="hp-howtoread__caption">MEPCO bill — reference number, located</span>
            </Link>
            <nav className="hp-howtoread__list" aria-label="How to find your reference number, by company">
              <ul>
                {DISCOS.map((d) => (
                  <li key={d.id}>
                    <Link href={`${billCheckLandingPath(d.id)}/how-to-find-reference-number`}>
                      Find your {d.acronym} reference number
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      {/* ═══ 2a-iii. HOW TO READ YOUR BILL ═══ */}
      <section className="section section--alt" aria-labelledby="how-to-read-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">Step-by-step guide</p>
            <h2 id="how-to-read-title" className="section-title">
              How to read your electricity bill
            </h2>
            <p className="section-deck">
              A field-by-field walk-through of your DISCO bill — reference number, units, tariff,
              due date and how to check it on this site.
            </p>
          </div>
          <div className="hp-howtoread">
            <Link href="/mepco-bill-check/how-to-read" className="hp-howtoread__figure">
              <Image
                src={DISCO_HOW_TO_READ_INFOGRAPHIC.mepco}
                alt="How to read your MEPCO electricity bill — step-by-step infographic"
                width={1024}
                height={1536}
                className="hp-howtoread__img"
                sizes="(min-width: 800px) 340px, 100vw"
              />
              <span className="hp-howtoread__caption">MEPCO bill, explained line by line</span>
            </Link>
            <nav className="hp-howtoread__list" aria-label="How to read your bill, by company">
              <ul>
                {DISCOS.map((d) => (
                  <li key={d.id}>
                    <Link href={`${billCheckLandingPath(d.id)}/how-to-read`}>
                      How to read your {d.acronym} bill
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      {/* ═══ 2b. TRUST & CLARITY ═══ */}
      <section className="section section--alt" aria-labelledby="trust-strip-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">Where we stand</p>
            <h2 id="trust-strip-title" className="section-title">
              What this tool is, and what it isn&apos;t
            </h2>
            <p className="section-deck">
              Your bill belongs to your distribution company. This site is a shortcut to reading it —
              nothing more, and we would rather say so plainly than imply otherwise.
            </p>
          </div>
          <div className="hp-trust-grid">
            <article className="hp-trust-card">
              <div className="hp-trust-card__icon" aria-hidden><IconCheckCircle size={22} /></div>
              <h3 className="hp-trust-card__title">Nothing is recalculated</h3>
              <p className="hp-trust-card__text">
                The document you see is what PITC returned for your reference number. We do not
                recompute slabs, restate an amount or adjust a due date — if a figure looks wrong,
                it is wrong on the official record and belongs with your DISCO.
              </p>
            </article>
            <article className="hp-trust-card">
              <div className="hp-trust-card__icon" aria-hidden><IconShieldOff size={22} /></div>
              <h3 className="hp-trust-card__title">No account, no gate</h3>
              <p className="hp-trust-card__text">
                No sign-up, no password, no subscription that starts free. A reference number and a
                connection are the whole requirement, on a patchy mobile signal as much as on fibre.
              </p>
            </article>
            <article className="hp-trust-card">
              <div className="hp-trust-card__icon" aria-hidden><IconBook size={22} /></div>
              <h3 className="hp-trust-card__title">Context beside the number</h3>
              <p className="hp-trust-card__text">
                A total on its own explains nothing. FPA, slab boundaries and the payment routes are
                written up here so you can tell an ordinary month from one worth querying.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ═══ 3. FEATURES ═══ */}
      <section className="section" aria-labelledby="features-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">How it works</p>
            <h2 id="features-title" className="section-title">One number in, the real bill out</h2>
            <p className="section-deck">
              No queue at the subdivision office, no waiting for the paper copy that never arrived.
            </p>
          </div>
          <div className="hp-features">
            <article className="hp-feature">
              <div className="hp-feature__img-wrap">
                <Image src={HOME_IMAGES.featureBill} alt="A duplicate bill retrieved by reference number" width={480} height={280} className="hp-feature__img" sizes="(max-width:700px) 100vw, 33vw" loading="lazy" />
              </div>
              <div className="hp-feature__body">
                <div className="hp-feature__icon" aria-hidden><IconDocument size={24} /></div>
                <h3 className="hp-feature__title">The duplicate, in seconds</h3>
                <p className="hp-feature__text">
                  Same line items, same reference, same amount as the printed original. Print it,
                  or save the PDF for a bank, a landlord or your own records.
                </p>
              </div>
            </article>
            <article className="hp-feature">
              <div className="hp-feature__img-wrap">
                <Image src={HOME_IMAGES.featureMobile} alt="Monthly usage compared against slab boundaries" width={480} height={280} className="hp-feature__img" sizes="(max-width:700px) 100vw, 33vw" loading="lazy" />
              </div>
              <div className="hp-feature__body">
                <div className="hp-feature__icon" aria-hidden><IconSmartphone size={24} /></div>
                <h3 className="hp-feature__title">Built for the phone first</h3>
                <p className="hp-feature__text">
                  The bill scales to the screen instead of making you pinch and drag across a
                  desktop-width page. Nothing to install.
                </p>
              </div>
            </article>
            <article className="hp-feature">
              <div className="hp-feature__img-wrap">
                <Image src={HOME_IMAGES.featureSecure} alt="No tracking or advertising scripts on the page" width={480} height={280} className="hp-feature__img" sizes="(max-width:700px) 100vw, 33vw" loading="lazy" />
              </div>
              <div className="hp-feature__body">
                <div className="hp-feature__icon" aria-hidden><IconShieldOff size={24} /></div>
                <h3 className="hp-feature__title">Nobody is watching you read it</h3>
                <p className="hp-feature__text">
                  No advertising network, no analytics script, no tracking cookie. The only outside
                  request a page makes is the one that fetches your bill from PITC.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ═══ 3a. BILL ANATOMY ═══ */}
      {/* The line-by-line breakdown people actually come looking for. Rendered as a two-column
          reference list — a mock bill with callouts would be prettier but would imply we are
          showing *your* figures, which we are not until you run a lookup. */}
      <section className="section section--alt" aria-labelledby="anatomy-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">Reading the bill</p>
            <h2 id="anatomy-title" className="section-title">
              What every line on your bill means
            </h2>
            <p className="section-deck">
              Nine fields explain almost any total. These are the ones worth checking before you
              decide a bill is wrong.
            </p>
          </div>

          <ul className="hp-anatomy">
            {[
              {
                Icon: IconSearch,
                term: "Reference number",
                def: "The 10–14 digit identifier for your meter, printed top-left. It belongs to the connection, not to you, so it survives a change of tenant.",
              },
              {
                Icon: IconMeter,
                term: "Previous & current reading",
                def: "The two meter figures this bill is calculated from. Their difference, times any multiplier, is your units.",
              },
              {
                Icon: IconGauge,
                term: "Units consumed",
                def: "Total kWh for the cycle. This single number decides which slab you land in, so it is the first thing to compare month to month.",
              },
              {
                Icon: IconCoins,
                term: "Tariff & slab category",
                def: "Domestic, commercial, industrial or agricultural — and within domestic, protected or unprotected. It sets the rate applied to every unit.",
              },
              {
                Icon: IconBolt,
                term: "FPA / Fuel Price Adjustment",
                def: "NEPRA's monthly correction for what generation actually cost. It moves independently of your usage and can be a credit.",
              },
              {
                Icon: IconDocument,
                term: "GST, TV fee & surcharges",
                def: "Government levies stacked on the energy charge: sales tax, the PTV fee, the Financing Cost surcharge and TRS where it applies.",
              },
              {
                Icon: IconMeter,
                term: "Meter rent",
                def: "A small fixed charge for the meter hardware. It does not move with consumption — the same figure appears every month.",
              },
              {
                Icon: IconWallet,
                term: "Arrears",
                def: "Anything unpaid from an earlier cycle, carried forward. A sudden jump with flat usage is often this rather than a rate change.",
              },
              {
                Icon: IconHeadset,
                term: "Due date & the after-due amount",
                def: "Two figures, not one. The second includes the Late Payment Surcharge and applies the moment the first date passes.",
              },
            ].map(({ Icon, term, def }) => (
              <li key={term} className="hp-anatomy__item">
                <span className="hp-anatomy__icon" aria-hidden>
                  <Icon size={19} />
                </span>
                <div>
                  <h3 className="hp-anatomy__term">{term}</h3>
                  <p className="hp-anatomy__def">{def}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="hp-anatomy__foot">
            Something here not matching your own bill?{" "}
            <Link href="/help/electricity-problems-solutions">
              Work through the common causes
            </Link>{" "}
            before you queue at the subdivision office.
          </p>
        </div>
      </section>

      {/* ═══ 3a-ii. PAYMENT CHANNELS ═══ */}
      {/* The natural next step after reading the bill. Deliberately framed as "where to go",
          not "pay here" — this site takes no payments and should never look like it does. */}
      <section className="section hp-pay" aria-labelledby="pay-title">
        <div className="section-inner">
          <div className="hp-pay__head">
            <div>
              <p className="eyebrow">Once you have the amount</p>
              <h2 id="pay-title" className="section-title">Where to actually pay it</h2>
              <p className="section-deck">
                We do not take payments — the reference number is all any of these channels needs.
              </p>
            </div>
            <Link href="/pay" className="hp-pay__all">
              Full payment guide
              <IconArrowRight size={16} />
            </Link>
          </div>

          <div className="hp-pay__grid">
            {[
              {
                Icon: IconSmartphone,
                name: "Mobile wallets",
                detail: "JazzCash and Easypaisa, in-app or on *786# from a basic handset.",
              },
              {
                Icon: IconWallet,
                name: "Bank apps",
                detail: "HBL, UBL, Meezan, MCB, Allied and most others carry a bill-payment section.",
              },
              {
                Icon: IconCoins,
                name: "ATM & branch",
                detail: "Bill payment at the ATM menu, or over the counter with cash.",
              },
              {
                Icon: IconBuilding,
                name: "DISCO & post office",
                detail: "Your own subdivision office and many Pakistan Post branches accept payment.",
              },
            ].map(({ Icon, name, detail }) => (
              <article key={name} className="hp-pay__card">
                <span className="hp-pay__icon" aria-hidden><Icon size={20} /></span>
                <h3 className="hp-pay__name">{name}</h3>
                <p className="hp-pay__detail">{detail}</p>
              </article>
            ))}
          </div>

          <p className="hp-pay__note">
            <IconDownload size={15} aria-hidden />
            Keep the transaction ID until the payment shows on next month&apos;s bill — it is the
            only quick proof you have if one goes astray.
          </p>
        </div>
      </section>

      {/* ═══ 3b. RESOURCES STRIP ═══ */}
      <section className="section" aria-labelledby="resources-strip-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">Beyond the checker</p>
            <h2 id="resources-strip-title" className="section-title">
              Tools &amp; answers for every bill cycle
            </h2>
            <p className="section-deck">
              From rough unit estimates to sector context and troubleshooting—pick the next step that
              matches your question.
            </p>
          </div>
          <div className="hp-res-strip">
            <Link href="/cross-subsidy-program" className="hp-res-card">
              <p className="hp-res-card__kicker"><span className="hp-res-card__icon" aria-hidden><IconCoins size={15} /></span>Subsidy</p>
              <h3 className="hp-res-card__title">Cross Subsidy Program</h3>
              <p className="hp-res-card__desc">
                Check eligibility for the protected (lifeline) tariff slab on css.pitc.com.pk and lower your monthly bill — free registration via PITC.
              </p>
            <span className="hp-res-card__go" aria-hidden><IconArrowRight size={16} /></span></Link>
            <Link href="/help/electricity-problems-solutions" className="hp-res-card">
              <p className="hp-res-card__kicker"><span className="hp-res-card__icon" aria-hidden><IconLightbulb size={15} /></span>Help</p>
              <h3 className="hp-res-card__title">Problems &amp; solutions</h3>
              <p className="hp-res-card__desc">
                High bills, load errors, missing reference, FPA—practical steps before you call the DISCO.
              </p>
            <span className="hp-res-card__go" aria-hidden><IconArrowRight size={16} /></span></Link>
            <Link href="/tools/electricity-bill-calculator" className="hp-res-card">
              <p className="hp-res-card__kicker"><span className="hp-res-card__icon" aria-hidden><IconGauge size={15} /></span>Tool</p>
              <h3 className="hp-res-card__title">Bill calculator</h3>
              <p className="hp-res-card__desc">
                Rough PKR estimate from monthly kWh—illustrative slabs, not a substitute for your official
                bill.
              </p>
            <span className="hp-res-card__go" aria-hidden><IconArrowRight size={16} /></span></Link>
            <Link href="/resources/pakistan-electricity-sector" className="hp-res-card">
              <p className="hp-res-card__kicker"><span className="hp-res-card__icon" aria-hidden><IconBook size={15} /></span>Guide</p>
              <h3 className="hp-res-card__title">Power sector primer</h3>
              <p className="hp-res-card__desc">
                Generation, DISCOs, NEPRA, and PITC in plain language—how your bill fits the bigger picture.
              </p>
            <span className="hp-res-card__go" aria-hidden><IconArrowRight size={16} /></span></Link>
            <Link href="/guides/solar" className="hp-res-card">
              <p className="hp-res-card__kicker"><span className="hp-res-card__icon" aria-hidden><IconSun size={15} /></span>Solar</p>
              <h3 className="hp-res-card__title">Solar guides hub</h3>
              <p className="hp-res-card__desc">
                Tariffs, net metering, solar plates (panels), commercial rates, savings, and safety—20+ pages.
              </p>
            <span className="hp-res-card__go" aria-hidden><IconArrowRight size={16} /></span></Link>
            <Link href="/resources/electricity-customer-care" className="hp-res-card">
              <p className="hp-res-card__kicker"><span className="hp-res-card__icon" aria-hidden><IconHeadset size={15} /></span>Reference</p>
              <h3 className="hp-res-card__title">Customer care</h3>
              <p className="hp-res-card__desc">
                Where helplines and complaints live on a real bill—and what belongs to your company, not us.
              </p>
            <span className="hp-res-card__go" aria-hidden><IconArrowRight size={16} /></span></Link>
          </div>
        </div>
      </section>

      {/* ═══ 4. HOW IT WORKS ═══ */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="section-inner">
          <div className="hp-split">
            <div className="hp-split__visual">
              <Image src={HOME_IMAGES.howItWorks} alt="How to check electricity bill" width={560} height={420} className="hp-split__img" sizes="(max-width:860px) 100vw, 46vw" loading="lazy" />
            </div>
            <div>
              <p className="eyebrow">Simple 4 Steps</p>
              <h2 id="how-title" className="section-title">How to Check Your Electricity Bill</h2>
              <ul className="hp-split__steps">
                <li className="hp-split__step">
                  <span className="hp-split__num">1</span>
                  <span className="hp-split__text"><strong>Find your Reference Number</strong> — the 10–14 digit code at the top of your printed bill.</span>
                </li>
                <li className="hp-split__step">
                  <span className="hp-split__num">2</span>
                  <span className="hp-split__text"><strong>Select your DISCO</strong> — choose MEPCO, LESCO, FESCO or any other company.</span>
                </li>
                <li className="hp-split__step">
                  <span className="hp-split__num">3</span>
                  <span className="hp-split__text"><strong>Click &quot;Check Bill&quot;</strong> — your official duplicate bill loads instantly.</span>
                </li>
                <li className="hp-split__step">
                  <span className="hp-split__num">4</span>
                  <span className="hp-split__text"><strong>Print or Save</strong> — download as PDF for bank payments or personal records.</span>
                </li>
              </ul>
              <p style={{ marginTop: "1.5rem" }}>
                <Link href="/blog/how-to-check-electricity-bill-online-pakistan" style={{ fontWeight: 700, color: "var(--accent)" }}>Read the full guide →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 5. ALL COMPANIES (client island — lazy loaded) ═══ */}
      <HomeCompanies />

      {/* ═══ 6. GUIDES ═══ */}
      <section className="section section--alt" aria-labelledby="guides-title">
        <div className="section-inner">
          <div className="section-head">
            <p className="eyebrow">Expert Guides</p>
            <h2 id="guides-title" className="section-title">Bill Guides &amp; Articles</h2>
            <p className="section-deck">Everything you need to understand, manage, and reduce your electricity bills.</p>
          </div>
          <div className="hp-guides-banner">
            <Image src={HOME_IMAGES.guides} alt="Bill guides" width={1200} height={300} className="hp-guides-banner__img" sizes="100vw" loading="lazy" />
          </div>
          <div className="hp-guides-grid">
            {blogPreview.map(post => (
              <article key={post.slug} className="hp-guide">
                <time className="hp-guide__date" dateTime={post.date}>{post.date}</time>
                <h3 className="hp-guide__title"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                <p className="hp-guide__desc">{post.description}</p>
              </article>
            ))}
          </div>
          <p className="hp-guides-more">
            <Link href="/blog">View all guides →</Link>
            {" · "}
            <Link href="/resources">Resources</Link>
            {" · "}
            <Link href="/help/electricity-problems-solutions">Problem solving</Link>
            {" · "}
            <Link href="/tools/electricity-bill-calculator">Bill calculator</Link>
          </p>
        </div>
      </section>

      {/* ═══ 7. FAQ ═══ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" className="section-title">Frequently Asked Questions</h2>
            <p className="section-deck">Quick answers about checking electricity bills in Pakistan.</p>
          </div>
          <div className="hp-faq">
            {HOME_FAQ_ITEMS.map(item => (
              <details key={item.question} className="hp-faq__item">
                <summary className="hp-faq__q">{item.question}</summary>
                <p className="hp-faq__a">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 8. LONG-FORM EXPLAINERS ═══ */}
      {/*
        Previously one undifferentiated column of ten <h2>+<p> pairs. Restructured as alternating
        illustrated rows: each section keeps its own heading (so the page still has a real outline
        for both readers and crawlers) but is paired with a figure that depicts the thing being
        described, and the reading measure is capped instead of running the full container width.
      */}
      <section className="section section--alt hp-explain" aria-labelledby="explain-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">The long version</p>
            <h2 id="explain-title" className="section-title">
              How billing actually works in Pakistan
            </h2>
            <p className="section-deck">
              Ten things worth understanding about the document you just opened — where it comes
              from, what sets the number, and who to go to when it looks wrong.
            </p>
          </div>

          <div className="hp-explain__list">
            {EXPLAINERS.map((s, i) => (
              <article
                key={s.id}
                id={s.id}
                className={`hp-explain__row${i % 2 === 1 ? " hp-explain__row--flip" : ""}`}
              >
                <div className="hp-explain__figure">
                  <Image
                    src={s.art}
                    alt={s.alt}
                    width={1000}
                    height={560}
                    className="hp-explain__img"
                    sizes="(max-width: 900px) 100vw, 46vw"
                    loading="lazy"
                  />
                </div>
                <div className="hp-explain__body">
                  <p className="hp-explain__num">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="hp-explain__title">{s.title}</h3>
                  {s.body}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 9. FULL SITE INDEX ═══ */}
      <HomeSiteIndex />

      {/* ═══ 10. CTA ═══ */}
      <section className="section" style={{ paddingTop: 0, paddingBottom: "3rem" }}>
        <div className="section-inner">
          <div className="hp-cta">
            <Image src={HOME_IMAGES.cta} alt="" fill className="hp-cta__bg" sizes="100vw" loading="lazy" />
            <div className="hp-cta__overlay" />
            <div className="hp-cta__content">
              <h2 className="hp-cta__title">Have your reference number handy?</h2>
              <p className="hp-cta__text">
                That is all it takes. Scroll back up and enter it, or pick your distribution
                company from the list first.
              </p>
              <div className="hp-cta__actions">
                <a href="#bill-search" className="btn btn-white">Open a bill</a>
                <Link href="/blog/how-to-reduce-electricity-bill-pakistan" className="btn btn-ghost" style={{ borderColor: "rgba(250,247,242,.7)", color: "#fff" }}>Bring the bill down</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
