import Image from "next/image";
import Link from "next/link";
import type { Disco } from "@/lib/data/discos";
import { DISCOS, discoLogoUrl } from "@/lib/data/discos";
import { billCheckSegmentForDiscoId } from "@/lib/seo/billCheck";
import { UR, DISCO_URDU_NAMES, DISCO_URDU_REGIONS, DISCO_URDU_SERVICE_AREAS, getUrduDiscoBillCheckFaqs } from "@/lib/content/urduContent";
import { HOME_IMAGES } from "@/lib/content/homeImages";
import { SEO_TOOL_SECTION_IMAGES } from "@/lib/content/seoToolImages";
import { SeoIllustratedCard } from "@/components/seo/SeoIllustratedCard";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { DiscoJsonLd } from "@/components/seo/DiscoJsonLd";
import { IconBuilding, IconCalendar, IconClipboard, IconCoins, IconSmartphone, IconLightbulb } from "@/components/icons/SvgIcon";
import { ReferenceHistoryInput } from "@/components/forms/ReferenceHistoryInput";

export function UrduSeoElectricBillToolPage({
  disco,
  defaultRefno,
}: {
  disco: Disco;
  defaultRefno?: string;
}) {
  const otherDiscos = DISCOS.filter((d) => d.id !== disco.id);
  const urName = DISCO_URDU_NAMES[disco.id] ?? disco.name;
  const urRegions = DISCO_URDU_REGIONS[disco.id] ?? disco.regions;
  const serviceArea = DISCO_URDU_SERVICE_AREAS[disco.id];
  const areaHeadline = serviceArea?.headline ?? `${disco.acronym} پاکستان کے قومی تقسیم فریم ورک کے تحت کام کرتا ہے اور اپنے لائسنس یافتہ علاقے میں رہائشی، تجارتی، زرعی اور صنعتی صارفین کو خدمات فراہم کرتا ہے۔`;
  const areaParagraph = serviceArea?.paragraph ?? `شہروں، فیڈرز اور سب ڈویژنز میں ${disco.acronym} صارفین ماہ بہ ماہ استعمال شدہ یونٹ کا موازنہ کرتے ہیں، FPA تبدیلیوں پر نظر رکھتے ہیں، اور بینکنگ، والٹس اور ریکارڈ رکھنے کے لیے ڈپلیکیٹ PDF استعمال کرتے ہیں۔`;
  const faqs = getUrduDiscoBillCheckFaqs(disco);
  const A = disco.acronym;
  const a = A.toLowerCase();
  const seg = billCheckSegmentForDiscoId(disco.id);
  const billAction = `/ur/${seg}/bill`;

  return (
    <>
      <OrganizationJsonLd />
      <DiscoJsonLd disco={disco} faqs={faqs} faqLang="ur-PK" />

      {/* ═══ HERO ═══ */}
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
            sizes="100vw"
            style={{ pointerEvents: "none" }}
          />
          <div className="hp-hero__inner">
            <div>
              <nav className="breadcrumb" aria-label="بریڈ کرمب" style={{ marginBottom: "1.5rem" }}>
                <ol className="breadcrumb__list" style={{ color: "rgba(255,255,255,.65)" }}>
                  <li><Link href="/ur" style={{ color: "rgba(255,255,255,.85)" }}>{UR.discoBreadcrumbHome}</Link></li>
                  <li aria-current="page" style={{ color: "#fff" }}>{A} بل چیک</li>
                </ol>
              </nav>
              <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginBottom: "1.25rem" }}>
                <div className="company-landing__logo-img" style={{ display: "flex", flexShrink: 0, overflow: "hidden" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={discoLogoUrl(disco.id)} alt={`${A} لوگو`} width={64} height={64} fetchPriority="high" loading="eager" decoding="async" style={{ objectFit: "contain" }} />
                </div>
                <div>
                  <p className="hp-hero__eyebrow" style={{ marginBottom: ".25rem", background: "transparent", padding: 0, border: "none" }}>{UR.discoLandingEyebrow}</p>
                  <h1 id="company-hero-title" className="hp-hero__h1" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", margin: 0 }}>{urName}</h1>
                </div>
              </div>
              <p className="hp-hero__lead" style={{ maxWidth: "600px" }}>
                {(UR.discoLandingLead as unknown as (a: string) => string)(A)}
              </p>
              {urRegions.length > 0 && (
                <p style={{ fontSize: ".85rem", color: "rgba(255,255,255,.7)", marginTop: ".75rem" }}>
                  علاقے: {urRegions.join("، ")}
                </p>
              )}
            </div>
            <div className="hp-search-card" id="company-bill-search">
              <h2 className="hp-search-card__title">{(UR.discoSearchTitle as unknown as (a: string) => string)(A)}</h2>
              <form action={billAction} method="get" target="_blank" rel="noopener">
                <div className="hp-search-card__field">
                  <label className="hp-search-card__label" htmlFor="refno-company">{UR.discoRefLabel}</label>
                  <ReferenceHistoryInput id="refno-company" name="refno" className="hp-search-card__input" placeholder="مثلاً 02 8641 5093 7214" defaultValue={defaultRefno ?? ""} title="10 سے 14 ہندسے" recentLabel="حالیہ ریفرنس نمبرز" clearLabel="ہسٹری صاف کریں" dir="rtl" inputDir="ltr" />
                  <p className="hp-search-card__hint">{UR.discoRefHint}</p>
                </div>
                <button type="submit" className="hp-search-card__submit">{UR.discoViewBill}</button>
              </form>
              <p className="company-landing__aside-note" style={{ color: "var(--text-3)", fontSize: ".82rem", marginTop: "1.5rem", lineHeight: "1.5" }}>
                {UR.discoNote}
              </p>
            </div>
          </div>
        </section>
      </article>

      {/* ═══ SEO CONTENT ═══ */}
      <div className="seo-tool-page">
        <div className="seo-tool-page__inner">

          {/* About */}
          <SeoIllustratedCard title={(UR.discoAboutTitle as unknown as (n: string) => string)(urName)} icon={<IconBuilding size={22} />} imageSrc={SEO_TOOL_SECTION_IMAGES.about} imageAlt={`${A} سروس ایریا اور بجلی تقسیم`}>
            <p className="seo-tool-page__p">{areaHeadline}</p>
            <p className="seo-tool-page__p">{areaParagraph}</p>
            <p className="seo-tool-page__p">
              آپ کے <strong>{A} بجلی بل</strong> تک آن لائن رسائی آپ کے ماہانہ اسٹیٹمنٹ کی فوری بازیافت کے لیے ایک ہموار عمل ہے۔ پاکستان کی بجلی مارکیٹ میں ایک تقسیم کار کمپنی (ڈسکو) کے طور پر، <strong>{urName}</strong> ایسے بل جاری کرتا ہے جو CPPA/NEPRA ٹیرف قوانین، میٹر کرایہ اور وہی PITC ڈپلیکیٹ بل ظاہر کرتے ہیں جو آپ دستی طور پر حاصل کریں گے۔ اپنا <strong>ریفرنس نمبر</strong> (10-14 ہندسے) درج کریں؛ ہمارا فارم سرکاری <strong>PITC</strong> راستے سے لک اپ بھیجتا ہے تاکہ آپ سرکاری <strong>ڈپلیکیٹ بل</strong> دیکھ سکیں۔
            </p>
            <p className="seo-tool-page__p">
              اس صفحے کو کاغذی تاخیر سے بچنے کا شارٹ کٹ سمجھیں: <strong>بقایا</strong>، <strong>بلنگ مہینہ</strong>، <strong>جاری ہونے کی تاریخ</strong>، <strong>یونٹ قیمت</strong> ٹائرز، اور <strong>آخری تاریخ</strong> کی تصدیق کریں، پھر <strong>JazzCash</strong>، <strong>Easypaisa</strong>، بینک ایپس، یا کاؤنٹر بینکنگ کے ذریعے ادا کریں۔
            </p>
          </SeoIllustratedCard>

          {/* Monthly */}
          <SeoIllustratedCard title={(UR.discoMonthlyTitle as unknown as (a: string) => string)(A)} icon={<IconCalendar size={22} />} imageSrc={SEO_TOOL_SECTION_IMAGES.monthly} imageAlt={`${A} بجلی بلوں کے لیے کیلنڈر اور بلنگ مہینے`} imageRight>
            <p className="seo-tool-page__p">
              بہت سے صارفین <strong>مخصوص مہینے</strong> تلاش کرتے ہیں، مثلاً <strong>{a} مارچ بل</strong>، <strong>{a} اپریل بل چیک</strong>، یا <strong>{a} اکتوبر بل</strong>، ادائیگی یا اخراجات فائل کرنے سے پہلے۔ آپ کے پرنٹ شدہ اسٹیٹمنٹ پر <strong>بلنگ مہینہ</strong> دکھایا جاتا ہے؛ یہاں کھولا گیا ڈپلیکیٹ اسی سائیکل سے ملتا ہے جب آپ اپنا <strong>ریفرنس نمبر</strong> درج کرتے ہیں۔
            </p>
            <p className="seo-tool-page__p">
              آپ کو ہمارے فارم میں "مارچ" یا "اکتوبر" ٹائپ کرنے کی ضرورت نہیں: PITC سسٹم آپ کے میٹر سے منسلک <strong>موجودہ بل</strong> واپس کرتا ہے۔ یہ <strong>{a} جنوری بل</strong>، <strong>{a} ستمبر بل</strong>، <strong>{a} نومبر بل چیک</strong>، یا <strong>{a} دسمبر بل</strong> جیسی عام تلاشوں کا احاطہ کرتا ہے۔ سال بھر <strong>{a} بل چیک</strong> کے لیے ایک ریفرنس نمبر کافی ہے۔
            </p>
          </SeoIllustratedCard>

          {/* Anatomy */}
          <SeoIllustratedCard title={(UR.discoAnatomyTitle as unknown as (a: string) => string)(A)} icon={<IconClipboard size={22} />} imageSrc={SEO_TOOL_SECTION_IMAGES.anatomy} imageAlt={`${A} بجلی بل کی لائن آئٹمز پڑھنا`}>
            <p className="seo-tool-page__p">
              آپ کا پرنٹ شدہ <strong>{A} ویب بل</strong> سمجھنا مشکل ہو سکتا ہے۔ اپنے <strong>بجلی ٹیرف</strong> پر قابو رکھنے کے لیے ان اہم ڈیٹا پوائنٹس سے واقفیت حاصل کریں:
            </p>
            <ul className="seo-tool-page__ul">
              <li><strong>ریفرنس نمبر:</strong> آپ کے مخصوص بجلی میٹر کو مختص کیا گیا مستقل 10-14 ہندسوں کا شناختی نمبر۔</li>
              <li><strong>بلنگ مہینہ اور جاری ہونے کی تاریخ:</strong> پچھلی اور موجودہ میٹر ریڈنگز کی عکاسی کرنے والا درست بلنگ سائیکل۔</li>
              <li><strong>استعمال شدہ یونٹ:</strong> آپ کا کل kWh استعمال، جو براہ راست متاثر کرتا ہے کہ آپ کس <strong>سلیب ریٹ</strong> میں آتے ہیں۔</li>
              <li><strong>یونٹ قیمت اور ٹیرف زمرہ:</strong> گھریلو، تجارتی، صنعتی، یا زرعی، ہر ایک مختلف NEPRA نوٹیفائیڈ ریٹ۔</li>
              <li><strong>پیک اوقات / آف پیک:</strong> TOU میٹرنگ کے لیے، توانائی چارجز ٹائم بینڈز میں تقسیم ہو سکتے ہیں۔</li>
              <li><strong>واجب الادا رقم اور آخری تاریخ:</strong> گریس پیریڈ میں حتمی قابل ادائیگی رقم، اور تاخیر ہونے پر <strong>لیٹ پیمنٹ سرچارج (LPS)</strong>۔</li>
              <li><strong>بقایا:</strong> پچھلے بلنگ سائیکل سے آگے لایا گیا کوئی بھی بلا ادائیگی بیلنس۔</li>
            </ul>
            <p className="seo-tool-page__p">
              جب آپ اپنے براؤزر سے <strong>ڈپلیکیٹ PDF ڈاؤن لوڈ</strong> کرتے ہیں تو وہی لائن آئٹم سٹرکچر محفوظ ہوتا ہے: <strong>FPA</strong>، <strong>GST</strong>، <strong>TV فیس</strong>، <strong>میٹر کرایہ</strong>، اور کوئی بھی فنانسنگ سرچارجز۔ یہ اخراجات کے دعوؤں، مکان مالک مصالحت، یا قرض دستاویزات کے لیے مثالی۔
            </p>
          </SeoIllustratedCard>

          {/* Taxes */}
          <SeoIllustratedCard title={(UR.discoTaxTitle as unknown as (a: string) => string)(A)} icon={<IconCoins size={22} />} imageSrc={SEO_TOOL_SECTION_IMAGES.charges} imageAlt={`${A} بجلی بلوں پر ٹیکس اور چارجز`} imageRight>
            <p className="seo-tool-page__p">
              آپ کی بجلی کی بنیادی لاگت NEPRA کے سہ ماہی جائزوں کے مطابق بھاری سبسڈی یا ٹیکس ہوتی ہے۔ آپ کے <strong>{A} بل</strong> پر حتمی قابل ادائیگی رقم میں اکثر حکومت کے مقرر کردہ ٹیکس اور اتار چڑھاؤ والی آپریشنل لیویز شامل ہوتی ہیں:
            </p>
            <ul className="seo-tool-page__ul">
              <li><strong>فیول پرائس ایڈجسٹمنٹ (FPA):</strong> درآمدی ایندھن، تیل اور LNG کی عالمی قیمتوں کی بنیاد پر متحرک چارج۔</li>
              <li><strong>فنانسنگ کاسٹ (F.C.) سرچارج:</strong> قومی قرض کی خدمت کے لیے ہر یونٹ پر اضافی ٹیرف۔</li>
              <li><strong>جنرل سیلز ٹیکس (GST):</strong> آپ کے کل برقی استعمال کی فیصد کی بنیاد پر حساب شدہ معیاری کھپت ٹیکس۔</li>
              <li><strong>TV فیس:</strong> قومی نشریات کی دیکھ بھال کے لیے رہائشی صارفین پر لازمی فلیٹ فیس۔</li>
              <li><strong>سلیب ریٹ لیڈر:</strong> جیسے جیسے استعمال شدہ یونٹ بڑھتے ہیں، معمولی قیمتیں بڑھ سکتی ہیں۔ صرف کل روپے نہیں بلکہ ماہ بہ ماہ kWh دیکھیں۔</li>
            </ul>
            <p className="seo-tool-page__p">
              قومی پالیسی، <strong>NEPRA</strong> فیصلے، اور درآمدی ایندھن پر شرح مبادلہ کے اثرات سب {A} پرنٹ آؤٹ پر نمبروں میں شامل ہوتے ہیں۔ اگر آپ کی <strong>یونٹ کھپت</strong> مستحکم ہے لیکن روپے بدلتے ہیں تو پہلے FPA چیک کریں، پھر تصدیق کریں کہ آیا آپ کا <strong>ٹیرف</strong> زمرہ یا <strong>محفوظ</strong> حیثیت بدلی ہے۔
            </p>
          </SeoIllustratedCard>

          {/* How to pay */}
          <SeoIllustratedCard title={(UR.discoPayTitle as unknown as (a: string) => string)(A)} icon={<IconSmartphone size={22} />} imageSrc={SEO_TOOL_SECTION_IMAGES.payment} imageAlt={`${A} بل موبائل والٹ یا بینک ایپ سے ادا کرنا`}>
            <p className="seo-tool-page__p">
              CheckBills.net پر کامیاب <strong>آن لائن بل چیک</strong> کے بعد، آپ کو لین دین مکمل کرنے کے لیے کاغذی بل کی ضرورت نہیں رہتی۔ ڈیجیٹل <strong>ریفرنس نمبر</strong> ملک کے تقریباً ہر مالیاتی ادارے کے لیے کافی ہے۔
            </p>
            <ul className="seo-tool-page__ul">
              <li><strong>ڈیجیٹل والٹس:</strong> <strong>JazzCash، Easypaisa، NayaPay، اور SadaPay</strong> جیسی ایپس میں مخصوص یوٹیلٹی ادائیگی پورٹلز ہیں۔ بس {A} منتخب کریں اور ہندسے درج کریں۔</li>
              <li><strong>موبائل بینکنگ ایپس:</strong> تمام بڑے تجارتی بینک (HBL, UBL, الائیڈ بینک, میزان بینک, MCB) صفر فیس آن لائن یوٹیلٹی ادائیگیوں کی اجازت دیتے ہیں۔</li>
              <li><strong>1Link / ATM بل ادائیگی:</strong> بہت سے ATMs بجلی یوٹیلٹیز قبول کرتے ہیں۔ اپنا ریفرنس نمبر ساتھ رکھیں۔</li>
              <li><strong>فزیکل کاؤنٹرز اور پوسٹ آفس:</strong> اگر آپ ہاتھ سے رسید ترجیح دیتے ہیں تو ہماری سائٹ سے <strong>ڈپلیکیٹ PDF</strong> پرنٹ کریں اور مجاز کاؤنٹرز پر ادائیگی کریں۔</li>
            </ul>
          </SeoIllustratedCard>

          {/* Reduce bill */}
          <SeoIllustratedCard title={(UR.discoReduceTitle as unknown as (a: string) => string)(A)} icon={<IconLightbulb size={22} />} imageSrc={SEO_TOOL_SECTION_IMAGES.savings} imageAlt={`توانائی کی بچت اور کم ${A} بجلی اخراجات`} imageRight>
            <p className="seo-tool-page__p">
              مسلسل زیادہ {A} چارجز آپ کے گھریلو بجٹ پر بھاری اثر ڈال سکتے ہیں۔ چونکہ ٹیرف بڑھتے سلیب ریٹس کے ذریعے زیادہ استعمال پر جرمانہ عائد کرتا ہے، کارکردگی بچت کی بہترین شکل ہے:
            </p>
            <ul className="seo-tool-page__ul">
              <li><strong>پیک اوقات سے بچیں:</strong> اگر آپ کے پاس TOU ڈیجیٹل سمارٹ میٹر ہے تو <strong>پیک اوقات</strong> (عام طور پر شام 6 سے 10 بجے) میں بھاری بوجھ (AC، استری، واشنگ مشین) چلانے سے بچیں۔</li>
              <li><strong>آف پیک اوقات میں منتقل کریں:</strong> واٹر ہیٹر، لانڈری اور پمپ اکثر <strong>آف پیک اوقات</strong> میں منتقل ہو سکتے ہیں۔</li>
              <li><strong>آلات اپ گریڈ:</strong> DC انورٹر AC اور LED بلب پر منتقل ہوں تاکہ بنیادی kWh استعمال نمایاں طور پر کم ہو۔</li>
              <li><strong>سولر نیٹ میٹرنگ:</strong> سولر PV سسٹم لگانا اور گرین میٹر حاصل کرنا آپ کو دن کا استعمال آفسیٹ کرنے اور {A} گرڈ کو اضافی توانائی برآمد کرنے کی اجازت دے سکتا ہے۔</li>
            </ul>
            <p className="seo-tool-page__p">
              چھوٹی طرز عمل کی تبدیلیاں جمع ہوتی ہیں: کمرے سیل کرنا، AC فلٹرز سروس کرنا، اور آلات باری باری چلانا۔ یہ بلند <strong>سلیب ریٹ</strong> بینڈ میں جانے کے امکانات کم کرتا ہے۔
            </p>
          </SeoIllustratedCard>

          {/* Knowledge base */}
          <section className="seo-tool-kb" aria-labelledby="seo-tool-kb-title">
            <div className="seo-tool-kb__hero">
              <Image src={SEO_TOOL_SECTION_IMAGES.knowledge} alt="" fill className="seo-tool-kb__hero-img" sizes="100vw" loading="lazy" />
              <div className="seo-tool-kb__hero-overlay" />
              <div className="seo-tool-kb__hero-inner">
                <p className="seo-tool-kb__eyebrow">{UR.discoKbEyebrow}</p>
                <h2 id="seo-tool-kb-title" className="seo-tool-kb__title">{(UR.discoKbTitle as unknown as (a: string) => string)(A)}</h2>
                <p className="seo-tool-kb__lead">{UR.discoKbLead}</p>
              </div>
            </div>
            <div className="seo-tool-kb__grid">
              <Link href="/blog" className="seo-tool-kb__tile">
                <span className="seo-tool-kb__tile-label">{UR.discoKbGuides}</span>
                <span className="seo-tool-kb__tile-title">{UR.discoKbGuidesTitle}</span>
                <span className="seo-tool-kb__tile-desc">{UR.discoKbGuidesDesc}</span>
              </Link>
              <Link href="/blog/understanding-electricity-bill-pakistan" className="seo-tool-kb__tile">
                <span className="seo-tool-kb__tile-label">{UR.discoKbDeepDive}</span>
                <span className="seo-tool-kb__tile-title">{UR.discoKbDeepDiveTitle}</span>
                <span className="seo-tool-kb__tile-desc">{UR.discoKbDeepDiveDesc}</span>
              </Link>
              <Link href="/about" className="seo-tool-kb__tile">
                <span className="seo-tool-kb__tile-label">{UR.discoKbAbout}</span>
                <span className="seo-tool-kb__tile-title">{UR.discoKbAboutTitle}</span>
                <span className="seo-tool-kb__tile-desc">{UR.discoKbAboutDesc}</span>
              </Link>
            </div>
            <nav className="seo-tool-kb__discos" aria-label="فوری بل چیک لنکس">
              <Link href={`/ur/${seg}#company-bill-search`} className="seo-tool-kb__disco-link seo-tool-kb__disco-link--accent">
                {(UR.discoKbFormLink as unknown as (a: string) => string)(A)}
              </Link>
              {(["mepco", "lesco", "fesco", "iesco", "pesco", "gepco"] as const).map((id) => {
                const d = DISCOS.find((x) => x.id === id);
                const s = billCheckSegmentForDiscoId(id);
                if (!d || !s) return null;
                return (
                  <Link key={id} href={`/ur/${s}`} className="seo-tool-kb__disco-link">
                    {d.acronym} بل چیک
                  </Link>
                );
              })}
              <Link href="/ur#bill-search" className="seo-tool-kb__disco-link">{UR.discoKbHomeBill}</Link>
            </nav>
          </section>

          {/* FAQ */}
          <article className="seo-tool-page__card seo-tool-page__card--faq-wide">
            <div className="seo-tool-faq-strip">
              <Image src={SEO_TOOL_SECTION_IMAGES.faq} alt="" fill className="seo-tool-faq-strip__img" sizes="100vw" loading="lazy" />
              <div className="seo-tool-faq-strip__overlay" />
              <p className="seo-tool-faq-strip__label">{UR.discoFaqLabel}</p>
              <h2 className="seo-tool-faq-strip__title">{UR.discoFaqTitle}</h2>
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

          {/* Other DISCOs */}
          <section className="seo-tool-other-discos" aria-labelledby="other-discos-title">
            <h2 id="other-discos-title" className="seo-tool-other-discos__title">{UR.discoOtherTitle}</h2>
            <p className="seo-tool-other-discos__lead">
              {UR.discoOtherLead}
              <Link className="seo-tool-page__link" href="/ur#bill-search">{UR.discoOtherHomeLink}</Link>
              ۔
            </p>
            <nav className="seo-tool-other-discos__grid">
              {otherDiscos.map((d) => {
                const s = billCheckSegmentForDiscoId(d.id);
                if (!s) return null;
                return (
                  <Link key={d.id} href={`/ur/${s}`} className="seo-tool-other-discos__link">
                    <span className="seo-tool-other-discos__acronym">{d.acronym}</span>
                    <span className="seo-tool-other-discos__name">{DISCO_URDU_NAMES[d.id] ?? d.name}</span>
                  </Link>
                );
              })}
            </nav>
          </section>
        </div>
      </div>
    </>
  );
}
