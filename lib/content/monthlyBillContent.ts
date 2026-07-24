/**
 * Monthly bill-check page data: 12 months ×  evergreen + yearly variants.
 * Each month has 10 rich content sections for the English and Urdu pages.
 * Routing:  /{month}-bill-check  AND  /{month}-{year}-bill-check
 * Urdu:     /ur/{month}-bill-check  AND  /ur/{month}-{year}-bill-check
 */

export type MonthEntry = {
  /** URL slug segment e.g. "january" */
  slug: string;
  /** Display name */
  name: string;
  /** Urdu display name */
  nameUr: string;
  /** Short reference for link text */
  abbr: string;
  /** 1-based month number */
  num: number;
  /** Season label */
  season: string;
  seasonUr: string;
  /** Typical weather context for Pakistan */
  weather: string;
  weatherUr: string;
};

export const MONTHS: MonthEntry[] = [
  { slug: "january",   name: "January",   nameUr: "جنوری",    abbr: "Jan", num: 1,  season: "Winter",    seasonUr: "سردی",     weather: "cold nights with heater usage peaking across northern and central Punjab", weatherUr: "شمالی اور وسطی پنجاب میں ٹھنڈی راتیں اور ہیٹر کا استعمال عروج پر" },
  { slug: "february",  name: "February",  nameUr: "فروری",    abbr: "Feb", num: 2,  season: "Late Winter", seasonUr: "آخری سردی", weather: "moderate cold tapering toward spring with declining heater loads", weatherUr: "سردی ختم ہوتے ہوئے بہار کی طرف، ہیٹر کا بوجھ کم ہو رہا ہے" },
  { slug: "march",     name: "March",     nameUr: "مارچ",     abbr: "Mar", num: 3,  season: "Spring",    seasonUr: "بہار",     weather: "pleasant temperatures and the lowest residential electricity usage of the year", weatherUr: "خوشگوار موسم اور سال کا سب سے کم رہائشی بجلی استعمال" },
  { slug: "april",     name: "April",     nameUr: "اپریل",    abbr: "Apr", num: 4,  season: "Spring",    seasonUr: "بہار",     weather: "daytime temperatures rising - early AC adopters begin pushing slab boundaries", weatherUr: "دن کا درجہ حرارت بڑھ رہا ہے - AC استعمال شروع ہو رہا ہے" },
  { slug: "may",       name: "May",       nameUr: "مئی",      abbr: "May", num: 5,  season: "Early Summer", seasonUr: "ابتدائی گرمی", weather: "sustained heat driving significant AC and cooler consumption nationwide", weatherUr: "مسلسل گرمی سے ملک بھر میں AC اور کولر کا استعمال بڑھ رہا ہے" },
  { slug: "june",      name: "June",      nameUr: "جون",      abbr: "Jun", num: 6,  season: "Peak Summer", seasonUr: "شدید گرمی", weather: "extreme heat and the highest electricity demand - peak slab rates hit hardest", weatherUr: "شدید گرمی اور سب سے زیادہ بجلی طلب - اونچی سلیب ریٹ سب سے زیادہ اثر کرتے ہیں" },
  { slug: "july",      name: "July",      nameUr: "جولائی",   abbr: "Jul", num: 7,  season: "Monsoon",   seasonUr: "مون سون",  weather: "monsoon rains with humidity keeping AC loads elevated and occasional outages", weatherUr: "مون سون بارشیں، نمی سے AC بوجھ بلند اور بعض اوقات بجلی بندش" },
  { slug: "august",    name: "August",    nameUr: "اگست",     abbr: "Aug", num: 8,  season: "Monsoon",   seasonUr: "مون سون",  weather: "continued monsoon; bills reflect June-July peak consumption with potential FPA spikes", weatherUr: "مون سون جاری؛ بل جون-جولائی کے عروج استعمال اور ممکنہ FPA اضافے کی عکاسی" },
  { slug: "september", name: "September", nameUr: "ستمبر",    abbr: "Sep", num: 9,  season: "Post-Monsoon", seasonUr: "مون سون کے بعد", weather: "temperatures easing, AC usage declining, bills beginning to normalize", weatherUr: "درجہ حرارت کم ہو رہا ہے، AC استعمال گھٹ رہا ہے، بل معمول پر آنے لگتے ہیں" },
  { slug: "october",   name: "October",   nameUr: "اکتوبر",   abbr: "Oct", num: 10, season: "Autumn",    seasonUr: "خزاں",     weather: "mild weather with some of the year's lowest bills before winter heating begins", weatherUr: "معتدل موسم، سردیوں کی حرارت شروع ہونے سے پہلے سال کے سب سے کم بل" },
  { slug: "november",  name: "November",  nameUr: "نومبر",    abbr: "Nov", num: 11, season: "Early Winter", seasonUr: "ابتدائی سردی", weather: "temperatures dropping, early heater adoption in northern regions", weatherUr: "درجہ حرارت گر رہا ہے، شمالی علاقوں میں ہیٹر کا ابتدائی استعمال" },
  { slug: "december",  name: "December",  nameUr: "دسمبر",    abbr: "Dec", num: 12, season: "Winter",    seasonUr: "سردی",     weather: "peak winter heating demand with shortest daylight hours affecting solar offset", weatherUr: "سردیوں میں حرارت کی بلند طلب اور مختصر ترین دن جو سولر آفسیٹ متاثر کرتے ہیں" },
];

/** Years for which year-specific pages are generated */
export const BILL_CHECK_YEARS = [2025, 2026] as const;

/**
 * All possible monthly page slugs:
 *  - 12 evergreen: "january-bill-check" …
 *  - 12× N yearly:  "january-2025-bill-check", "january-2026-bill-check" …
 */
export function allMonthlyBillSlugs(): string[] {
  const out: string[] = [];
  for (const m of MONTHS) {
    out.push(`${m.slug}-bill-check`);
    for (const y of BILL_CHECK_YEARS) {
      out.push(`${m.slug}-${y}-bill-check`);
    }
  }
  return out;
}

/**
 * Evergreen-only slugs (no year variant). These are the only monthly slugs that
 * should ever appear in a sitemap — the `-{year}-` variants are near-duplicates
 * of the evergreen page (same 10 sections, only a handful of tokens differ) and
 * always declare the evergreen URL as their canonical, so listing them separately
 * in a sitemap would just be submitting duplicate content for crawling.
 */
export function evergreenMonthlyBillSlugs(): string[] {
  return MONTHS.map((m) => `${m.slug}-bill-check`);
}

/** Parse a slug → month entry + optional year */
export function parseMonthlySlug(slug: string): { month: MonthEntry; year: number | null } | null {
  const s = slug.trim().toLowerCase();
  if (!s.endsWith("-bill-check")) return null;
  const core = s.slice(0, -"-bill-check".length);
  // try "month-year" first
  const yearMatch = core.match(/^(.+)-(\d{4})$/);
  if (yearMatch) {
    const m = MONTHS.find((x) => x.slug === yearMatch[1]);
    if (m) return { month: m, year: parseInt(yearMatch[2], 10) };
  }
  // evergreen
  const m = MONTHS.find((x) => x.slug === core);
  return m ? { month: m, year: null } : null;
}

/* ───────── Section content generators ───────── */

export type MonthSection = {
  id: string;
  title: string;
  titleUr: string;
  body: string;
  bodyUr: string;
};

/** Generate the 10 content sections for a given month (+ optional year). */
export function getMonthlyPageSections(month: MonthEntry, year: number | null): MonthSection[] {
  const Y = year ?? new Date().getFullYear();
  const N = month.name;
  const NU = month.nameUr;
  const S = month.season;
  const SU = month.seasonUr;

  return [
    /* 1 - Overview */
    {
      id: "overview",
      title: `${N} ${year ? Y + " " : ""}Electricity Bill Check - Pakistan`,
      titleUr: `${NU} ${year ? Y + " " : ""}بجلی بل چیک - پاکستان`,
      body: `${N} falls in Pakistan's ${S.toLowerCase()} season, bringing ${month.weather}. This is the time when understanding your electricity bill becomes especially important. Whether you receive your bill from MEPCO, LESCO, FESCO, IESCO, PESCO, GEPCO, HESCO, SEPCO, QESCO, TESCO, or HAZECO - the billing cycle for ${N} ${year ? Y : ""} follows the same PITC-backed duplicate bill system. Enter your 10-14 digit reference number on CheckBills.net to view, download, or print your official ${N} ${year ? Y : ""} statement instantly without any account or login.`,
      bodyUr: `${NU} پاکستان میں ${SU} کا مہینہ ہے، جب ${month.weatherUr}۔ اس وقت اپنے بجلی بل کو سمجھنا خاص طور پر اہم ہوتا ہے۔ چاہے آپ کا بل MEPCO، LESCO، FESCO، IESCO، PESCO، GEPCO، HESCO، SEPCO، QESCO، TESCO، یا HAZECO سے آتا ہو - ${NU} ${year ? Y : ""} کا بلنگ سائیکل اسی PITC ڈپلیکیٹ بل سسٹم پر چلتا ہے۔ اپنا 10-14 ہندسوں کا ریفرنس نمبر CheckBills.net پر درج کریں اور اپنا سرکاری ${NU} ${year ? Y : ""} بل فوری دیکھیں، ڈاؤن لوڈ کریں یا پرنٹ کریں - بغیر کسی اکاؤنٹ یا لاگ ان کے۔`,
    },
    /* 2 - Billing cycle */
    {
      id: "billing-cycle",
      title: `How the ${N} billing cycle works`,
      titleUr: `${NU} بلنگ سائیکل کیسے کام کرتا ہے`,
      body: `Your ${N} electricity bill reflects meter readings taken during the previous cycle - typically covering consumption from mid-${MONTHS[(month.num + 10) % 12].name} to mid-${N}. DISCOs across Pakistan follow staggered reading schedules by subdivision, so your ${N} bill may arrive anywhere from the 1st to the 25th of the month. The issue date and due date are printed on the bill itself. After the bill is generated in the PITC system, it becomes available for duplicate lookup within 24-48 hours. Peak-season months like June or July sometimes see slight delays due to the volume of meter readings processed.`,
      bodyUr: `آپ کا ${NU} بجلی بل پچھلے سائیکل میں لی گئی میٹر ریڈنگ کی عکاسی کرتا ہے - عام طور پر ${MONTHS[(month.num + 10) % 12].nameUr} کے وسط سے ${NU} کے وسط تک۔ پاکستان بھر کی ڈسکوز سب ڈویژن کے حساب سے باری باری ریڈنگ لیتی ہیں، اس لیے آپ کا ${NU} بل مہینے کی 1 سے 25 تاریخ کے درمیان آ سکتا ہے۔ بل جاری ہونے اور آخری تاریخ خود بل پر لکھی ہوتی ہے۔ PITC سسٹم میں بل بننے کے بعد 24-48 گھنٹوں میں ڈپلیکیٹ دستیاب ہو جاتا ہے۔`,
    },
    /* 3 - Seasonal impact */
    {
      id: "seasonal-impact",
      title: `${S} season impact on your ${N} bill`,
      titleUr: `${SU} کے موسم کا آپ کے ${NU} بل پر اثر`,
      body: `During ${N}, Pakistan experiences ${month.weather}. This directly affects how many kilowatt-hours (kWh) your household or business consumes. In summer months (May-August), air conditioner usage alone can double or triple consumption, pushing bills into higher slab brackets. In winter months (November-February), electric heaters, geysers, and room blowers drive usage upward in northern and central regions. Spring and autumn months (March-April, September-October) typically see the lowest bills. Understanding this seasonal pattern helps you anticipate your ${N} bill amount and plan for payments accordingly.`,
      bodyUr: `${NU} میں پاکستان میں ${month.weatherUr}۔ یہ براہ راست متاثر کرتا ہے کہ آپ کا گھر یا کاروبار کتنے کلو واٹ آور (kWh) خرچ کرتا ہے۔ گرمیوں (مئی-اگست) میں صرف AC کا استعمال کھپت دوگنی یا تگنی کر سکتا ہے، بل اونچی سلیب میں لے جا سکتا ہے۔ سردیوں (نومبر-فروری) میں ہیٹر، گیزر اور بلوور شمالی اور وسطی علاقوں میں استعمال بڑھاتے ہیں۔ بہار اور خزاں (مارچ-اپریل، ستمبر-اکتوبر) میں عام طور پر سب سے کم بل آتے ہیں۔ یہ موسمی پیٹرن سمجھنے سے آپ اپنے ${NU} بل کی رقم کا اندازہ لگا سکتے ہیں۔`,
    },
    /* 4 - How to check */
    {
      id: "how-to-check",
      title: `How to check your ${N}${year ? " " + Y : ""} electricity bill online`,
      titleUr: `اپنا ${NU}${year ? " " + Y : ""} بجلی بل آن لائن کیسے چیک کریں`,
      body: `Checking your ${N} electricity bill takes under 30 seconds on CheckBills.net. Step 1: Find the 10-14 digit reference number on any previous printed bill - it is usually at the top right. Step 2: Visit CheckBills.net and enter the reference number. Step 3: Select your DISCO (MEPCO, LESCO, FESCO, etc.) from the dropdown. Step 4: Click "Check Bill" to load your official duplicate bill from the PITC portal. The result shows your ${N} bill amount, units consumed, due date, arrears, and a full breakdown of taxes and surcharges. You can print or save it as a PDF directly from your browser.`,
      bodyUr: `CheckBills.net پر اپنا ${NU} بجلی بل چیک کرنا 30 سیکنڈ سے بھی کم وقت لیتا ہے۔ مرحلہ 1: اپنے کسی پرانے بل سے 10-14 ہندسوں کا ریفرنس نمبر تلاش کریں - یہ عام طور پر اوپر دائیں طرف ہوتا ہے۔ مرحلہ 2: CheckBills.net پر جائیں اور ریفرنس نمبر درج کریں۔ مرحلہ 3: ڈراپ ڈاؤن سے اپنی ڈسکو (MEPCO, LESCO, FESCO وغیرہ) منتخب کریں۔ مرحلہ 4: "بل چیک کریں" پر کلک کریں۔ نتیجے میں آپ کے ${NU} بل کی رقم، یونٹ، آخری تاریخ، بقایا اور ٹیکس کی مکمل تفصیل دکھائی دیتی ہے۔`,
    },
    /* 5 - Tariff & slabs */
    {
      id: "tariff-slabs",
      title: `${N}${year ? " " + Y : ""} electricity tariff and slab rates`,
      titleUr: `${NU}${year ? " " + Y : ""} بجلی ٹیرف اور سلیب ریٹس`,
      body: `Pakistan's domestic electricity tariff follows a progressive slab structure set by NEPRA. For ${N}${year ? " " + Y : ""}, the applicable rates depend on your total monthly consumption. The first 100 units (protected category) carry the lowest per-unit charge. As usage rises through the 101-200, 201-300, 301-700, and 700+ unit brackets, the marginal rate climbs steeply. This means even a small increase in consumption can push your bill significantly higher if you cross a slab boundary. Commercial, industrial, and agricultural consumers follow separate tariff schedules. Each quarterly NEPRA determination can adjust these base rates - check the issue date on your ${N} bill to confirm which tariff schedule was applied.`,
      bodyUr: `پاکستان کا گھریلو بجلی ٹیرف NEPRA کی مقرر کردہ بڑھتی سلیب ساخت پر مبنی ہے۔ ${NU}${year ? " " + Y : ""} کے لیے قابل اطلاق ریٹ آپ کے ماہانہ استعمال پر منحصر ہیں۔ پہلے 100 یونٹ (محفوظ زمرہ) پر سب سے کم فی یونٹ چارج لاگو ہوتا ہے۔ جیسے جیسے استعمال 101-200، 201-300، 301-700 اور 700+ یونٹ بریکٹ میں بڑھتا ہے، مارجنل ریٹ تیزی سے بڑھتا ہے۔ تجارتی، صنعتی اور زرعی صارفین الگ ٹیرف شیڈول پر ہیں۔ NEPRA کا ہر سہ ماہی فیصلہ بنیادی ریٹ بدل سکتا ہے - اپنے ${NU} بل پر جاری ہونے کی تاریخ سے تصدیق کریں۔`,
    },
    /* 6 - FPA & surcharges */
    {
      id: "fpa-surcharges",
      title: `FPA and surcharges in your ${N}${year ? " " + Y : ""} bill`,
      titleUr: `آپ کے ${NU}${year ? " " + Y : ""} بل میں FPA اور سرچارجز`,
      body: `The Fuel Price Adjustment (FPA) is one of the most significant variable charges on your ${N} electricity bill. It reflects changes in the cost of fuel used for power generation - when global oil, gas, or LNG prices rise, FPA increases proportionally. For ${N}${year ? " " + Y : ""}, the FPA may be positive (additional charge) or negative (subsidy). Other recurring surcharges include: Financing Cost surcharge (national debt servicing), TV fee (flat charge for residential consumers), General Sales Tax (GST) on total consumption, and the Tariff Rationalization surcharge. Together, these components can add 15-30% on top of the base energy charge. If your unit consumption stayed the same but the total rupees changed, FPA is usually the primary cause.`,
      bodyUr: `فیول پرائس ایڈجسٹمنٹ (FPA) آپ کے ${NU} بجلی بل پر سب سے اہم متغیر چارج ہے۔ یہ بجلی پیداوار میں ایندھن کی لاگت تبدیلیوں کی عکاسی کرتا ہے۔ ${NU}${year ? " " + Y : ""} میں FPA مثبت (اضافی چارج) یا منفی (سبسڈی) ہو سکتا ہے۔ دیگر سرچارجز میں فنانسنگ کاسٹ سرچارج، TV فیس، GST اور ٹیرف ریشنلائزیشن سرچارج شامل ہیں۔ مجموعی طور پر یہ بنیادی بجلی چارج پر 15-30% اضافہ کر سکتے ہیں۔ اگر آپ کے یونٹ وہی رہے لیکن کل روپے بدلے تو FPA عام طور پر بنیادی وجہ ہے۔`,
    },
    /* 7 - Payment methods */
    {
      id: "payment-methods",
      title: `How to pay your ${N}${year ? " " + Y : ""} electricity bill`,
      titleUr: `اپنا ${NU}${year ? " " + Y : ""} بجلی بل کیسے ادا کریں`,
      body: `Once you have checked your ${N} bill on CheckBills.net, you have multiple payment options available. Digital wallets like JazzCash, Easypaisa, NayaPay, and SadaPay accept DISCO bill payments by reference number - simply select your company and enter your digits. All major banks including HBL, UBL, Allied Bank, Meezan Bank, and MCB offer zero-fee utility payments through their mobile apps. ATMs on the 1Link network accept electricity payments as well. For those who prefer physical payment, authorized bank counters, Pakistan Post offices, and franchise outlets accept printed duplicate bills. Important: always pay before the due date printed on your ${N} bill to avoid the Late Payment Surcharge (LPS), which typically adds 5-10% to the total amount.`,
      bodyUr: `CheckBills.net پر اپنا ${NU} بل چیک کرنے کے بعد آپ کے پاس ادائیگی کے کئی طریقے ہیں۔ JazzCash، Easypaisa، NayaPay اور SadaPay جیسے ڈیجیٹل والٹس ریفرنس نمبر سے ڈسکو بل ادائیگی قبول کرتے ہیں۔ HBL، UBL، الائیڈ بینک، میزان بینک اور MCB سمیت تمام بڑے بینک اپنی موبائل ایپس سے بلا فیس یوٹیلٹی ادائیگی کی سہولت دیتے ہیں۔ 1Link ATMs بھی بجلی ادائیگی قبول کرتے ہیں۔ اہم: اپنے ${NU} بل پر چھپی آخری تاریخ سے پہلے ادائیگی کریں تاکہ لیٹ پیمنٹ سرچارج (LPS) سے بچ سکیں جو عام طور پر 5-10% اضافی ہوتا ہے۔`,
    },
    /* 8 - Bill reduction tips */
    {
      id: "reduce-bill",
      title: `Tips to reduce your ${N} electricity bill`,
      titleUr: `اپنا ${NU} بجلی بل کم کرنے کے نکات`,
      body: `Reducing your ${N} electricity consumption starts with understanding what drives usage during Pakistan's ${S.toLowerCase()} season. ${month.num >= 5 && month.num <= 8 ? "During summer months, air conditioners are the biggest consumers. Switch to DC inverter ACs, set thermostats to 26°C, and use ceiling fans alongside AC to reduce compressor run time. Avoid running heavy appliances during peak hours (6 PM-10 PM) if you have a TOU meter." : month.num >= 11 || month.num <= 2 ? "In winter, electric heaters and geysers are the primary bill drivers. Use gas heaters where available, insulate rooms before heating, and run geysers on timers rather than continuously. Layer clothing to reduce heater dependency." : "Spring and autumn months offer the best opportunity to minimize your bill naturally. With mild weather reducing AC and heater needs, focus on baseline efficiency: switch to LED bulbs, unplug standby appliances, and service refrigerator coils."} Additionally, consider solar net metering - a rooftop PV system can offset daytime consumption year-round and export surplus energy during peak sun hours.`,
      bodyUr: `اپنا ${NU} بجلی استعمال کم کرنے کا آغاز یہ سمجھنے سے ہوتا ہے کہ ${SU} میں کیا چیز استعمال بڑھاتی ہے۔ ${month.num >= 5 && month.num <= 8 ? "گرمیوں میں AC سب سے بڑا صارف ہے۔ DC انورٹر AC پر منتقل ہوں، تھرموسٹیٹ 26 ڈگری رکھیں، اور AC کے ساتھ چھت کا پنکھا استعمال کریں۔ TOU میٹر ہو تو پیک اوقات (شام 6 سے 10) میں بھاری آلات نہ چلائیں۔" : month.num >= 11 || month.num <= 2 ? "سردیوں میں ہیٹر اور گیزر بل بڑھاتے ہیں۔ جہاں ممکن ہو گیس ہیٹر استعمال کریں، کمرے گرم کرنے سے پہلے انسولیٹ کریں اور گیزر ٹائمر پر چلائیں۔" : "بہار اور خزاں میں قدرتی طور پر بل کم رکھنے کا بہترین موقع ہے۔ LED بلب لگائیں، اسٹینڈ بائی آلات ان پلگ کریں اور فریج کوائلز سروس کرائیں۔"} مزید برآں، سولر نیٹ میٹرنگ پر غور کریں - چھت پر PV سسٹم سال بھر دن کا استعمال آفسیٹ کر سکتا ہے۔`,
    },
    /* 9 - Common issues */
    {
      id: "common-issues",
      title: `Common ${N} bill issues and how to resolve them`,
      titleUr: `${NU} بل کے عام مسائل اور ان کا حل`,
      body: `Several issues can arise with your ${N} electricity bill. Bill not showing online: If your ${N} bill doesn't appear on PITC yet, it may not have been generated - wait 24-48 hours after the expected issue date and try again. Bill amount seems too high: Compare "units consumed" with the previous month. A sudden jump may indicate a faulty meter, estimated reading, or appliance left running. Contact your DISCO subdivision office for a meter check. Reference number not working: Ensure you are entering exactly 10-14 digits with no spaces or letters. Some old meters have been reassigned new reference numbers - check with your local DISCO office. Due date passed: After the due date, a Late Payment Surcharge (LPS) is added. Pay promptly to avoid disconnection. Arrears appearing: These are unpaid amounts from previous cycles carried forward. Clear them to prevent accumulation and potential disconnection action.`,
      bodyUr: `آپ کے ${NU} بجلی بل میں کئی مسائل آ سکتے ہیں۔ بل آن لائن نظر نہیں آ رہا: اگر PITC پر ${NU} بل ابھی دستیاب نہیں تو شاید ابھی جنریٹ نہیں ہوا - متوقع تاریخ کے بعد 24-48 گھنٹے انتظار کریں۔ بل بہت زیادہ لگ رہا ہے: پچھلے مہینے سے "استعمال شدہ یونٹ" کا موازنہ کریں۔ اچانک اضافہ خراب میٹر، اندازے کی ریڈنگ، یا کوئی آلہ چلتا رہ جانے کی وجہ سے ہو سکتا ہے۔ ریفرنس نمبر کام نہیں کر رہا: یقینی بنائیں کہ بالکل 10-14 ہندسے ہیں بغیر خالی جگہ یا حروف کے۔ آخری تاریخ گزر گئی: آخری تاریخ کے بعد لیٹ پیمنٹ سرچارج (LPS) لگ جاتا ہے۔ فوری ادائیگی کریں۔`,
    },
    /* 10 - FAQ */
    {
      id: "faq",
      title: `${N}${year ? " " + Y : ""} Bill Check - Frequently Asked Questions`,
      titleUr: `${NU}${year ? " " + Y : ""} بل چیک - اکثر پوچھے جانے والے سوالات`,
      body: `Q: When will my ${N}${year ? " " + Y : ""} bill be available online? A: Most DISCO bills become available on the PITC portal within 1-3 days of the issue date printed on your previous bill. Q: Can I check my ${N} bill without a reference number? A: The PITC system requires a reference number. Find it on any previous printed bill, SMS alert, or by contacting your DISCO office. Q: Is the duplicate bill the same as the original? A: Yes, it contains identical line items, amounts, due dates, and all applicable taxes. Q: Why is my ${N} bill higher than ${MONTHS[(month.num + 10) % 12].name}? A: Seasonal usage changes, FPA adjustments, and slab rate transitions are the most common reasons. Q: Can I use the duplicate bill for bank loan documentation? A: Many banks accept official PITC duplicate bills. Confirm with your specific institution. Q: Does CheckBills.net store my data? A: No. Your reference number is forwarded to the PITC portal to render the bill in your browser. We do not store billing data.`,
      bodyUr: `سوال: میرا ${NU}${year ? " " + Y : ""} بل آن لائن کب دستیاب ہوگا؟ جواب: زیادہ تر ڈسکو بل جاری ہونے کی تاریخ کے 1-3 دن بعد PITC پورٹل پر دستیاب ہو جاتے ہیں۔ سوال: کیا ریفرنس نمبر کے بغیر ${NU} بل چیک ہو سکتا ہے؟ جواب: PITC سسٹم کو ریفرنس نمبر درکار ہے۔ سوال: کیا ڈپلیکیٹ بل اصل جیسا ہے؟ جواب: جی ہاں، اس میں وہی تفصیلات، رقم، آخری تاریخ اور تمام ٹیکس ہوتے ہیں۔ سوال: میرا ${NU} بل ${MONTHS[(month.num + 10) % 12].nameUr} سے زیادہ کیوں ہے؟ جواب: موسمی تبدیلیاں، FPA ایڈجسٹمنٹ اور سلیب ریٹ تبدیلیاں سب سے عام وجوہات ہیں۔ سوال: کیا CheckBills.net میرا ڈیٹا محفوظ کرتا ہے؟ جواب: نہیں، آپ کا ریفرنس PITC کو بل دکھانے کے لیے بھیجا جاتا ہے۔ ہم بلنگ ڈیٹا محفوظ نہیں کرتے۔`,
    },
  ];
}

