import type { Metadata } from "next";
import Link from "next/link";
import { CssQrForm } from "@/components/css/CssQrForm";
import { CrossSubsidyClusterBand } from "@/components/css/CrossSubsidyClusterBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { buildAlternates } from "@/lib/seo/hreflang";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PATH = "/qr-code-cross-subsidy-program";
const PAGE_TITLE =
  "QR Code Cross Subsidy Program — Scan QR & Check Eligibility | PITC Pakistan 2026";
const PAGE_DESC =
  "Use our QR Code Cross Subsidy Program tool to instantly check your PITC eligibility. Scan the QR code on your phone or enter your 14-digit electricity reference number to open css.pitc.com.pk/check-eligibility with your refno pre-filled. Free, instant, and secure.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: PATH, hasUrdu: false }),
  ...publicIndexOgTwitter(PATH, PAGE_TITLE, PAGE_DESC, "website"),
};

const QR_FAQ = [
  {
    question: "What is the QR Code Cross Subsidy Program scan?",
    answer:
      "The QR Code Cross Subsidy Program scan is a tool on CheckBills.net that generates a live QR code pointing to css.pitc.com.pk/check-eligibility. When you enter your 14-digit electricity reference number the QR code updates to include your refno parameter. You can then scan that QR code with any smartphone camera and it takes you directly to the official PITC eligibility check — no copy-paste needed.",
  },
  {
    question: "How does scanning the QR code check my eligibility?",
    answer:
      "The QR code encodes the URL https://css.pitc.com.pk/check-eligibility?refno=<your-reference>. When you scan it with your phone, your mobile browser opens the official PITC portal at exactly the right page with your reference number pre-loaded. PITC then checks your consumer record, six-month average consumption, and connection status — if you qualify, PITC redirects you to the /register page to complete CNIC + OTP verification.",
  },
  {
    question: "Do I need to download an app to scan the QR for Cross Subsidy?",
    answer:
      "No. Any modern Android or iPhone camera app can scan QR codes natively — just open your camera, point it at the QR code on the screen, and tap the notification link that appears. You do not need to install a third-party QR scanner app. Samsung, Huawei, Xiaomi, OPPO, and Google Pixel cameras all support QR scanning out of the box.",
  },
  {
    question: "Is my reference number safe when I use the QR scan tool?",
    answer:
      "Yes. The QR code is generated entirely in your browser using the qrserver.com image API — your reference number is encoded into the image URL and never sent to CheckBills.net servers. The only server that receives and processes your reference number is the official PITC portal at css.pitc.com.pk.",
  },
  {
    question: "What reference number format should I use for the QR scan?",
    answer:
      "Enter 10 to 14 digits — the number printed on the top section of any recent electricity bill. Most DISCOs (MEPCO, LESCO, IESCO, FESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO) print a 14-digit reference. A few SAP-based billing zones print a 10-digit consumer number. Remove spaces, dashes, and slashes before entering.",
  },
  {
    question: "What if the QR scan says my reference is not eligible?",
    answer:
      "If PITC shows an error on css.pitc.com.pk/check-eligibility, it means one of three conditions: (1) your six-month rolling average consumption exceeds the protected slab, (2) you have multiple live connections registered to the same CNIC, or (3) your meter is classified as commercial, industrial, or agricultural rather than domestic. Check your recent bills to confirm your average usage and verify your tariff category with your DISCO helpline.",
  },
];

export default function QrCodeCrossSubsidyPage() {
  return (
    <>
      <PageSeoBlocks
        path={PATH}
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Cross Subsidy Program", path: "/cross-subsidy-program" },
          { name: "QR Code Cross Subsidy", path: PATH },
        ]}
        faq={QR_FAQ}
      />
      <article className="css-page">
        <nav className="css-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/cross-subsidy-program">Cross Subsidy Program</Link>
            </li>
            <li aria-current="page">QR Code Cross Subsidy</li>
          </ol>
        </nav>

        {/* HERO */}
        <section className="css-hero" aria-labelledby="qr-hero-title">
          <div>
            <span className="css-hero__eyebrow">📱 QR Scan · PITC Cross Subsidy Program</span>
            <h1 id="qr-hero-title" className="css-hero__title">
              QR Code Cross Subsidy Program — Scan &amp; Check Eligibility Instantly
            </h1>
            <p className="css-hero__lead">
              Enter your 14-digit electricity reference number below. A QR code is generated live
              in your browser pointing directly to{" "}
              <span className="css-form__mono">css.pitc.com.pk/check-eligibility?refno=</span> with
              your reference pre-filled. Scan the QR with your phone or click{" "}
              <strong>Check Eligibility</strong> to open the official PITC portal in a new tab —
              no copy-paste, no extra steps.
            </p>
            <div className="css-hero__badges">
              <span className="css-hero__badge">📷 Scan on phone</span>
              <span className="css-hero__badge">✓ Official PITC redirect</span>
              <span className="css-hero__badge">✓ Zero data stored</span>
            </div>
          </div>
          <div>
            <CssQrForm showQr />
          </div>
        </section>


        {/* SECTION 1 — What is this tool */}
        <section className="css-section" aria-labelledby="qr-what">
          <h2 id="qr-what">What Is the QR Code Cross Subsidy Program Tool?</h2>
          <p>
            The <strong>QR Code Cross Subsidy Program</strong> tool on CheckBills.net is a
            browser-based reference-number encoder that converts your electricity reference number
            into a scannable QR code pointing directly to the official PITC eligibility check
            endpoint:{" "}
            <span className="css-form__mono">
              https://css.pitc.com.pk/check-eligibility?refno=&lt;your-reference&gt;
            </span>
            .
          </p>
          <p>
            The Government of Pakistan{" "}
            <strong>Cross Subsidy Program (CSS)</strong>, administered by the{" "}
            <strong>Power Information Technology Company (PITC)</strong>, is the national initiative
            that verifies whether a domestic electricity consumer qualifies for the protected
            (lifeline) tariff. To qualify, a consumer typically needs to have maintained a six-month
            average monthly consumption within the protected slab — usually up to 200 units — and
            must hold a single domestic connection registered to their CNIC.
          </p>
          <p>
            Previously, checking eligibility required navigating to the PITC portal, manually
            entering a long reference number, and managing session cookies. This tool simplifies
            that workflow: type the reference number once on our page, and the QR code and redirect
            link are built automatically. On a desktop, click the button. On mobile, point your
            phone camera at the QR code on your computer screen — the QR encodes the full URL
            including the reference number, so your phone opens the PITC eligibility page directly.
          </p>

          <h3>Why does the URL include <span className="css-form__mono">?refno=</span>?</h3>
          <p>
            The official PITC portal at{" "}
            <span className="css-form__mono">css.pitc.com.pk/check-eligibility</span> accepts a{" "}
            <span className="css-form__mono">refno</span> query parameter that pre-fills the
            reference number on the eligibility form. This means that when you scan our QR code or
            click our redirect button, you arrive at the PITC portal with your reference number
            already in the input field — you just click submit to run the eligibility check without
            typing anything on the PITC side.
          </p>
          <p>
            The full URL format is:{" "}
            <span className="css-form__mono">
              https://css.pitc.com.pk/check-eligibility?refno=747648736484
            </span>{" "}
            where <span className="css-form__mono">747648736484</span> is the consumer&apos;s
            actual 12-to-14 digit reference number from their electricity bill.
          </p>
        </section>


        {/* SECTION 2 — How to scan QR */}
        <section className="css-section" aria-labelledby="qr-how-scan">
          <h2 id="qr-how-scan">How to Scan the QR Code for Cross Subsidy Eligibility Check</h2>
          <p>
            Scanning the QR code is the fastest way to check your Cross Subsidy Program
            eligibility, especially when you are using a desktop or laptop and want to continue the
            CNIC + OTP verification step on your mobile phone. Here is the step-by-step process:
          </p>
          <ol className="css-form__aside-steps">
            <li>
              <strong>Open this page on your computer or tablet</strong> — navigate to{" "}
              <span className="css-form__mono">checkbills.net/qr-code-cross-subsidy-program</span>.
            </li>
            <li>
              <strong>Enter your electricity reference number</strong> — type the 10 to 14 digit
              reference number found in the top section of your printed or downloaded electricity
              bill. The label is usually &ldquo;Reference No.&rdquo; or &ldquo;Ref No&rdquo;. Strip
              out spaces and hyphens.
            </li>
            <li>
              <strong>Watch the QR code update</strong> — as you type, the QR code on the right
              refreshes live to encode{" "}
              <span className="css-form__mono">
                https://css.pitc.com.pk/check-eligibility?refno=&lt;your-digits&gt;
              </span>
              . Once the number is 10–14 digits and the QR shows a green tick, the code is ready.
            </li>
            <li>
              <strong>Open your phone camera</strong> — on iPhone, open the built-in Camera app.
              On Android, open Camera and look for the QR/barcode icon; on most Samsung, Xiaomi,
              OPPO, and Huawei devices the camera detects QR codes automatically without switching
              any mode.
            </li>
            <li>
              <strong>Point your phone at the QR code on screen</strong> — hold steady for one to
              two seconds until the focus square appears over the QR code pattern. A notification
              banner or pop-up link will appear at the top of your screen.
            </li>
            <li>
              <strong>Tap the notification link</strong> — your phone browser opens the official
              PITC portal at{" "}
              <span className="css-form__mono">css.pitc.com.pk/check-eligibility</span> with your
              reference already filled in.
            </li>
            <li>
              <strong>Click Check / Submit on the PITC page</strong> — PITC runs the eligibility
              logic. If your meter qualifies, you are redirected to{" "}
              <span className="css-form__mono">/register</span> which shows your consumer name,
              address, and sanctioned load, then asks for CNIC and mobile for OTP.
            </li>
            <li>
              <strong>Complete CNIC + OTP verification on your phone</strong> — since you are
              already on mobile, entering your CNIC and receiving the SMS OTP happens in the same
              browser session — the most seamless registration experience possible.
            </li>
          </ol>

          <h3>QR Scan Cross Subsidy Program — Alternative: Direct Redirect</h3>
          <p>
            If you are already browsing CheckBills.net on your phone, scanning a QR code displayed
            on the same screen is not practical. In that case, simply enter your reference number
            in the form above and tap <strong>Check Eligibility on PITC</strong>. This opens{" "}
            <span className="css-form__mono">css.pitc.com.pk/check-eligibility?refno=&lt;your-reference&gt;</span>{" "}
            in a new browser tab — your reference is pre-filled and you only need to tap Submit on
            the PITC page.
          </p>
          <p>
            Both paths — QR scan and direct redirect — take you to exactly the same official PITC
            endpoint with exactly the same <span className="css-form__mono">refno</span> parameter.
            The QR approach is simply more convenient when you are on a desktop and want to
            complete the CNIC + OTP step on your mobile phone.
          </p>
        </section>

        {/* SECTION 3 — About CSS */}
        <section className="css-section" aria-labelledby="qr-about-css">
          <h2 id="qr-about-css">
            The Cross Subsidy Program: Background, Purpose, and Eligibility Rules
          </h2>
          <p>
            The <strong>Cross Subsidy Program</strong> is a Government of Pakistan policy
            instrument designed to protect low-income domestic electricity consumers from the full
            cost of energy generation and distribution in Pakistan. Pakistan&apos;s electricity
            tariff structure, set by the{" "}
            <strong>National Electric Power Regulatory Authority (NEPRA)</strong>, uses a
            progressive slab system: the more units a household consumes per month, the higher the
            per-unit rate for all units in that billing cycle. Within that structure, consumers
            whose monthly average stays within defined low-usage bands are classified as{" "}
            <strong>Protected Consumers</strong> and receive a concessional per-unit rate that is
            significantly lower than the rate for <strong>Unprotected Consumers</strong>.
          </p>
          <p>
            The subsidy works through a cross-subsidy mechanism: higher-usage households
            effectively pay a premium that funds the below-cost rate given to low-usage households.
            PITC manages the verification and registration of protected consumers across all
            Distribution Companies (DISCOs) in Pakistan, which include MEPCO, LESCO, IESCO, FESCO,
            GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, and HAZECO.
          </p>

          <h3>Who Qualifies for the Cross Subsidy Program in 2026?</h3>
          <p>
            Qualification is based on several criteria verified jointly by PITC and the
            consumer&apos;s DISCO:
          </p>
          <ul>
            <li>
              <strong>Domestic tariff classification</strong> — the meter must be on a domestic
              residential tariff, not commercial, industrial, or agricultural.
            </li>
            <li>
              <strong>Six-month rolling average consumption</strong> — the average monthly
              consumption over the most recent six billing cycles must be within the protected
              band. The thresholds are approximately 100 units per month for the lowest slab and
              200 units per month for the broader protected category, but NEPRA may revise these
              thresholds annually.
            </li>
            <li>
              <strong>Single connection per CNIC household</strong> — a CNIC may not be used to
              register multiple connections under the protected tariff. If the same CNIC is linked
              to two or more active domestic meters, neither may qualify as protected.
            </li>
            <li>
              <strong>Active meter status</strong> — permanently disconnected meters cannot be
              enrolled. Suspended meters may be eligible once restored to active billing.
            </li>
            <li>
              <strong>Owner-occupant or occupant verification</strong> — the registered consumer
              name on the meter does not need to be the same as the CNIC holder registering on
              CSS, but the CNIC holder must be the current occupant of the premises and must have
              a PTA-verified mobile SIM to receive the OTP.
            </li>
          </ul>

          <h3>What Happens After QR Scan Eligibility Check — The Registration Steps</h3>
          <p>
            After scanning the QR code and arriving at{" "}
            <span className="css-form__mono">css.pitc.com.pk/check-eligibility</span>, the PITC
            portal performs an instant back-end lookup using your reference number. Two outcomes
            are possible:
          </p>
          <ul>
            <li>
              <strong>Eligible — redirected to /register</strong>: PITC displays your consumer
              name, the meter address, the sanctioned load (kW), and two input fields for your
              CNIC and a mobile number. Fill in your CNIC (without dashes) and a PTA
              biometric-verified mobile number that can receive SMS, then click Submit. PITC sends
              an OTP via SMS. Enter the OTP within the validity window (usually 3 minutes) to
              complete the registration. You will see a success confirmation screen and receive an
              SMS acknowledgement.
            </li>
            <li>
              <strong>Not eligible — error on homepage</strong>: PITC shows an inline error on the
              check-eligibility page indicating why the reference did not pass the initial lookup.
              Common error messages include &ldquo;reference number not found&rdquo; (wrong
              number format or wrong DISCO), &ldquo;consumption above protected limit&rdquo;
              (six-month average too high), and &ldquo;multiple connections&rdquo; (CNIC-level
              duplicate detected).
            </li>
          </ul>
        </section>


        {/* SECTION 4 — Finding your reference number */}
        <section className="css-section" aria-labelledby="qr-find-ref">
          <h2 id="qr-find-ref">
            Where to Find Your Electricity Reference Number for the QR Scan
          </h2>
          <p>
            The reference number is the most important piece of information you need before using
            the QR Code Cross Subsidy Program tool. It is printed in the top section of every
            electricity bill issued by any DISCO in Pakistan, usually labelled as:
          </p>
          <ul>
            <li>
              <strong>Reference No. / Ref No.</strong> — most DISCOs, prominently displayed near
              the consumer name and address in the bill header.
            </li>
            <li>
              <strong>Consumer Number / Cons. No.</strong> — in some older bill formats, especially
              MEPCO bills from legacy billing zones.
            </li>
            <li>
              <strong>Account Number</strong> — LESCO and a few other DISCOs use this label.
            </li>
          </ul>
          <p>
            The number is 10 to 14 digits long. In most printed bills it is formatted with spaces
            or hyphens — for example, <span className="css-form__mono">09 1516 2084 4234</span> or{" "}
            <span className="css-form__mono">0915-1620-8442-34</span>. When entering the number in
            our QR form, strip all spaces and non-numeric characters — only type the digits. The
            QR tool will validate that you have entered 10–14 digits before generating the active
            QR code.
          </p>
          <p>
            If you do not have a paper bill handy, you can also find your reference number in:
          </p>
          <ul>
            <li>
              The digital bill PDF sent by your DISCO by email (MEPCO, LESCO, and FESCO all offer
              email bills).
            </li>
            <li>
              The MEPCO app, LESCO app, or similar official DISCO mobile applications — the
              reference number is displayed prominently on the account dashboard.
            </li>
            <li>
              The DISCO&apos;s official bill-check website — navigate to CheckBills.net, enter your
              reference on the home page, and the displayed bill will show your reference number in
              the header section.
            </li>
            <li>
              Any text message confirmation from your DISCO following a payment — many DISCOs
              include the reference number in payment confirmation SMSes.
            </li>
          </ul>

          <h3>DISCO-Specific Reference Number Formats</h3>
          <p>
            Different DISCOs use slightly different reference number lengths and formats, but all
            are within the 10–14 digit range accepted by the PITC portal:
          </p>
          <ul>
            <li>
              <strong>MEPCO</strong> (Multan Electric Power Company): 14 digits, e.g.{" "}
              <span className="css-form__mono">09151620844234</span>
            </li>
            <li>
              <strong>LESCO</strong> (Lahore Electric Supply Company): 14 digits
            </li>
            <li>
              <strong>IESCO</strong> (Islamabad Electric Supply Company): 14 digits
            </li>
            <li>
              <strong>FESCO</strong> (Faisalabad Electric Supply Company): 14 digits
            </li>
            <li>
              <strong>GEPCO</strong> (Gujranwala Electric Power Company): 14 digits
            </li>
            <li>
              <strong>PESCO</strong> (Peshawar Electric Supply Company): 14 digits
            </li>
            <li>
              <strong>HESCO</strong> (Hyderabad Electric Supply Company): 14 digits
            </li>
            <li>
              <strong>SEPCO</strong> (Sukkur Electric Power Company): 14 digits
            </li>
            <li>
              <strong>QESCO</strong> (Quetta Electric Supply Company): 14 digits
            </li>
            <li>
              <strong>TESCO / TRIB</strong> (Tribal Areas Electricity Supply Company): 10–14
              digits depending on billing zone
            </li>
            <li>
              <strong>HAZECO</strong> (Hazara Electric Supply Company): 14 digits
            </li>
          </ul>
        </section>

        {/* SECTION 5 — Benefits of QR */}
        <section className="css-section" aria-labelledby="qr-benefits">
          <h2 id="qr-benefits">
            Benefits of Using the QR Code Cross Subsidy Program Tool
          </h2>
          <p>
            The QR Code Cross Subsidy scan tool offers several practical advantages over the
            traditional method of visiting the PITC portal directly and typing in the reference
            number:
          </p>

          <h3>1. Pre-Filled Reference Number — No Re-Typing Errors</h3>
          <p>
            A 14-digit reference number is easy to mistype. By encoding it in a QR code and in the
            redirect URL, the tool eliminates the typing step on the PITC side entirely. The PITC
            portal receives the number exactly as you entered it on CheckBills.net — reducing the
            chance of a &ldquo;reference not found&rdquo; error caused by a transposition mistake.
          </p>

          <h3>2. Seamless Desktop-to-Mobile Handoff</h3>
          <p>
            Many Pakistani electricity consumers access websites on desktop computers at work or in
            shared computer setups, but complete sensitive transactions (CNIC entry, OTP receipt)
            on their personal mobile phones for security. The QR code provides a zero-friction
            handoff: enter the reference number on the desktop, scan the QR with your personal
            phone, and complete the CNIC + OTP step on mobile — all in under 60 seconds.
          </p>

          <h3>3. No Account Required — No Data Stored on CheckBills.net</h3>
          <p>
            Unlike some third-party utility portals, CheckBills.net does not require account
            registration and does not store your reference number, CNIC, or mobile number. The QR
            generation uses a client-side image API; the eligibility check and all personal data
            entry happen entirely on the official PITC portal. CheckBills.net is a navigation aid,
            not a data processor.
          </p>

          <h3>4. Works on All Smartphone Brands Without Additional Apps</h3>
          <p>
            The QR code uses standard QR Code Version 3–5 encoding which is natively supported by
            the camera apps on iPhone (iOS 11+), Samsung Galaxy (One UI 1+), Xiaomi MIUI,
            Huawei EMUI / HarmonyOS, OPPO ColorOS, Vivo Funtouch OS, and stock Android 8+.
            Users do not need to install a third-party QR scanner app — the built-in camera
            handles it.
          </p>

          <h3>5. Live QR Update — See the URL Before You Scan</h3>
          <p>
            The QR code on this page updates as you type. This means you can visually confirm the
            reference number is correct before scanning — the alt text and the URL encoded in the
            QR image both reflect the digits you have entered. If you make a mistake, editing the
            input field instantly regenerates the QR.
          </p>

          <h3>6. Early and Fast Access to the Protected Tariff</h3>
          <p>
            The faster a qualifying household registers on the Cross Subsidy Program, the sooner
            the protected tariff is applied to their billing cycle. Every month a qualifying
            household remains unregistered is a month of higher-than-necessary electricity bills.
            The QR scan tool reduces the friction of the first step — getting to the PITC portal
            with the correct reference — so registration happens faster.
          </p>
        </section>


        {/* SECTION 6 — Cross Subsidy savings */}
        <section className="css-section" aria-labelledby="qr-savings">
          <h2 id="qr-savings">
            How Much Can You Save After Registering Through the QR Code Cross Subsidy Tool?
          </h2>
          <p>
            The financial benefit of Cross Subsidy Program registration depends on your monthly
            consumption level and your current tariff classification. Here is a general overview
            of the savings structure for 2025–26 NEPRA tariffs (exact rates are subject to NEPRA
            quarterly determinations):
          </p>
          <ul>
            <li>
              <strong>0–50 units per month (Protected Slab A)</strong>: The per-unit energy charge
              under the protected tariff is approximately PKR 5–7 per unit, compared to
              approximately PKR 27–35 per unit under the unprotected tariff for the same usage
              level. Fixed charges are typically waived. Total monthly savings for a 30-unit bill
              can exceed <strong>PKR 600–900</strong> depending on applicable taxes and adjustments.
            </li>
            <li>
              <strong>51–100 units per month (Protected Slab B)</strong>: The protected rate
              remains concessional, with total monthly savings commonly in the{" "}
              <strong>PKR 800–1,500</strong> range compared to equivalent unprotected billing.
            </li>
            <li>
              <strong>101–200 units per month (Protected Slab C)</strong>: The savings gap narrows
              somewhat as usage increases, but households in this bracket can still save{" "}
              <strong>PKR 1,000–3,000+ per month</strong> under the protected tariff compared to
              the unprotected commercial-like rates that apply if the household is incorrectly
              classified.
            </li>
          </ul>
          <p>
            These figures include the differential in the Fuel Price Adjustment (FPA), GST
            on energy charges, and the TV License Fee waiver that often applies to protected
            consumers. Total annual savings for a household consuming an average of 120 units per
            month can exceed <strong>PKR 20,000–30,000</strong> per year — a significant benefit
            for low-to-middle income households.
          </p>
          <p>
            To calculate your exact expected savings, use the{" "}
            <Link href="/tools/electricity-bill-calculator">
              Pakistan Electricity Bill Calculator
            </Link>{" "}
            on CheckBills.net, which includes both protected and unprotected tariff modes for
            all DISCOs.
          </p>
        </section>

        {/* SECTION 7 — FAQ */}
        <section className="css-section" aria-labelledby="qr-faq">
          <h2 id="qr-faq">Frequently Asked Questions — QR Code Cross Subsidy Program Scan</h2>
          {QR_FAQ.map((item, i) => (
            <div key={i} className="css-faq-item">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </section>

        {/* SECTION 8 — Troubleshooting */}
        <section className="css-section" aria-labelledby="qr-troubleshoot">
          <h2 id="qr-troubleshoot">Troubleshooting: QR Scan Cross Subsidy Program Issues</h2>

          <h3>QR code not scanning on my phone</h3>
          <p>
            If your phone camera is not detecting the QR code on screen, try the following: (1)
            Increase screen brightness to maximum on your computer or tablet. (2) Move to a
            location with less ambient reflection on the screen. (3) Hold the phone closer — 20 to
            30 cm from the screen is typically optimal. (4) If the built-in camera does not trigger
            a QR detection notification, open Google Lens (available on most Android devices via
            the Google app) and point it at the QR.
          </p>

          <h3>PITC portal shows &ldquo;Session Expired&rdquo; or &ldquo;Page Not Found&rdquo;</h3>
          <p>
            The PITC portal at css.pitc.com.pk occasionally undergoes maintenance windows,
            especially during off-peak hours at night or during public holidays. If you see a
            session or 404 error, wait a few minutes and try the QR scan or direct redirect again.
            If the issue persists, visit{" "}
            <span className="css-form__mono">css.pitc.com.pk</span> directly and check for any
            maintenance announcements on the homepage.
          </p>

          <h3>Reference number accepted on CheckBills.net but rejected on PITC</h3>
          <p>
            CheckBills.net validates only the digit count (10–14 digits). PITC additionally verifies
            that the reference number exists in the consumer master database for a specific DISCO.
            If PITC rejects your reference as &ldquo;not found,&rdquo; confirm you are using the
            reference number from a{" "}
            <strong>current, active</strong> electricity bill, not a historical bill from a
            different address or a meter that has since been reassigned. Also confirm you are
            copying all digits — older MEPCO bills sometimes print the reference with a leading
            zero that is easy to miss.
          </p>

          <h3>OTP not received on mobile after QR scan registration</h3>
          <p>
            The OTP SMS is sent by PITC using the Pakistan SMS gateway. Common causes of OTP
            non-delivery include: (1) the mobile number entered does not match the PTA-registered
            SIM holder name, (2) the SIM has been inactive for more than 30 days and has entered
            SIM park status, (3) the mobile carrier is experiencing delays. In case of non-delivery
            after 5 minutes, use the &ldquo;Resend OTP&rdquo; button on the PITC portal or try
            again with a different verified mobile number.
          </p>

          <h3>The QR code on screen looks blurry</h3>
          <p>
            The QR code image is served as SVG format from the qrserver.com API, which is
            resolution-independent and should render sharply at any screen size. If it appears
            blurry, your browser may be using a low-DPI rendering mode — try zooming in (
            Ctrl + or Cmd +) to make the QR code larger on screen, which makes it easier to scan.
          </p>
        </section>

        {/* SECTION 9 — Related pages */}
        <section className="css-section" aria-labelledby="qr-related">
          <h2 id="qr-related">Related Cross Subsidy Program Resources</h2>
          <p>
            CheckBills.net maintains a full cluster of pages covering every stage of the Cross
            Subsidy Program process. Use the links below to learn more or complete the next step:
          </p>
          <ul>
            <li>
              <Link href="/cross-subsidy-program">
                Cross Subsidy Program — Main guide and reference-number lookup
              </Link>
            </li>
            <li>
              <Link href="/cross-subsidy-program/check-eligibility">
                Check Eligibility — detailed eligibility criteria and form
              </Link>
            </li>
            <li>
              <Link href="/cross-subsidy-program/who-qualifies">
                Who Qualifies — full eligibility rules for 2026
              </Link>
            </li>
            <li>
              <Link href="/cross-subsidy-program/how-to-register">
                How to Register — step-by-step CNIC and OTP registration guide
              </Link>
            </li>
            <li>
              <Link href="/cross-subsidy-program/benefits-and-savings">
                Benefits and Savings — how much the protected tariff saves you
              </Link>
            </li>
            <li>
              <Link href="/tools/electricity-bill-calculator">
                Electricity Bill Calculator — compare protected vs unprotected tariff costs
              </Link>
            </li>
          </ul>
        </section>

        <CrossSubsidyClusterBand currentPath={PATH} />
      </article>
    </>
  );
}
