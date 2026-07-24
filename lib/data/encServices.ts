/**
 * ENC (Electricity New Connection) portal data per DISCO.
 * Maps each company to its ENC capabilities, form values, and portal notes.
 */

export type EncCompany = {
  id: string;                  // matches DISCOS[].id
  name: string;
  acronym: string;
  urduAcronym: string;         // Urdu script acronym
  companyValue: string | null; // value in track/ENC form (null = not supported)
  regions: string[];
  supportsEncTrack: boolean;   // track via enc.com.pk
  supportsEncNewConn: boolean; // new connection via enc.com.pk
  supportsEncChange: boolean;  // change application via enc.com.pk
  alternatePortal?: string;    // separate portal URL
  portalNote?: string;         // note shown to users about portal
  helpline?: string;
  /**
   * A genuine, verifiable geographic/service-area fact about this DISCO's
   * territory (urban density, terrain, distances) — used to differentiate
   * ENC page copy across companies instead of repeating the same generic
   * cost/timeline language for all 11. Never used to fabricate per-DISCO
   * cost figures; only real, sourced geography.
   */
  regionalNote: string;
  regionalNoteUr: string; // Urdu translation of regionalNote
};

export const ENC_COMPANIES: EncCompany[] = [
  {
    id: "lesco",
    name: "Lahore Electric Supply Company",
    acronym: "LESCO",
    urduAcronym: "لیسکو",
    companyValue: "11",
    regions: ["Lahore", "Kasur", "Okara", "Sheikhupura", "Nankana Sahib"],
    supportsEncTrack: true,
    supportsEncNewConn: true,
    supportsEncChange: true,
    helpline: "111-786-786",
    regionalNote:
      "LESCO's territory is dominated by the dense Lahore metropolitan grid, where most new-connection sites already sit within a few poles of an existing feeder — surveys in the Kasur, Okara, Sheikhupura, and Nankana Sahib districts further out tend to involve longer service-line runs than inside Lahore itself.",
    regionalNoteUr:
      "لیسکو کا بیشتر علاقہ لاہور کے گنجان شہری نیٹ ورک پر مشتمل ہے جہاں اکثر نئی سائٹس پہلے سے موجود فیڈر کے قریب ہوتی ہیں — قصور، اوکاڑہ، شیخوپورہ اور ننکانہ صاحب کے دور دراز علاقوں میں سروس لائن کا فاصلہ لاہور شہر کی نسبت زیادہ ہو سکتا ہے۔",
  },
  {
    id: "gepco",
    name: "Gujranwala Electric Power Company",
    acronym: "GEPCO",
    urduAcronym: "جیپکو",
    companyValue: "12",
    regions: ["Gujranwala", "Sialkot", "Gujrat", "Hafizabad", "Mandi Bahauddin", "Narowal"],
    supportsEncTrack: true,
    supportsEncNewConn: true,
    supportsEncChange: true,
    helpline: "111-000-786",
    regionalNote:
      "GEPCO's territory covers export-manufacturing cities — Gujranwala's steel and cookware industry, Sialkot's sporting-goods and surgical-instrument exporters — alongside the more agricultural districts of Hafizabad, Mandi Bahauddin, and Narowal, so commercial/industrial three-phase applications are common in the two main cities while rural feeders serve the smaller towns.",
    regionalNoteUr:
      "جیپکو کا علاقہ برآمدی صنعتوں پر مشتمل ہے — گوجرانوالہ کی سٹیل اور برتن سازی، سیالکوٹ کی کھیلوں کے سامان اور جراحی آلات کی صنعت — جبکہ حافظ آباد، منڈی بہاؤالدین اور نارووال زیادہ تر زرعی علاقے ہیں، اس لیے دونوں بڑے شہروں میں تھری فیز تجارتی درخواستیں عام ہیں۔",
  },
  {
    id: "fesco",
    name: "Faisalabad Electric Supply Company",
    acronym: "FESCO",
    urduAcronym: "فیسکو",
    companyValue: null,
    regions: ["Faisalabad", "Sargodha", "Jhang", "Toba Tek Singh", "Chiniot", "Khushab"],
    supportsEncTrack: false,
    supportsEncNewConn: false,
    supportsEncChange: false,
    alternatePortal: "https://fesco.enc.com.pk",
    portalNote: "FESCO uses its own ENC portal at fesco.enc.com.pk for new connections, change applications, and tracking.",
    helpline: "111-786-411",
    regionalNote:
      "FESCO's core load is Faisalabad's textile-mill industrial base, which draws heavier three-phase demand than the surrounding cotton and grain districts of Jhang, Toba Tek Singh, Chiniot, and Khushab — applications inside Faisalabad's industrial zones more often require a transformer-capacity check than those in the outer agricultural tehsils.",
    regionalNoteUr:
      "فیسکو کا بنیادی بوجھ فیصل آباد کی ٹیکسٹائل صنعت سے آتا ہے جہاں تھری فیز کی طلب آس پاس کے زرعی اضلاع جھنگ، ٹوبہ ٹیک سنگھ، چنیوٹ اور خوشاب کی نسبت زیادہ ہے — فیصل آباد کے صنعتی زون میں درخواستوں کو اکثر ٹرانسفارمر کی گنجائش کی جانچ درکار ہوتی ہے۔",
  },
  {
    id: "iesco",
    name: "Islamabad Electric Supply Company",
    acronym: "IESCO",
    urduAcronym: "ایسکو",
    companyValue: null,
    regions: ["Islamabad", "Rawalpindi", "Attock", "Chakwal", "Jhelum"],
    supportsEncTrack: false,
    supportsEncNewConn: false,
    supportsEncChange: false,
    alternatePortal: "https://iesco.enc.com.pk",
    portalNote: "IESCO uses its own ENC portal at iesco.enc.com.pk for new connections, change applications, and tracking.",
    helpline: "051-111-786-786",
    regionalNote:
      "IESCO covers the planned sectors of Islamabad and dense Rawalpindi alongside the more spread-out Potohar plateau districts of Attock, Chakwal, and Jhelum — new connections in the capital's sector grid usually sit close to underground feeders, while Potohar-belt applications more often need overhead pole extensions across open terrain.",
    regionalNoteUr:
      "آئسکو اسلام آباد کے منصوبہ بند سیکٹرز اور گنجان راولپنڈی کے ساتھ ساتھ پوٹھوہار کے کھلے اضلاع اٹک، چکوال اور جہلم کا احاطہ کرتا ہے — دارالحکومت کے سیکٹرز میں کنکشن عموماً زیرِ زمین فیڈر کے قریب ہوتے ہیں جبکہ پوٹھوہار کے علاقوں میں کھمبوں کی توسیع زیادہ درکار ہوتی ہے۔",
  },
  {
    id: "mepco",
    name: "Multan Electric Power Company",
    acronym: "MEPCO",
    urduAcronym: "میپکو",
    companyValue: "15",
    regions: ["Multan", "Bahawalpur", "Dera Ghazi Khan", "Sahiwal", "Vehari", "Lodhran", "Khanewal", "Muzaffargarh", "Rahim Yar Khan", "Bahawalnagar"],
    supportsEncTrack: true,
    supportsEncNewConn: false,
    supportsEncChange: false,
    alternatePortal: "https://opsportal.mepco.com.pk",
    portalNote: "MEPCO customers must apply for new connections via the MEPCO Smart App, PowerSmart App/EOPS, or visit the nearest Customer Facilitation Center (CFC). Application tracking for existing applications is available here.",
    helpline: "0800-00786",
    regionalNote:
      "MEPCO covers the largest and most agriculture-heavy service area of any Punjab DISCO — ten districts across South Punjab including the cotton and mango belt around Multan, Vehari, and Muzaffargarh, and the more remote desert-fringe districts of Rahim Yar Khan and Bahawalnagar — so a large share of new-connection surveys involve tube-well/agricultural load and longer rural service-line runs compared to the denser central-Punjab DISCOs.",
    regionalNoteUr:
      "میپکو پنجاب کی کسی بھی ڈسکو کے مقابلے میں سب سے بڑا اور زیادہ تر زرعی سروس ایریا رکھتا ہے — جنوبی پنجاب کے دس اضلاع جن میں ملتان، وہاڑی اور مظفر گڑھ کا کپاس و آم کا علاقہ اور صحرا کے قریب رحیم یار خان و بہاولنگر شامل ہیں — اس لیے یہاں نئے کنکشن کے سروے میں اکثر ٹیوب ویل/زرعی لوڈ اور دیہی علاقوں میں لمبی سروس لائن شامل ہوتی ہے۔",
  },
  {
    id: "pesco",
    name: "Peshawar Electric Supply Company",
    acronym: "PESCO",
    urduAcronym: "پیسکو",
    companyValue: "26",
    regions: ["Peshawar", "Mardan", "Swat", "Dir", "Chitral", "Charsadda", "Nowshera", "Kohat", "Bannu", "Dera Ismail Khan"],
    supportsEncTrack: true,
    supportsEncNewConn: true,
    supportsEncChange: true,
    helpline: "091-111-786-786",
    regionalNote:
      "PESCO's service area spans the densely populated Peshawar valley (Peshawar, Mardan, Charsadda, Nowshera) and far more mountainous, sparsely connected districts toward Swat, Dir, and Chitral — survey timelines toward the northern hill districts typically run longer because of terrain access and lower feeder density than in the valley towns.",
    regionalNoteUr:
      "پیسکو کا علاقہ گنجان پشاور وادی (پشاور، مردان، چارسدہ، نوشہرہ) سے لے کر سوات، دیر اور چترال کے پہاڑی اور کم آبادی والے اضلاع تک پھیلا ہوا ہے — پہاڑی اضلاع میں سروے میں زیادہ وقت لگتا ہے کیونکہ رسائی مشکل اور فیڈر کی تعداد کم ہے۔",
  },
  {
    id: "hazeco",
    name: "Hazara Electric Supply Company",
    acronym: "HAZECO",
    urduAcronym: "ہازیکو",
    companyValue: "27",
    regions: ["Abbottabad", "Mansehra", "Haripur", "Battagram", "Kohistan"],
    supportsEncTrack: true,
    supportsEncNewConn: true,
    supportsEncChange: true,
    helpline: "0992-386100",
    regionalNote:
      "HAZECO is the only DISCO covering entirely hilly/mountainous terrain — Abbottabad, Mansehra, Haripur, Battagram, and Kohistan sit in the Hazara division's foothills and mountains, so pole placement and cable routing on steep ground is a bigger factor in survey outcomes here than on almost any other DISCO's network.",
    regionalNoteUr:
      "ہزیکو واحد ڈسکو ہے جس کا پورا علاقہ پہاڑی زمین پر مشتمل ہے — ایبٹ آباد، مانسہرہ، ہری پور، بٹگرام اور کوہستان ہزارہ ڈویژن کے پہاڑی دامن میں واقع ہیں، اس لیے یہاں کھمبوں کی تنصیب اور کیبل بچھانا دیگر ڈسکوز کی نسبت زیادہ مشکل عنصر ہوتا ہے۔",
  },
  {
    id: "hesco",
    name: "Hyderabad Electric Supply Company",
    acronym: "HESCO",
    urduAcronym: "ہیسکو",
    companyValue: "37",
    regions: ["Hyderabad", "Nawabshah", "Mirpurkhas", "Badin", "Tando Adam", "Shaheed Benazirabad"],
    supportsEncTrack: true,
    supportsEncNewConn: true,
    supportsEncChange: true,
    helpline: "022-111-786-786",
    regionalNote:
      "HESCO's territory centers on urban Hyderabad and Nawabshah/Shaheed Benazirabad, with Mirpurkhas, Badin, and Tando Adam covering Sindh's cotton- and rice-growing interior — new connections in the coastal/canal-belt districts more often carry agricultural tube-well load alongside domestic demand than the more purely residential Hyderabad city grid.",
    regionalNoteUr:
      "ہیسکو کا علاقہ شہری حیدرآباد اور نوابشاہ/شہید بینظیر آباد پر مرکوز ہے جبکہ میرپورخاص، بدین اور ٹنڈو آدم سندھ کے کپاس و چاول اگانے والے اندرونی علاقے ہیں — ساحلی اور نہری پٹی کے اضلاع میں نئے کنکشن اکثر زرعی ٹیوب ویل لوڈ کے ساتھ آتے ہیں۔",
  },
  {
    id: "sepco",
    name: "Sukkur Electric Power Company",
    acronym: "SEPCO",
    urduAcronym: "سیپکو",
    companyValue: "38",
    regions: ["Sukkur", "Larkana", "Jacobabad", "Shikarpur", "Kashmore", "Khairpur"],
    supportsEncTrack: true,
    supportsEncNewConn: true,
    supportsEncChange: true,
    helpline: "071-5630055",
    regionalNote:
      "SEPCO covers upper Sindh — Sukkur and Larkana are its main urban centers, while Jacobabad, Shikarpur, and Kashmore rank among the hottest and most agriculture-dependent districts in Pakistan, so summer load growth and tube-well/agricultural connection requests are a bigger share of applications here than in Sindh's more industrialized south.",
    regionalNoteUr:
      "سیپکو بالائی سندھ کا احاطہ کرتا ہے — سکھر اور لاڑکانہ اس کے بڑے شہری مراکز ہیں جبکہ جیکب آباد، شکارپور اور کشمور پاکستان کے گرم ترین اور زرعی اعتبار سے زیادہ منحصر اضلاع میں شمار ہوتے ہیں، اس لیے یہاں گرمیوں میں لوڈ میں اضافہ اور ٹیوب ویل کنکشن کی درخواستیں زیادہ آتی ہیں۔",
  },
  {
    id: "qesco",
    name: "Quetta Electric Supply Company",
    acronym: "QESCO",
    urduAcronym: "کوئٹہ الیکٹرک",
    companyValue: "48",
    regions: ["Quetta", "Gwadar", "Sibi", "Turbat", "Zhob", "Khuzdar", "Chaman", "Kalat"],
    supportsEncTrack: true,
    supportsEncNewConn: true,
    supportsEncChange: true,
    helpline: "081-2835033",
    regionalNote:
      "QESCO covers by far the largest and least densely populated territory of any Pakistani DISCO — from Quetta's highland valley to the coastal Gwadar-Turbat belt and the vast, sparsely settled stretches around Zhob, Khuzdar, Chaman, and Kalat — so distance from the nearest existing pole or feeder is a far bigger cost driver here than in almost any other DISCO's territory, and rural surveys can take noticeably longer to schedule given the distances field teams must cover.",
    regionalNoteUr:
      "کوئسکو پاکستان کی کسی بھی ڈسکو کے مقابلے میں سب سے بڑا اور کم آبادی والا علاقہ رکھتا ہے — کوئٹہ کی بلند وادی سے لے کر ساحلی گوادر-تربت پٹی اور زھوب، خضدار، چمن اور قلات کے وسیع و کم آباد علاقوں تک — یہاں قریب ترین کھمبے یا فیڈر سے فاصلہ لاگت کا سب سے بڑا عنصر ہوتا ہے اور دیہی سروے میں ٹیم کو زیادہ فاصلہ طے کرنا پڑتا ہے۔",
  },
  {
    id: "tesco",
    name: "Tribal Electric Supply Company",
    acronym: "TESCO",
    urduAcronym: "ٹیسکو",
    companyValue: "59",
    regions: ["Khyber", "Mohmand", "Bajaur", "Kurram", "North Waziristan", "South Waziristan"],
    supportsEncTrack: true,
    supportsEncNewConn: true,
    supportsEncChange: true,
    helpline: "091-9213757",
    regionalNote:
      "TESCO is the newest DISCO, created to serve the former FATA tribal districts — Khyber, Mohmand, Bajaur, Kurram, North Waziristan, and South Waziristan — where the electricity distribution network is still being extended and formalized in many areas, so new-connection infrastructure work (poles, transformers, feeder extensions) tends to involve more ground-up build-out than in DISCOs with a long-established grid.",
    regionalNoteUr:
      "ٹیسکو سب سے نئی ڈسکو ہے جو سابقہ فاٹا کے قبائلی اضلاع — خیبر، مہمند، باجوڑ، کرم، شمالی وزیرستان اور جنوبی وزیرستان — کی خدمت کے لیے بنائی گئی، جہاں بجلی کی تقسیم کا نیٹ ورک اب بھی کئی علاقوں میں توسیع پذیر ہے، اس لیے نئے کنکشن کے کام (کھمبے، ٹرانسفارمر، فیڈر) میں پرانے نیٹ ورک والی ڈسکوز کی نسبت زیادہ بنیادی تعمیر شامل ہوتی ہے۔",
  },
];

export function getEncCompanyById(id: string): EncCompany | undefined {
  return ENC_COMPANIES.find((c) => c.id === id);
}

/** Companies that support ENC portal tracking */
export const ENC_TRACK_COMPANIES = ENC_COMPANIES.filter((c) => c.supportsEncTrack);

/** Companies that use enc.com.pk for new connection */
export const ENC_NEWCONN_COMPANIES = ENC_COMPANIES.filter((c) => c.supportsEncNewConn);

/** Returns the apply URL for new connection (official portal or alternate). */
export function getEncApplyUrl(company: EncCompany): string {
  if (company.supportsEncNewConn) return "https://enc.com.pk/consumer_form.php";
  return company.alternatePortal ?? "https://enc.com.pk";
}

/** Returns the apply URL for change application. */
export function getEncChangeUrl(company: EncCompany): string {
  if (company.supportsEncChange) return "https://enc.com.pk/";
  return company.alternatePortal ?? "https://enc.com.pk";
}

/**
 * Page-type-specific opening lines for the four ENC page templates
 * (hub / new-connection / track-application / change-application).
 * Each DISCO's four pages previously opened with near-identical prose that
 * only substituted the acronym. These frame the same underlying facts
 * differently per page type, and fold in `regionalNote` so each DISCO reads
 * as genuinely distinct rather than an acronym-swap of the others.
 */
export function encHubLede(company: EncCompany): string {
  return `${company.acronym} handles new connections, change applications, and demand notices for ${company.regions
    .slice(0, 3)
    .join(", ")}${company.regions.length > 3 ? " and the surrounding districts" : ""} — this hub links every ENC portal task to its dedicated tool below. ${company.regionalNote}`;
}

export function encNewConnLede(company: EncCompany): string {
  return `Applying for a new ${company.acronym} electricity meter follows the same national ENC process as every other DISCO, but the technical survey that sets your Demand Notice amount is carried out by ${company.acronym}'s own field staff for its territory. ${company.regionalNote}`;
}

export function encTrackLede(company: EncCompany): string {
  return `Once a ${company.acronym} application leaves your hands, it moves through survey, demand notice, and installation stages tracked centrally — this guide explains what each status means for applicants across ${company.regions
    .slice(0, 3)
    .join(", ")}. ${company.regionalNote}`;
}

export function encChangeLede(company: EncCompany): string {
  return `Changing the name, tariff, or sanctioned load on an existing ${company.acronym} meter goes through the same change-application workflow used nationwide, minus the pole-and-cable survey in most name/tariff cases. ${company.regionalNote}`;
}

/** Urdu equivalents of the page-type ledes above — same structure, translated framing. */
export function encHubLedeUr(company: EncCompany): string {
  return `${company.acronym} نئے کنکشن، تبدیلی درخواستوں اور ڈیمانڈ نوٹس کی سہولت ${company.regions
    .slice(0, 3)
    .join("، ")} اور گرد و نواح کے اضلاع کے لیے فراہم کرتا ہے — نیچے دیے گئے ہر ٹول پر کلک کر کے متعلقہ سروس تک پہنچیں۔ ${company.regionalNoteUr}`;
}

export function encNewConnLedeUr(company: EncCompany): string {
  return `${company.acronym} میں نئی بجلی کنکشن کی درخواست کا عمل تمام ڈسکوز کی طرح یکساں ہے، مگر تکنیکی سروے جو آپ کے ڈیمانڈ نوٹس کی رقم طے کرتا ہے ${company.acronym} کا اپنا فیلڈ عملہ کرتا ہے۔ ${company.regionalNoteUr}`;
}

export function encTrackLedeUr(company: EncCompany): string {
  return `درخواست جمع کروانے کے بعد یہ سروے، ڈیمانڈ نوٹس اور تنصیب کے مراحل سے گزرتی ہے — یہ گائیڈ ${company.regions
    .slice(0, 3)
    .join("، ")} کے درخواست دہندگان کے لیے ہر اسٹیٹس کا مطلب واضح کرتی ہے۔ ${company.regionalNoteUr}`;
}

export function encChangeLedeUr(company: EncCompany): string {
  return `موجودہ ${company.acronym} میٹر پر نام، ٹیرف یا لوڈ کی تبدیلی اسی قومی طریقہ کار سے گزرتی ہے، البتہ نام و ٹیرف تبدیلی میں عموماً کھمبے اور کیبل کا سروے شامل نہیں ہوتا۔ ${company.regionalNoteUr}`;
}
