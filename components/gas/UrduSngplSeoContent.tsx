import Link from "next/link";

/* ─── Urdu FAQ data (exported for FaqJsonLd in route) ─── */
export const SNGPL_FAQ_ITEMS_UR = [
  {
    question: "SNGPL گیس بل آن لائن کیسے چیک کریں؟",
    answer:
      "CheckBills.net پر SNGPL بل چیکر کھولیں، اپنا 11 ہندسوں والا کنزیومر نمبر درج کریں اور 'SNGPL بل چیک کریں' پر کلک کریں۔ سرکاری SNGPL بل ویور آپ کے موجودہ چارجز، آخری تاریخ اور بلنگ ہسٹری دکھائے گا۔",
  },
  {
    question: "SNGPL کنزیومر نمبر کہاں ملے گا؟",
    answer:
      "آپ کا 11 ہندسوں والا کنزیومر نمبر آپ کے SNGPL بل کے اوپری بائیں حصے میں 'Consumer No.' کے عنوان سے درج ہوتا ہے۔ یہ پچھلی ادائیگی کی رسید، SNGPL ایس ایم ایس الرٹس یا SNGPL موبائل ایپ میں بھی دستیاب ہے۔",
  },
  {
    question: "کیا میں SNGPL گیس بل کا ڈپلیکیٹ ڈاؤن لوڈ یا پرنٹ کر سکتا ہوں؟",
    answer:
      "جی ہاں۔ سرکاری SNGPL بل براؤزر میں لوڈ ہونے کے بعد Ctrl+P دبائیں اور 'Save as PDF' منتخب کر کے ڈپلیکیٹ کاپی ڈاؤن لوڈ کریں۔",
  },
  {
    question: "SNGPL گیس بل میں کیا تفصیلات دکھائی جاتی ہیں؟",
    answer:
      "آپ کے SNGPL بل میں موجودہ واجب الادا رقم، آخری تاریخ، بلنگ مدت، کیوبک میٹر میں گیس استعمال، سلیب وائز چارجز، GST، فکسڈ چارجز، بقایا جات، سرچارج اور ادائیگی کی ہسٹری شامل ہوتی ہے۔",
  },
  {
    question: "SNGPL گیس بل ہر مہینے کب جاری ہوتا ہے؟",
    answer:
      "SNGPL ماہانہ بلنگ سائیکل پر گیس بل جاری کرتا ہے۔ بل جاری ہونے کی تاریخ آپ کے علاقے اور میٹر ریڈنگ شیڈول پر منحصر ہے۔ عموماً میٹر ریڈنگ کے 7-10 دن بعد بل جاری ہوتا ہے۔",
  },
  {
    question: "SNGPL بل کی آخری تاریخ اور تاخیر سرچارج کیا ہے؟",
    answer:
      "آخری تاریخ آپ کے بل پر درج ہوتی ہے (عموماً جاری ہونے کے ~20 دن بعد)۔ آخری تاریخ کے بعد ادائیگی پر OGRA منظور شدہ ٹیرف ریگولیشنز کے مطابق سرچارج لگایا جاتا ہے۔",
  },
  {
    question: "SNGPL گیس ٹیرف کا حساب کیسے لگایا جاتا ہے؟",
    answer:
      "SNGPL ایک سلیب بیسڈ ٹیرف سسٹم استعمال کرتا ہے جو OGRA نے مقرر کیا ہے۔ گھریلو صارفین سے ماہانہ استعمال کی بنیاد پر سلیب وائز چارج کیا جاتا ہے۔ زیادہ استعمال آپ کو اونچی ریٹ والی سلیب میں لے جاتا ہے۔",
  },
  {
    question: "SNGPL پاکستان میں کن علاقوں میں خدمات فراہم کرتا ہے؟",
    answer:
      "SNGPL (سوئی ناردرن گیس پائپ لائنز لمیٹڈ) پنجاب، خیبر پختونخوا، اسلام آباد وفاقی دارالحکومت اور آزاد جموں و کشمیر میں گیس فراہم کرتا ہے۔",
  },
  {
    question: "کیا CheckBills.net پر SNGPL بل چیکر مفت ہے؟",
    answer:
      "بالکل۔ CheckBills.net سرکاری SNGPL بل ویور تک مفت رسائی فراہم کرتا ہے۔ کوئی چارجز، سائن اپ یا پوشیدہ فیس نہیں ہے۔",
  },
  {
    question: "اگر SNGPL بل میں غلط ریڈنگ ہو تو کیا کریں؟",
    answer:
      "اگر میٹر ریڈنگ یا چارجز غلط لگیں تو اپنے قریبی SNGPL کسٹمر سروس سینٹر میں بل کی کاپی اور شناختی کارڈ لے کر جائیں۔ SNGPL ہیلپ لائن 1199 پر بھی کال کر سکتے ہیں۔",
  },
];

/* ─── Tariff table data ─── */
const DOMESTIC_SLABS = [
  { slab: "0.5 HCF تک", rate: "کم از کم چارجز", note: "لائف لائن" },
  { slab: "0.5 – 1 HCF", rate: "121 روپے/HCF", note: "کم استعمال" },
  { slab: "1 – 2 HCF", rate: "300 روپے/HCF", note: "معیاری" },
  { slab: "2 – 3 HCF", rate: "553 روپے/HCF", note: "اعتدال پسند" },
  { slab: "3 – 5 HCF", rate: "738 روپے/HCF", note: "اونچی سلیب" },
  { slab: "5 HCF سے اوپر", rate: "1,107 روپے/HCF", note: "زیادہ سے زیادہ" },
];

/* ─── Service areas ─── */
const SERVICE_REGIONS = [
  { region: "پنجاب", cities: "لاہور، راولپنڈی، فیصل آباد، ملتان، گوجرانوالہ، سیالکوٹ، سرگودھا، بہاولپور" },
  { region: "خیبر پختونخوا", cities: "پشاور، ایبٹ آباد، مردان، صوابی، ہری پور، مانسہرہ" },
  { region: "اسلام آباد وفاقی دارالحکومت", cities: "اسلام آباد، تمام سیکٹرز اور زونز" },
  { region: "آزاد جموں و کشمیر", cities: "مظفرآباد، میرپور، راولاکوٹ، بھمبر" },
];

/* ────────────────────────────────────────────────────────────────── */
export function UrduSngplSeoContent() {
  return (
    <div className="seo-tool-page" dir="rtl">
      <div className="seo-tool-page__inner">

        {/* ── 1. SNGPL کیا ہے ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-what-is-ur">
          <h2 id="sngpl-what-is-ur" className="seo-tool-page__h2">1. SNGPL کیا ہے؟</h2>
          <p className="seo-tool-page__p">
            <strong>سوئی ناردرن گیس پائپ لائنز لمیٹڈ (SNGPL)</strong> پاکستان کی سب سے بڑی گیس ڈسٹری بیوشن اور ٹرانسمیشن کمپنی ہے۔
            1963 میں قائم ہونے والی SNGPL <strong>پنجاب، خیبر پختونخوا، اسلام آباد وفاقی دارالحکومت اور آزاد جموں و کشمیر</strong> میں
            70 لاکھ سے زیادہ گھریلو، تجارتی اور صنعتی صارفین کو قدرتی گیس فراہم کرتی ہے۔ اس کا پائپ لائن نیٹ ورک 136,000 کلومیٹر سے زائد ہے۔
          </p>
          <p className="seo-tool-page__p">
            SNGPL پاکستان اسٹاک ایکسچینج (PSX: SNGP) پر لسٹڈ ہے اور <strong>آئل اینڈ گیس ریگولیٹری اتھارٹی (OGRA)</strong> کے
            زیرِ نگرانی کام کرتی ہے۔ اس کا ٹیرف ڈھانچہ، بلنگ سائیکل اور صارف پالیسیاں OGRA کی ہدایات کے تحت ہیں۔
          </p>
        </section>

        {/* ── 2. SNGPL گیس بل آن لائن کیسے چیک کریں ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-how-to-ur">
          <h2 id="sngpl-how-to-ur" className="seo-tool-page__h2">2. SNGPL گیس بل آن لائن چیک کرنے کا طریقہ</h2>
          <p className="seo-tool-page__p">
            <strong>SNGPL گیس بل آن لائن</strong> چیک کرنا 60 سیکنڈ سے بھی کم وقت لیتا ہے۔ ان مراحل پر عمل کریں:
          </p>
          <ol className="seo-tool-page__ol">
            <li><strong>کنزیومر نمبر تلاش کریں</strong> — اپنے SNGPL گیس بل کے اوپری حصے پر درج 11 ہندسوں والا نمبر دیکھیں۔</li>
            <li><strong>SNGPL بل چیکر کھولیں</strong> — اس صفحے کے اوپر فارم پر جائیں (یا <a href="#sngpl-bill-search-ur">یہاں کلک کریں</a>)۔</li>
            <li><strong>کنزیومر نمبر درج کریں</strong> — تمام 11 ہندسے ان پٹ فیلڈ میں ٹائپ یا پیسٹ کریں۔</li>
            <li><strong>&ldquo;SNGPL بل چیک کریں&rdquo; پر کلک کریں</strong> — سسٹم آپ کی درخواست سرکاری SNGPL بلنگ پورٹل کو بھیجے گا۔</li>
            <li><strong>بل کی تفصیلات دیکھیں</strong> — موجودہ چارجز، آخری تاریخ، بلنگ مدت، بقایا جات اور سلیب بریک ڈاؤن ظاہر ہوگا۔</li>
            <li><strong>ڈاؤن لوڈ یا پرنٹ کریں</strong> — Ctrl+P دبا کر PDF میں محفوظ کریں یا پرنٹ حاصل کریں۔</li>
          </ol>
          <p className="seo-tool-page__p" style={{ marginTop: ".75rem" }}>
            <strong>ٹپ:</strong> ہر بلنگ سائیکل میں فوری رسائی کے لیے اس صفحے کو بک مارک کریں۔
          </p>
        </section>

        {/* ── 3. اپنا SNGPL گیس بل سمجھیں ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-understand-ur">
          <h2 id="sngpl-understand-ur" className="seo-tool-page__h2">3. اپنا SNGPL گیس بل سمجھیں</h2>
          <p className="seo-tool-page__p">
            ایک عام <strong>SNGPL گیس بل</strong> میں کئی اہم حصے ہوتے ہیں۔ ہر حصے کا مطلب جاننا آپ کو چارجز کی تصدیق میں مدد کرتا ہے:
          </p>
          <ul className="seo-tool-page__ul">
            <li><strong>کنزیومر نمبر اور نام</strong> — آپ کی منفرد 11 ہندسوں کی شناخت اور رجسٹرڈ نام/پتہ۔</li>
            <li><strong>بلنگ مدت</strong> — موجودہ بلنگ سائیکل کی شروع اور آخری تاریخ (عموماً ایک مہینہ)۔</li>
            <li><strong>میٹر ریڈنگ (پچھلی اور موجودہ)</strong> — کیوبک میٹر (m³) میں ریڈنگز جو آپ کا استعمال طے کرتی ہیں۔</li>
            <li><strong>استعمال (HCF)</strong> — ہیکٹو کیوبک فیٹ میں استعمال شدہ گیس۔ یہ سلیب وائز چارجز کی بنیاد ہے۔</li>
            <li><strong>سلیب وائز چارجز</strong> — OGRA منظور شدہ ٹیرف کے مطابق استعمال کی سلیبوں کے حساب سے گیس لاگت۔</li>
            <li><strong>GST (جنرل سیلز ٹیکس)</strong> — حکومتی ضوابط کے مطابق گیس چارجز پر ٹیکس۔</li>
            <li><strong>فکسڈ / میٹر کرایہ</strong> — استعمال سے قطع نظر ماہانہ میٹر دیکھ بھال کی فیس۔</li>
            <li><strong>بقایا جات اور سرچارج</strong> — پچھلے مہینوں کا بقایا بیلنس اور تاخیر جرمانہ۔</li>
            <li><strong>کل واجب الادا رقم اور آخری تاریخ</strong> — حتمی قابل ادائیگی رقم اور سرچارج سے بچنے کی آخری تاریخ۔</li>
            <li><strong>ادائیگی کی ہسٹری</strong> — حالیہ ادائیگیوں کا ریکارڈ جس میں رقم اور تاریخ شامل ہے۔</li>
          </ul>
        </section>

        {/* ── 4. SNGPL کنزیومر نمبر ── */}
        {/* Heading id must not collide with the consumer-number input's id in
            UrduSngplLanding, whose <label htmlFor> otherwise resolves to this h2. */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-consumer-heading-ur">
          <h2 id="sngpl-consumer-heading-ur" className="seo-tool-page__h2">4. SNGPL کنزیومر نمبر — یہ کیا ہے اور کہاں ملے گا</h2>
          <p className="seo-tool-page__p">
            <strong>SNGPL کنزیومر نمبر</strong> ایک <strong>11 ہندسوں والا منفرد شناختی نمبر</strong> ہے جو ہر رجسٹرڈ گیس کنکشن کو دیا جاتا ہے۔
            SNGPL بلنگ سسٹم اسی نمبر سے آپ کے اکاؤنٹ کی تفصیلات حاصل کرتا ہے۔
          </p>
          <p className="seo-tool-page__p"><strong>کنزیومر نمبر کہاں ملے گا:</strong></p>
          <ul className="seo-tool-page__ul">
            <li>آپ کے SNGPL گیس بل کے <strong>اوپری بائیں کونے</strong> پر۔</li>
            <li><strong>SNGPL ایس ایم ایس الرٹس</strong> میں جو آپ کے رجسٹرڈ موبائل نمبر پر آتے ہیں۔</li>
            <li><strong>SNGPL موبائل ایپ</strong> میں آپ کے پروفائل یا کنکشن ڈیٹیلز کے تحت۔</li>
            <li>کسی بھی <strong>پچھلی ادائیگی رسید</strong> پر بینک یا آن لائن پورٹل سے۔</li>
            <li>اپنے <strong>قریبی SNGPL کسٹمر سروس سینٹر</strong> سے شناختی کارڈ کے ساتھ۔</li>
          </ul>
          <p className="seo-tool-page__p" style={{ marginTop: ".5rem" }}>
            <strong>اہم:</strong> تمام 11 ہندسے درج کریں بشمول شروع کے صفر۔ مثلاً اگر نمبر <code>00112345678</code> ہے تو بالکل ایسے ہی درج کریں۔
          </p>
        </section>

        {/* ── 5. SNGPL گیس ٹیرف اور سلیب ریٹس ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-tariff-ur">
          <h2 id="sngpl-tariff-ur" className="seo-tool-page__h2">5. SNGPL گیس ٹیرف اور سلیب ریٹس (گھریلو)</h2>
          <p className="seo-tool-page__p">
            SNGPL گھریلو صارفین کے لیے <strong>بڑھتی ہوئی سلیب بیسڈ ٹیرف</strong> استعمال کرتا ہے جو OGRA نے منظور کی ہے۔
            ماہانہ گیس استعمال بڑھنے سے فی یونٹ ریٹ بھی بڑھتا ہے:
          </p>
          <div style={{ overflowX: "auto" }}>
            <table className="seo-tool-page__table" style={{ width: "100%", borderCollapse: "collapse", marginTop: ".75rem" }}>
              <thead>
                <tr style={{ background: "var(--bg-2, #f5f5f5)", textAlign: "right" }}>
                  <th style={{ padding: ".6rem .75rem", borderBottom: "2px solid var(--border, #ddd)" }}>ماہانہ استعمال</th>
                  <th style={{ padding: ".6rem .75rem", borderBottom: "2px solid var(--border, #ddd)" }}>ریٹ</th>
                  <th style={{ padding: ".6rem .75rem", borderBottom: "2px solid var(--border, #ddd)" }}>زمرہ</th>
                </tr>
              </thead>
              <tbody>
                {DOMESTIC_SLABS.map((s) => (
                  <tr key={s.slab}>
                    <td style={{ padding: ".55rem .75rem", borderBottom: "1px solid var(--border, #eee)" }}>{s.slab}</td>
                    <td style={{ padding: ".55rem .75rem", borderBottom: "1px solid var(--border, #eee)" }}>{s.rate}</td>
                    <td style={{ padding: ".55rem .75rem", borderBottom: "1px solid var(--border, #eee)" }}>{s.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="seo-tool-page__p" style={{ fontSize: ".85rem", color: "var(--text-3)", marginTop: ".75rem" }}>
            * ریٹس عارضی ہیں اور OGRA نوٹیفکیشن سے تبدیل ہو سکتے ہیں۔ GST اور فکسڈ چارجز علیحدہ لاگو ہوتے ہیں۔
          </p>
        </section>

        {/* ── 6. SNGPL سروس ایریاز ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-areas-ur">
          <h2 id="sngpl-areas-ur" className="seo-tool-page__h2">6. SNGPL سروس ایریاز اور کوریج ریجنز</h2>
          <p className="seo-tool-page__p">
            SNGPL پاکستان کے شمالی نصف حصے میں پائپ گیس فراہم کرتا ہے۔ اگر آپ ان علاقوں میں رہتے ہیں تو آپ کا بل SNGPL کا ہے:
          </p>
          <div style={{ overflowX: "auto" }}>
            <table className="seo-tool-page__table" style={{ width: "100%", borderCollapse: "collapse", marginTop: ".75rem" }}>
              <thead>
                <tr style={{ background: "var(--bg-2, #f5f5f5)", textAlign: "right" }}>
                  <th style={{ padding: ".6rem .75rem", borderBottom: "2px solid var(--border, #ddd)" }}>صوبہ / ریجن</th>
                  <th style={{ padding: ".6rem .75rem", borderBottom: "2px solid var(--border, #ddd)" }}>بڑے شہر</th>
                </tr>
              </thead>
              <tbody>
                {SERVICE_REGIONS.map((r) => (
                  <tr key={r.region}>
                    <td style={{ padding: ".55rem .75rem", borderBottom: "1px solid var(--border, #eee)", fontWeight: 600 }}>{r.region}</td>
                    <td style={{ padding: ".55rem .75rem", borderBottom: "1px solid var(--border, #eee)" }}>{r.cities}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="seo-tool-page__p" style={{ marginTop: ".75rem" }}>
            جنوبی پاکستان (سندھ اور بلوچستان) کے لیے گیس فراہم کنندہ <strong>SSGC (سوئی سدرن گیس کمپنی)</strong> ہے۔
          </p>
        </section>

        {/* ── 7. SNGPL بل ادائیگی کے طریقے ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-payment-ur">
          <h2 id="sngpl-payment-ur" className="seo-tool-page__h2">7. SNGPL بل ادائیگی کے طریقے</h2>
          <p className="seo-tool-page__p">
            SNGPL آپ کا گیس بل وقت پر ادا کرنے کے کئی آسان طریقے پیش کرتا ہے:
          </p>
          <ul className="seo-tool-page__ul">
            <li><strong>بینک برانچ</strong> — HBL, MCB, UBL, NBP وغیرہ کی کسی بھی مخصوص کاؤنٹر سے بل کاپی کے ساتھ ادائیگی کریں۔</li>
            <li><strong>آن لائن بینکنگ</strong> — اپنے بینک کی انٹرنیٹ بینکنگ یا موبائل ایپ سے &ldquo;یوٹیلٹی بلز&rdquo; &gt; &ldquo;SNGPL&rdquo; میں ادائیگی کریں۔</li>
            <li><strong>موبائل والٹس</strong> — JazzCash، Easypaisa یا SadaPay سے اپنا کنزیومر نمبر درج کر کے ادائیگی کریں۔</li>
            <li><strong>ATM بل ادائیگی</strong> — بہت سے ATM یوٹیلٹی بل مینو سے گیس بل ادائیگی کی سہولت دیتے ہیں۔</li>
            <li><strong>SNGPL موبائل ایپ</strong> — سرکاری SNGPL ایپ ڈاؤن لوڈ کریں اور ایک ٹیپ سے بل ادا کریں۔</li>
            <li><strong>پوسٹ آفس</strong> — پاکستان پوسٹ کے بہت سے دفاتر SNGPL گیس بل قبول کرتے ہیں۔</li>
          </ul>
          <p className="seo-tool-page__p" style={{ marginTop: ".5rem" }}>
            <strong>ٹپ:</strong> آٹو ڈیبٹ یا ادائیگی ریمائنڈر سیٹ کریں تاکہ آخری تاریخ کبھی نہ چوکیں اور سرچارج سے بچیں۔
          </p>
        </section>

        {/* ── 8. SNGPL بل کے عام مسائل اور حل ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-issues-ur">
          <h2 id="sngpl-issues-ur" className="seo-tool-page__h2">8. SNGPL بل کے عام مسائل اور ان کا حل</h2>
          <p className="seo-tool-page__p">
            گیس بلنگ مسائل عام ہیں۔ یہ ہیں سب سے زیادہ پیش آنے والے SNGPL بل مسائل اور ان کے حل:
          </p>
          <ul className="seo-tool-page__ul">
            <li>
              <strong>اندازے کا بل / میٹر ریڈنگ نہیں</strong> — اگر میٹر ریڈر آپ کے میٹر تک نہ پہنچ سکا تو اندازے کا بل بنتا ہے۔
              اصل ریڈنگ پر مبنی نظرثانی شدہ بل کے لیے اپنے علاقے کے SNGPL دفتر سے رابطہ کریں۔
            </li>
            <li>
              <strong>غیر معمولی طور پر زیادہ بل</strong> — گیس لیک، خراب میٹر یا اندازے کی غلطی ہو سکتی ہے۔
              SNGPL سے میٹر ٹیسٹ کی درخواست کریں۔ گیزر اور چولہے کی پائلٹ فلیمز بھی چیک کریں۔
            </li>
            <li>
              <strong>بل نہیں ملا</strong> — یہ آن لائن چیکر استعمال کریں۔ SNGPL کے ساتھ اپنا موبائل نمبر رجسٹر کریں تاکہ SMS الرٹ ملیں۔
            </li>
            <li>
              <strong>غلط کنزیومر نام/پتہ</strong> — شناختی کارڈ اور ملکیت کے کاغذات لے کر SNGPL کسٹمر سروس سینٹر جائیں۔
            </li>
            <li>
              <strong>ڈپلیکیٹ ادائیگی نظر آ رہی ہے</strong> — بینک رسیدیں محفوظ رکھیں۔ اگر ادائیگی نہ دکھے تو ٹرانزیکشن پروف کے ساتھ SNGPL ہیلپ لائن <strong>1199</strong> پر شکایت درج کریں۔
            </li>
            <li>
              <strong>ناجائز سرچارج</strong> — اگر وقت پر ادائیگی کے باوجود سرچارج لگا تو ادائیگی رسید SNGPL دفتر یا شکایت پورٹل پر جمع کرائیں۔
            </li>
          </ul>
        </section>

        {/* ── 9. SNGPL گیس بل کم کرنے کے طریقے ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-save-ur">
          <h2 id="sngpl-save-ur" className="seo-tool-page__h2">9. SNGPL گیس بل کم کرنے کے مؤثر طریقے</h2>
          <p className="seo-tool-page__p">
            گیس کی قیمتیں مسلسل بڑھ رہی ہیں۔ ماہانہ SNGPL گیس بل کم کرنے کے عملی طریقے:
          </p>
          <ol className="seo-tool-page__ol">
            <li><strong>انرجی ایفیشنٹ گیزر استعمال کریں</strong> — فوری گیزر ٹینک والے گیزر سے کم گیس خرچ کرتے ہیں۔ سولر واٹر ہیٹنگ پر غور کریں۔</li>
            <li><strong>گیس لیک فوراً ٹھیک کروائیں</strong> — چھوٹے لیک بھی مسلسل گیس ضائع کرتے ہیں اور بل بڑھاتے ہیں۔</li>
            <li><strong>گیزر کا استعمال محدود رکھیں</strong> — صرف ضرورت کے وقت چلائیں، سارا دن نہ چھوڑیں۔</li>
            <li><strong>مؤثر طریقے سے کھانا پکائیں</strong> — پریشر ککر استعمال کریں، برتنوں پر ڈھکنا رکھیں، دالیں بھگو کر پکائیں۔</li>
            <li><strong>سردیوں میں گھر کو انسولیٹ کریں</strong> — کھڑکیوں کی مناسب سیلنگ اور پردے گیس ہیٹر کی ضرورت کم کرتے ہیں۔</li>
            <li><strong>میٹر باقاعدگی سے چیک کریں</strong> — بلوں کے درمیان اپنی میٹر ریڈنگ مانیٹر کریں۔</li>
            <li><strong>نچلی سلیبوں میں رہیں</strong> — ماہانہ استعمال 2 HCF سے کم رکھیں تاکہ سستی سلیبوں میں رہیں۔</li>
            <li><strong>متبادل استعمال کریں</strong> — پانی ابالنے کے لیے الیکٹرک کیتلی اور گرم کرنے کے لیے مائیکروویو استعمال کریں۔</li>
          </ol>
        </section>

        {/* ── 10. اکثر پوچھے جانے والے سوالات ── */}
        <section className="seo-tool-page__card seo-tool-page__card--faq-wide" aria-labelledby="sngpl-faq-ur">
          <h2 id="sngpl-faq-ur" className="seo-tool-page__h2" style={{ padding: "1.25rem 1.5rem 0" }}>
            10. اکثر پوچھے جانے والے سوالات — SNGPL گیس بل
          </h2>
          <div className="seo-tool-page__faq-list">
            {SNGPL_FAQ_ITEMS_UR.map((faq) => (
              <details key={faq.question} className="seo-tool-page__faq-item">
                <summary className="seo-tool-page__faq-q">{faq.question}</summary>
                <p className="seo-tool-page__faq-a">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── CTA / interlink band ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-cta-ur" style={{ textAlign: "center" }}>
          <h2 id="sngpl-cta-ur" className="seo-tool-page__h2">ابھی اپنا SNGPL گیس بل چیک کریں</h2>
          <p className="seo-tool-page__p">
            اوپر فارم میں اپنا 11 ہندسوں والا کنزیومر نمبر درج کریں اور فوری طور پر سرکاری SNGPL ڈپلیکیٹ گیس بل دیکھیں۔
          </p>
          <nav aria-label="متعلقہ صفحات" style={{ display: "flex", flexWrap: "wrap", gap: ".65rem", justifyContent: "center", marginTop: "1rem" }}>
            <Link href="/ur/gas-bill-online" className="seo-tool-other-discos__link" style={{ padding: ".65rem 1rem" }}>گیس بل آن لائن</Link>
            <Link href="/ur" className="seo-tool-other-discos__link" style={{ padding: ".65rem 1rem" }}>بجلی بل چیک</Link>
          </nav>
        </section>

      </div>
    </div>
  );
}
