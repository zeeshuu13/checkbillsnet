"use client";

import Image from "next/image";
import Link from "next/link";
import { IconChevronDown } from "@/components/icons/SvgIcon";
import { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DISCOS, type Disco, discoLogoUrl } from "@/lib/data/discos";
import { UR, DISCO_URDU_NAMES, URDU_FAQ_ITEMS, URDU_BLOG_PREVIEW } from "@/lib/content/urduContent";
import { HOME_IMAGES } from "@/lib/content/homeImages";
import { billCheckSegmentForDiscoId } from "@/lib/seo/billCheck";
import { IconCheck, IconShield, IconBook, IconDocument, IconSmartphone, IconLock } from "@/components/icons/SvgIcon";
import { ReferenceHistoryInput } from "@/components/forms/ReferenceHistoryInput";
import { AppInstallPopup } from "./AppInstallPopup";
import { AdSenseSlot } from "@/components/ads/AdSenseSlot";

function digitsOnly(s: string) { return s.replace(/\D/g, ""); }
function refOk(ref: string) { return ref.length >= 10 && ref.length <= 14; }

const QUICK_DISCOS = ["mepco", "lesco", "fesco", "iesco", "pesco", "gepco", "hesco", "qesco"] as const;

export function UrduHomePage() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [selectedId, setSelectedId] = useState("mepco");
  const [gridFilter, setGridFilter] = useState("");
  const [err, setErr] = useState("");

  const ref = digitsOnly(value);
  const selectedDisco = useMemo(() => DISCOS.find(d => d.id === selectedId) ?? DISCOS[0], [selectedId]);

  const filteredDiscos = useMemo(() => {
    const q = gridFilter.trim().toLowerCase();
    if (!q) return DISCOS;
    return DISCOS.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.acronym.toLowerCase().includes(q) ||
      (DISCO_URDU_NAMES[d.id] ?? "").includes(q)
    );
  }, [gridFilter]);

  const goTo = (disco: Disco) => {
    setErr("");
    const seg = billCheckSegmentForDiscoId(disco.id);
    if (!seg) return;
    if (refOk(ref)) {
      window.open(`/ur/${seg}/bill?refno=${encodeURIComponent(ref)}`, "_blank", "noopener");
    } else {
      router.push(`/ur/${seg}`);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (ref && (ref.length < 10 || ref.length > 14)) {
      setErr(UR.refRequired);
      return;
    }
    const seg = billCheckSegmentForDiscoId(selectedDisco.id);
    if (!seg) return;
    if (refOk(ref)) {
      window.open(`/ur/${seg}/bill?refno=${encodeURIComponent(ref)}`, "_blank", "noopener");
    } else {
      router.push(`/ur/${seg}`);
    }
  };

  return (
    <div>
      <AppInstallPopup />
      {/* ═══ 1. HERO ═══ */}
      <section className="hp-hero" aria-labelledby="hero-h1">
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
          <div>
            <p className="hp-hero__eyebrow">{UR.eyebrow}</p>
            <h1 id="hero-h1" className="hp-hero__h1">
              {UR.heroH1Line1} {UR.heroH1Line2}
            </h1>
            <p className="hp-hero__lead">{UR.heroSubtitle}</p>
            <ul className="hp-hero__badges" aria-label="فوائد">
              <li className="hp-hero__badge">✓ سرکاری PITC ڈیٹا</li>
              <li className="hp-hero__badge">✓ 100% مفت</li>
              <li className="hp-hero__badge">✓ موبائل فرینڈلی</li>
              <li className="hp-hero__badge">✓ اکاؤنٹ کی ضرورت نہیں</li>
            </ul>
          </div>

          <div className="hp-search-card" id="bill-search">
            <h2 className="hp-search-card__title">ابھی بل چیک کریں</h2>
            <form onSubmit={onSubmit}>
              <div className="hp-search-card__field">
                <label className="hp-search-card__label" htmlFor="refno">ریفرنس نمبر</label>
                <ReferenceHistoryInput
                  id="refno" className="hp-search-card__input"
                  placeholder={UR.refPlaceholder}
                  value={value}
                  onValueChange={(nextValue) => { setValue(nextValue); setErr(""); }}
                  recentLabel="حالیہ ریفرنس نمبرز"
                  clearLabel="ہسٹری صاف کریں"
                  dir="rtl"
                  inputDir="ltr"
                />
                <p className="hp-search-card__hint">آپ کے پرنٹ شدہ بل کے اوپر لکھا ہے</p>
              </div>
              <div className="hp-search-card__field">
                <label className="hp-search-card__label" htmlFor="disco-btn">تقسیم کار کمپنی</label>
                <UrduDiscoSelect selectedId={selectedId} onChange={setSelectedId} />
              </div>
              {err && <p className="hp-search-card__error">{err}</p>}
              <button type="submit" className="hp-search-card__submit">{UR.checkBillBtn}</button>
            </form>
          </div>
        </div>
      </section>

      {/* ═══ STATS STRIP ═══ */}
      <div className="hp-stats">
        <div className="hp-stats__inner">
          <div className="hp-stats__grid">
            <div className="hp-stats__item">
              <span className="hp-stats__num">11</span>
              <span className="hp-stats__label">{UR.statDiscos}</span>
            </div>
            <div className="hp-stats__item">
              <span className="hp-stats__num">{UR.statFree}</span>
              <span className="hp-stats__label">{UR.statFreeSub}</span>
            </div>
            <div className="hp-stats__item">
              <span className="hp-stats__num">{UR.statInstant}</span>
              <span className="hp-stats__label">{UR.statInstantSub}</span>
            </div>
            <div className="hp-stats__item">
              <span className="hp-stats__num">0</span>
              <span className="hp-stats__label">{UR.statZeroSub}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ 2. QUICK PILLS ═══ */}
      <div className="hp-pills">
        <div className="hp-pills__inner">
          <div className="hp-pills__row">
            {QUICK_DISCOS.map(id => {
              const d = DISCOS.find(x => x.id === id);
              const seg = billCheckSegmentForDiscoId(id);
              if (!d || !seg) return null;
              return <Link key={id} href={`/ur/${seg}`} className="hp-pill">{d.acronym} {UR.pillSuffix}</Link>;
            })}
          </div>
        </div>
      </div>

      {/* ═══ 2b. TRUST & CLARITY ═══ */}
      <section className="section section--alt" aria-labelledby="trust-strip-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">{UR.trustEyebrow}</p>
            <h2 id="trust-strip-title" className="section-title">{UR.trustTitle}</h2>
            <p className="section-deck">{UR.trustDeck}</p>
          </div>
          <div className="hp-trust-grid">
            <article className="hp-trust-card">
              <div className="hp-trust-card__icon" aria-hidden><IconCheck size={22} /></div>
              <h3 className="hp-trust-card__title">{UR.trustCard1Title}</h3>
              <p className="hp-trust-card__text">{UR.trustCard1Text}</p>
            </article>
            <article className="hp-trust-card">
              <div className="hp-trust-card__icon" aria-hidden><IconShield size={22} /></div>
              <h3 className="hp-trust-card__title">{UR.trustCard2Title}</h3>
              <p className="hp-trust-card__text">{UR.trustCard2Text}</p>
            </article>
            <article className="hp-trust-card">
              <div className="hp-trust-card__icon" aria-hidden><IconBook size={22} /></div>
              <h3 className="hp-trust-card__title">{UR.trustCard3Title}</h3>
              <p className="hp-trust-card__text">{UR.trustCard3Text}</p>
            </article>
          </div>
        </div>
      </section>
      <AdSenseSlot slot="3337003876" />

      {/* ═══ 3. FEATURES ═══ */}
      <section className="section" aria-labelledby="features-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">{UR.featEyebrow}</p>
            <h2 id="features-title" className="section-title">{UR.featTitle}</h2>
            <p className="section-deck">{UR.featDeck}</p>
          </div>
          <div className="hp-features">
            <article className="hp-feature">
              <div className="hp-feature__img-wrap">
                <Image src={HOME_IMAGES.featureBill} alt={UR.feat1Title} width={480} height={280} className="hp-feature__img" sizes="(max-width:700px) 100vw, 33vw" loading="lazy" />
              </div>
              <div className="hp-feature__body">
                <div className="hp-feature__icon"><IconDocument size={22} /></div>
                <h3 className="hp-feature__title">{UR.feat1Title}</h3>
                <p className="hp-feature__text">{UR.feat1Text}</p>
              </div>
            </article>
            <article className="hp-feature">
              <div className="hp-feature__img-wrap">
                <Image src={HOME_IMAGES.featureMobile} alt={UR.feat2Title} width={480} height={280} className="hp-feature__img" sizes="(max-width:700px) 100vw, 33vw" loading="lazy" />
              </div>
              <div className="hp-feature__body">
                <div className="hp-feature__icon"><IconSmartphone size={22} /></div>
                <h3 className="hp-feature__title">{UR.feat2Title}</h3>
                <p className="hp-feature__text">{UR.feat2Text}</p>
              </div>
            </article>
            <article className="hp-feature">
              <div className="hp-feature__img-wrap">
                <Image src={HOME_IMAGES.featureSecure} alt={UR.feat3Title} width={480} height={280} className="hp-feature__img" sizes="(max-width:700px) 100vw, 33vw" loading="lazy" />
              </div>
              <div className="hp-feature__body">
                <div className="hp-feature__icon"><IconLock size={22} /></div>
                <h3 className="hp-feature__title">{UR.feat3Title}</h3>
                <p className="hp-feature__text">{UR.feat3Text}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ═══ 3b. RESOURCES STRIP ═══ */}
      <section className="section" aria-labelledby="resources-strip-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">{UR.resEyebrow}</p>
            <h2 id="resources-strip-title" className="section-title">{UR.resTitle}</h2>
            <p className="section-deck">{UR.resDeck}</p>
          </div>
          <div className="hp-res-strip">
            <Link href="/help/electricity-problems-solutions" className="hp-res-card">
              <p className="hp-res-card__kicker">مدد</p>
              <h3 className="hp-res-card__title">{UR.resHelp}</h3>
              <p className="hp-res-card__desc">{UR.resHelpDesc}</p>
            </Link>
            <Link href="/tools/electricity-bill-calculator" className="hp-res-card">
              <p className="hp-res-card__kicker">ٹول</p>
              <h3 className="hp-res-card__title">{UR.resCalc}</h3>
              <p className="hp-res-card__desc">{UR.resCalcDesc}</p>
            </Link>
            <Link href="/resources/pakistan-electricity-sector" className="hp-res-card">
              <p className="hp-res-card__kicker">گائیڈ</p>
              <h3 className="hp-res-card__title">{UR.resSector}</h3>
              <p className="hp-res-card__desc">{UR.resSectorDesc}</p>
            </Link>
            <Link href="/guides/solar" className="hp-res-card">
              <p className="hp-res-card__kicker">سولر</p>
              <h3 className="hp-res-card__title">{UR.resSolar}</h3>
              <p className="hp-res-card__desc">{UR.resSolarDesc}</p>
            </Link>
            <Link href="/resources/electricity-customer-care" className="hp-res-card">
              <p className="hp-res-card__kicker">حوالہ</p>
              <h3 className="hp-res-card__title">{UR.resCare}</h3>
              <p className="hp-res-card__desc">{UR.resCareDesc}</p>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 4. HOW IT WORKS ═══ */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="section-inner">
          <div className="hp-split">
            <div className="hp-split__visual">
              <Image src={HOME_IMAGES.howItWorks} alt="بجلی بل چیک کرنے کا طریقہ" width={560} height={420} className="hp-split__img" sizes="(max-width:860px) 100vw, 46vw" loading="lazy" />
            </div>
            <div>
              <p className="eyebrow">{UR.howEyebrow}</p>
              <h2 id="how-title" className="section-title">{UR.howTitle}</h2>
              <ul className="hp-split__steps">
                <li className="hp-split__step">
                  <span className="hp-split__num">1</span>
                  <span className="hp-split__text"><strong>{UR.howStep1Title}</strong> - {UR.howStep1Text}</span>
                </li>
                <li className="hp-split__step">
                  <span className="hp-split__num">2</span>
                  <span className="hp-split__text"><strong>{UR.howStep2Title}</strong> - {UR.howStep2Text}</span>
                </li>
                <li className="hp-split__step">
                  <span className="hp-split__num">3</span>
                  <span className="hp-split__text"><strong>{UR.howStep3Title}</strong> - {UR.howStep3Text}</span>
                </li>
                <li className="hp-split__step">
                  <span className="hp-split__num">4</span>
                  <span className="hp-split__text"><strong>{UR.howStep4Title}</strong> - {UR.howStep4Text}</span>
                </li>
              </ul>
              <p style={{ marginTop: "1.5rem" }}>
                <Link href="/blog/how-to-check-electricity-bill-online-pakistan" style={{ fontWeight: 700, color: "var(--accent)" }}>{UR.howGuideLink}</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
      <AdSenseSlot slot="5591632121" format="inArticle" />

      {/* ═══ 5. ALL COMPANIES ═══ */}
      <section className="section" id="companies" aria-labelledby="companies-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">{UR.companiesEyebrow}</p>
            <h2 id="companies-title" className="section-title">{UR.companiesTitle}</h2>
            <p className="section-deck">{UR.companiesDeck}</p>
          </div>
          <div className="hp-filter">
            <label htmlFor="disco-filter" className="visually-hidden">کمپنیاں فلٹر کریں</label>
            <input id="disco-filter" type="search" className="hp-filter__input"
              placeholder={`🔍  ${UR.companiesFilter}`}
              value={gridFilter} onChange={e => setGridFilter(e.target.value)} />
          </div>
          <div className="hp-companies">
            {filteredDiscos.map(disco => (
              <UrduCompanyCard key={disco.id} disco={disco} selected={selectedId === disco.id}
                onSelect={() => setSelectedId(disco.id)} onCheckBill={() => goTo(disco)} />
            ))}
          </div>
          {filteredDiscos.length === 0 && <p style={{ textAlign: "center", color: "var(--text-3)", marginTop: "2rem" }}>{UR.companiesNoMatch}</p>}
        </div>
      </section>

      {/* ═══ 6. GUIDES ═══ */}
      <section className="section section--alt" aria-labelledby="guides-title">
        <div className="section-inner">
          <div className="section-head">
            <p className="eyebrow">{UR.guidesEyebrow}</p>
            <h2 id="guides-title" className="section-title">{UR.guidesTitle}</h2>
            <p className="section-deck">{UR.guidesDeck}</p>
          </div>
          <div className="hp-guides-banner">
            <Image src={HOME_IMAGES.guides} alt="بل گائیڈز" width={1200} height={300} className="hp-guides-banner__img" sizes="100vw" loading="lazy" />
          </div>
          <div className="hp-guides-grid">
            {URDU_BLOG_PREVIEW.map(post => (
              <article key={post.slug} className="hp-guide">
                <time className="hp-guide__date" dateTime={post.date}>{post.date}</time>
                <h3 className="hp-guide__title"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                <p className="hp-guide__desc">{post.description}</p>
              </article>
            ))}
          </div>
          <p className="hp-guides-more">
            <Link href="/blog">{UR.guidesMore}</Link>
            {" · "}
            <Link href="/resources">{UR.guidesResources}</Link>
            {" · "}
            <Link href="/help/electricity-problems-solutions">{UR.guidesProblemSolving}</Link>
            {" · "}
            <Link href="/tools/electricity-bill-calculator">{UR.guidesCalc}</Link>
          </p>
        </div>
      </section>

      {/* ═══ 7. FAQ ═══ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">{UR.faqEyebrow}</p>
            <h2 id="faq-title" className="section-title">{UR.faqTitle}</h2>
            <p className="section-deck">{UR.faqDeck}</p>
          </div>
          <div className="hp-faq">
            {URDU_FAQ_ITEMS.map(item => (
              <details key={item.question} className="hp-faq__item">
                <summary className="hp-faq__q">{item.question}</summary>
                <p className="hp-faq__a">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 8. SEO TEXT ═══ */}
      <section className="section section--alt">
        <div className="section-inner">
          <div className="hp-seo-text">
            <h2>پاکستان میں واپڈا بجلی بل آن لائن چیک کرنے کا بہترین پلیٹ فارم</h2>
            <p>CheckBills.net میں خوش آمدید، آپ کا <strong>واپڈا بجلی بل</strong> محفوظ طریقے سے آن لائن دیکھنے کا سب سے قابل اعتماد پلیٹ فارم۔ ہم براہ راست مرکزی <strong>PITC (پاور انفارمیشن ٹیکنالوجی کمپنی)</strong> پورٹل سے جڑتے ہیں، اس بات کو یقینی بناتے ہوئے کہ ہمارے سسٹم پر تیار ہونے والا ہر بل ایک مستند، 100% سرکاری <strong>ڈپلیکیٹ بل</strong> ہے۔ چاہے آپ رہائشی صارف ہوں، صنعتی کمپلیکس، کمرشل پلازہ، یا زرعی ٹیوب ویل مالک - ہمارا سسٹم آپ کے تازہ ترین <strong>بجلی ٹیرف</strong>، بقایا جات، <strong>فیول پرائس ایڈجسٹمنٹ (FPA)</strong>، اور <strong>آخری تاریخ</strong> تک فوری رسائی فراہم کرتا ہے۔</p>

            <h2>ریفرنس نمبر سے ڈپلیکیٹ بل کیسے ڈاؤن لوڈ کریں</h2>
            <p>اب کوریئر کا انتظار یا مقامی سب ڈویژن آفس جانے کے دن گزر گئے۔ ہمارے <strong>آن لائن بل چیک</strong> سسٹم کو صرف ایک معلومات درکار ہے: آپ کا 14 ہندسوں کا <strong>ریفرنس نمبر</strong> (یا منتخب علاقوں کے لیے نیا 10 ہندسوں کا <strong>کنزیومر نمبر</strong>)۔ رجسٹریشن، اکاؤنٹ بنانے، یا پاسورڈ یاد رکھنے کی ضرورت نہیں۔ بس اپنا ریفرنس نمبر درج کریں اور فوری طور پر <strong>ڈپلیکیٹ PDF ڈاؤن لوڈ</strong> کریں۔ پھر اسے کسی بھی بینک (HBL, UBL, میزان, الائیڈ)، پوسٹ آفس، یا <strong>JazzCash، Easypaisa، NayaPay، SadaPay</strong> جیسے ای والٹس سے ادائیگی کے لیے پرنٹ کریں۔</p>

            <h2>NEPRA ٹیرف، سلیب ریٹ اور پیک اوقات</h2>
            <p>پاکستان میں بجلی کی لاگت <strong>NEPRA (نیشنل الیکٹرک پاور ریگولیٹری اتھارٹی)</strong> کے تحت ہے۔ آپ کا ماہانہ بل محض فلیٹ ریٹ نہیں ہے؛ یہ <strong>سلیب ریٹ</strong> کی بنیاد پر تقسیم ہوتا ہے جہاں فی یونٹ لاگت آپ کے کل <strong>استعمال شدہ یونٹ</strong> کے مطابق بڑھتی ہے۔ مزید برآں، ٹائم آف یوز (TOU) ڈیجیٹل سمارٹ میٹر والے صارفین کو <strong>پیک اوقات</strong> (عام طور پر شام 6 سے 10 بجے) میں مختلف چارج کیا جاتا ہے۔ ان میٹرکس کو سمجھنا - سرکاری <strong>سبسڈیز</strong>، دیر سے ادائیگی سرچارج، میٹر کرایہ، اور سہ ماہی ٹیرف ایڈجسٹمنٹ سمیت - آپ کے ماہانہ اخراجات کم کرنے کے لیے ضروری ہے۔</p>

            <h2>تمام پاکستان ڈسکوز سپورٹ</h2>
            <p>ہمارا انفراسٹرکچر تمام 11 صوبائی اور علاقائی تقسیم کار کمپنیوں (ڈسکوز) پر محیط ہے۔ پنجاب کے لیے <strong>MEPCO (ملتان، بہاولپور، ڈیرہ غازی خان)</strong>، <strong>LESCO (لاہور، قصور، اوکاڑہ)</strong>، <strong>FESCO (فیصل آباد، سرگودھا، جھنگ)</strong>، <strong>GEPCO (گوجرانوالہ، سیالکوٹ، گجرات)</strong>، اور <strong>IESCO (اسلام آباد، راولپنڈی، اٹک)</strong>۔ خیبر پختونخوا میں <strong>PESCO (پشاور، مردان، سوات)</strong>، <strong>HAZECO (ہزارہ)</strong>، اور <strong>TESCO (قبائلی علاقے)</strong>۔ سندھ میں <strong>HESCO (حیدرآباد، نواب شاہ)</strong> اور <strong>SEPCO (سکھر، لاڑکانہ)</strong>۔ بلوچستان کے صارفین <strong>QESCO (کوئٹہ، گوادر، سبی)</strong> کے لیے ہمارا ٹول استعمال کرتے ہیں۔</p>

            <h2>ٹیکس کی تفصیل: FPA، FCA، GST اور TV فیس</h2>
            <p>جب آپ اپنا ڈپلیکیٹ بل دیکھتے ہیں تو بنیادی یونٹ لاگت کے علاوہ کئی اضافی چارجز نظر آتے ہیں۔ سب سے متغیر <strong>FPA (فیول پرائس ایڈجسٹمنٹ)</strong> ہے جو عالمی ایندھن کی قیمتوں کی عکاسی کرتا ہے۔ اس کے علاوہ <strong>TV فیس</strong>، <strong>جنرل سیلز ٹیکس (GST)</strong>، فنانسنگ کاسٹ سرچارج، اور کمرشل/صنعتی صارفین کے لیے انکم ٹیکس بھی شامل ہے۔ CheckBills.net آپ کو میٹر ریڈنگ، ایشو ڈیٹ، بلنگ مہینہ اور تمام ٹیکس کی مکمل تفصیل دکھاتا ہے۔</p>
          </div>
        </div>
      </section>

      {/* ═══ 9. CTA ═══ */}
      <section className="section" style={{ paddingTop: 0, paddingBottom: "3rem" }}>
        <div className="section-inner">
          <div className="hp-cta">
            <Image src={HOME_IMAGES.cta} alt="" fill className="hp-cta__bg" sizes="100vw" loading="lazy" />
            <div className="hp-cta__overlay" />
            <div className="hp-cta__content">
              <h2 className="hp-cta__title">{UR.ctaTitle}</h2>
              <p className="hp-cta__text">{UR.ctaText}</p>
              <div className="hp-cta__actions">
                <a href="#bill-search" className="btn btn-white">{UR.ctaBtnPrimary}</a>
                <Link href="/blog/how-to-reduce-electricity-bill-pakistan" className="btn btn-ghost" style={{ borderColor: "rgba(255,255,255,.7)", color: "#fff" }}>{UR.ctaBtnSecondary}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ── Urdu DISCO Select Dropdown ── */
function UrduDiscoSelect({ selectedId, onChange }: { selectedId: string; onChange: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const disco = DISCOS.find((d) => d.id === selectedId) ?? DISCOS[0];
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      const el = rootRef.current;
      const t = e.target;
      if (!el || !(t instanceof Node)) return;
      if (!el.contains(t)) setOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="disco-select" ref={rootRef}>
      <button
        type="button" id="disco-btn" className="disco-select__btn"
        aria-haspopup="listbox" aria-expanded={open}
        aria-controls={open ? "disco-listbox" : undefined}
        onClick={(e) => { e.stopPropagation(); setOpen(v => !v); }}
      >
        <UrduDiscoLogo id={disco.id} acronym={disco.acronym} />
        <span className="disco-select__label">
          {disco.acronym} - {DISCO_URDU_NAMES[disco.id] ?? disco.name}
        </span>
        <IconChevronDown size={17} className="disco-select__arrow" />
      </button>
      {open && (
        <ul id="disco-listbox" className="disco-select__dropdown" role="listbox">
          {DISCOS.map((d) => (
            <li
              key={d.id} id={`disco-opt-${d.id}`} role="option"
              aria-selected={d.id === selectedId}
              className={`disco-select__option${d.id === selectedId ? " disco-select__option--selected" : ""}`}
              onClick={(e) => { e.stopPropagation(); onChange(d.id); setOpen(false); }}
            >
              <UrduDiscoLogo id={d.id} acronym={d.acronym} />
              <span className="disco-select__option-text">
                {d.acronym} - {DISCO_URDU_NAMES[d.id] ?? d.name}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ── Urdu Company Card ── */
function UrduCompanyCard({ disco, selected, onSelect, onCheckBill }: { disco: Disco; selected: boolean; onSelect: () => void; onCheckBill: () => void }) {
  const seg = billCheckSegmentForDiscoId(disco.id);
  const companyHref = seg ? `/ur/${seg}` : "/ur";
  const urName = DISCO_URDU_NAMES[disco.id] ?? disco.name;

  return (
    <div
      className={`hp-company${selected ? " hp-company--selected" : ""}`}
      onClick={onSelect}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(); } }}
      role="button" tabIndex={0}
      aria-label={`${disco.acronym} — ${urName}`}
    >
      <Link href={companyHref} className="hp-company__logo-wrap" onClick={(e) => e.stopPropagation()} aria-label={`${disco.acronym} بل صفحہ`}>
        <UrduCompanyLogo id={disco.id} acronym={disco.acronym} />
      </Link>
      <h3 className="hp-company__name">
        <Link href={companyHref} onClick={(e) => e.stopPropagation()} style={{ color: "inherit", textDecoration: "none" }}>
          {urName}
        </Link>
      </h3>
      <button
        type="button" className="hp-company__btn"
        onClick={(e) => { e.stopPropagation(); onSelect(); onCheckBill(); }}
      >
        {UR.checkBillBtnShort}
      </button>
      <p className="hp-company__sub">
        <Link href={companyHref} onClick={(e) => e.stopPropagation()}>{disco.acronym} {UR.openPage}</Link>
      </p>
    </div>
  );
}

/* Logo with fallback */
function UrduDiscoLogo({ id, acronym }: { id: string; acronym: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="disco-select__badge" aria-label={acronym}>{acronym.slice(0, 2)}</span>;
  return (
    <span className="disco-select__logo-wrap">
      <Image src={discoLogoUrl(id)} alt={`${acronym} لوگو`} width={28} height={28} className="disco-select__logo-img" onError={() => setFailed(true)} />
    </span>
  );
}

function UrduCompanyLogo({ id, acronym }: { id: string; acronym: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="hp-company__initial" aria-label={acronym}>{acronym.slice(0, 2)}</span>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={discoLogoUrl(id)} alt={`${acronym} لوگو`} width={48} height={48} className="hp-company__logo" onError={() => setFailed(true)} />
  );
}
