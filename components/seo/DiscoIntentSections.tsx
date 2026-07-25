import Link from "next/link";
import type { Disco } from "@/lib/data/discos";
import { getDiscoServiceArea } from "@/lib/data/discoServiceAreas";

/**
 * Extra H2 sections on each DISCO landing page, added to cover search intents the page had no
 * heading for. Each one is here because of measured demand in Search Console on checkbills.pk,
 * not a guess:
 *
 *   - identifier variants (14-digit, customer ID, serial, CNIC, name) ..... ~665k impressions
 *   - duplicate / print / download / PDF .................................. ~779k impressions
 *   - city-level phrasing ("… lesco lahore", "… mepco multan") ............ ~509k impressions
 *   - Urdu and transliterated phrasing ("bijli ka bill online check") ..... ~431k impressions
 *   - official portal names ("www.mepco.com.pk bill check online") ........ ~99k impressions
 *   - previous month / old bill / paid-or-not ............................. ~75k impressions
 *
 * Several of these are questions whose honest answer is "no" — you cannot look a bill up by CNIC,
 * and PITC does not expose an archive of past months. Saying so directly is the point: those
 * searches currently land on pages that dodge the question, and a page that answers it plainly is
 * the one worth ranking.
 */
export function DiscoIntentSections({ disco }: { disco: Disco }) {
  const A = disco.acronym;
  const area = getDiscoServiceArea(disco.id);
  const cities = disco.regions.slice(0, 6);
  const cityList = cities.join(", ");
  const others = disco.regions.length > 6 ? disco.regions.length - 6 : 0;

  return (
    <>
      {/* ── Identifier variants ─────────────────────────────────────────── */}
      <section className="disco-intent" aria-labelledby={`${disco.id}-identifiers`}>
        <h2 id={`${disco.id}-identifiers`} className="disco-intent__h2">
          {A} bill check by reference number, customer ID or meter number
        </h2>
        <p className="disco-intent__p">
          The <strong>{A} reference number</strong>{" "}
          is the only identifier the lookup needs. It runs
          10 to 14 digits and sits at the top of every printed bill under &ldquo;Reference No.&rdquo;
          Older bills across some regions show a shorter <strong>consumer number</strong> or{" "}
          <strong>customer ID</strong> beside it — where that is printed, it is the same account and
          works the same way. Search results often call this the{" "}
          <strong>{A} online bill check 14-digit</strong> field; 14 digits is simply the longest
          format in use, not a requirement, so do not pad a shorter number with zeros.
        </p>
        <p className="disco-intent__p">Some things people expect to work, and what actually happens:</p>
        <ul className="disco-intent__ul">
          <li>
            <strong>By reference number</strong> — works. This is the supported route and the one
            this page uses.
          </li>
          <li>
            <strong>By customer ID or serial number</strong> — works when that figure is printed on
            your bill, because on most {A} bills it is the same number in a different label.
          </li>
          <li>
            <strong>By CNIC</strong> — not possible, here or anywhere. PITC keeps no index from
            national identity number to meter, so no site can offer it honestly. If a page claims
            otherwise it is guessing.
          </li>
          <li>
            <strong>By name or address</strong> — same answer, and for the same reason. Names are
            not unique and are not indexed.
          </li>
          <li>
            <strong>By meter number</strong> — the number stamped on the meter body is not the
            reference number and will not return a bill.
          </li>
        </ul>
        <p className="disco-intent__p">
          If every old bill is gone, {A} customer service can read the reference back to you once
          they have verified the account, and it also appears in {A} billing SMS alerts and in the
          payment receipts held by JazzCash, Easypaisa or your bank. Because the number belongs to
          the meter rather than to you, a receipt from several years ago is still valid.
        </p>
      </section>

      {/* ── Duplicate, print, PDF ───────────────────────────────────────── */}
      <section className="disco-intent" aria-labelledby={`${disco.id}-duplicate`}>
        <h2 id={`${disco.id}-duplicate`} className="disco-intent__h2">
          Download, print or save your {A} duplicate bill as PDF
        </h2>
        <p className="disco-intent__p">
          A <strong>{A} duplicate bill</strong> is not a copy or a re-creation — it is the same
          document PITC generated, carrying the same reference, the same line items and the same
          payable amount as the sheet that was delivered to your door. That is why banks and
          landlords accept it.
        </p>
        <p className="disco-intent__p">
          Once the bill is on screen, open your browser&rsquo;s print dialog —{" "}
          <strong>Ctrl</strong>+<strong>P</strong> on a computer, or the share/print item in the
          menu on a phone. Choosing <strong>Save as PDF</strong>{" "}
          instead of a printer gives you a
          file identical to the printed output, which is what you want for a bank branch, a tenancy
          file, an employer&rsquo;s expense claim, or simply your own records. Do it each month
          while the bill is current: PITC does not keep an archive you can come back to.
        </p>
      </section>

      {/* ── City-level coverage ─────────────────────────────────────────── */}
      <section className="disco-intent" aria-labelledby={`${disco.id}-cities`}>
        <h2 id={`${disco.id}-cities`} className="disco-intent__h2">
          {A} bill check in {cities.slice(0, 3).join(", ")} and across the {A} region
        </h2>
        <p className="disco-intent__p">
          {disco.name} bills {cityList}
          {others > 0 ? ` and ${others} further districts` : ""} from one central system, so the
          lookup is identical wherever you are inside the territory. A{" "}
          <strong>{A} bill check in {cities[0]}</strong> and one in{" "}
          {cities[1] ?? cities[0]} use the same form, the same reference format and the same source
          — there is no separate city portal to find, and no city-specific number to enter.
        </p>
        {area?.paragraph ? <p className="disco-intent__p">{area.paragraph}</p> : null}
        <p className="disco-intent__p">
          What does vary by area is the subdivision office you would visit in person for a metering
          fault or a disputed reading. Those are listed in the{" "}
          <Link className="disco-intent__link" href={`/offices/${disco.id}`}>
            {A} office directory
          </Link>
          , alongside the regional helplines.
        </p>
      </section>

      {/* ── Previous / old bills ────────────────────────────────────────── */}
      <section className="disco-intent" aria-labelledby={`${disco.id}-previous`}>
        <h2 id={`${disco.id}-previous`} className="disco-intent__h2">
          {A} previous month bill, old bill history and checking whether a bill is paid
        </h2>
        <p className="disco-intent__p">
          This is worth stating plainly, because a lot of pages avoid it: the PITC lookup returns
          the <strong>current billing cycle</strong>{" "}
          for your meter. There is no public archive of
          previous months to page back through, so &ldquo;
          <strong>{A} previous bill check online</strong>&rdquo; and &ldquo;{A} old bill
          history&rdquo; cannot be answered by any third-party tool, including this one.
        </p>
        <p className="disco-intent__p">
          What you can do instead: save the PDF every month so you build your own history; read the
          arrears line on the current bill, which reflects anything unpaid from earlier cycles; and
          for a formal record going further back, request a ledger statement from your {A}{" "}
          subdivision office, which does hold it.
        </p>
        <p className="disco-intent__p">
          To check whether a payment landed, look at the current bill rather than the old one. A
          payment made against the previous cycle shows up as a cleared balance with no arrears
          carried forward. Until the next cycle is generated, your transaction ID from JazzCash,
          Easypaisa or your bank is the proof — keep it.
        </p>
      </section>

      {/* ── Official portal ─────────────────────────────────────────────── */}
      <section className="disco-intent" aria-labelledby={`${disco.id}-official`}>
        <h2 id={`${disco.id}-official`} className="disco-intent__h2">
          The official {A} website and how this page relates to it
        </h2>
        <p className="disco-intent__p">
          {disco.name} maintains its own corporate site, and bills for every distribution company
          are generated centrally by <strong>PITC</strong> at <code>bill.pitc.com.pk</code>. This
          page is not either of those. It is an independent front end that sends your reference
          number to that same PITC system and shows you exactly what comes back, unaltered.
        </p>
        <p className="disco-intent__p">
          So there is no difference in the bill itself — the amount, the due date and the FPA line
          are identical whichever route you take. The difference is only in getting there: no
          navigation through a corporate site, and a form built for a phone screen. Anything that
          touches your <em>account</em> rather than your bill — a metering fault, a disputed
          reading, a new connection, a name change — has to go through {A} directly, and the{" "}
          <Link className="disco-intent__link" href={`/complaints/${disco.id}`}>
            {A} complaint routes and helplines
          </Link>{" "}
          are listed here.
        </p>
      </section>

      {/* ── Urdu / transliterated phrasing ──────────────────────────────── */}
      <section className="disco-intent disco-intent--ur" aria-labelledby={`${disco.id}-urdu`}>
        <h2 id={`${disco.id}-urdu`} className="disco-intent__h2">
          {A} bijli ka bill online check — بجلی کا بل چیک کریں
        </h2>
        <p className="disco-intent__p">
          <strong>Bijli ka bill</strong> is simply the everyday Urdu for an electricity bill, and{" "}
          <strong>{A} bijli bill check</strong> is the same task described above: enter the
          reference number from the printed bill and the duplicate opens. Nothing changes but the
          wording of the search.
        </p>
        <p className="disco-intent__p" lang="ur" dir="rtl">
          اپنے پرانے بل پر لکھا ہوا ۱۰ تا ۱۴ ہندسوں کا ریفرنس نمبر درج کریں اور {A} کا ڈپلیکیٹ بل
          فوراً کھل جائے گا۔ کوئی اکاؤنٹ یا فیس درکار نہیں۔
        </p>
        <p className="disco-intent__p">
          The whole site is available in Urdu if that is easier to read —{" "}
          <Link className="disco-intent__link" href="/ur" hrefLang="ur">
            اردو میں بل چیک کریں
          </Link>
          .
        </p>
      </section>

      {/* ── Sibling companies ───────────────────────────────────────────── */}
      <section className="disco-intent" aria-labelledby={`${disco.id}-notyours`}>
        <h2 id={`${disco.id}-notyours`} className="disco-intent__h2">
          Not a {A} customer? Find the right company first
        </h2>
        <p className="disco-intent__p">
          Entering a reference number on the wrong company&rsquo;s page returns nothing, which
          looks like a broken tool but is usually just a mismatch. Your distribution company is
          fixed by where the meter is, and the name is printed at the top of the bill. If you are in{" "}
          {cities[0]} or nearby you are almost certainly on the right page; otherwise pick from{" "}
          <Link className="disco-intent__link" href="/#companies">
            the full list of companies
          </Link>{" "}
          — and note that Karachi is served by K-Electric, which runs a separate billing system that
          no PITC-based lookup can reach.
        </p>
      </section>
    </>
  );
}
