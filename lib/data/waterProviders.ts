export type WaterProvider = {
  id: string;
  acronym: string;
  name: string;
  fullName: string;
  city: string;
  province: string;
  region: string;
  portalUrl: string;
  /** Optional direct-bill URL template. Use `{id}` as the consumer-number placeholder. */
  billUrlTemplate?: string;
  helpline: string;
  email?: string;
  icon: string;
  colorAccent: string;
  accountNumberFormat: string;
  accountNumberDigits: number;
  description: string;
  /** A real, provider-specific fact that distinguishes this utility's billing setup from the others. */
  distinguishingFact: string;
};

export const WATER_PROVIDERS: WaterProvider[] = [
  {
    id: "wasa-lahore",
    acronym: "WASA Lahore",
    name: "WASA Lahore",
    fullName: "Water and Sanitation Agency Lahore",
    city: "Lahore",
    province: "Punjab",
    region: "Lahore, Kasur, Sheikhupura",
    portalUrl: "https://e-services.wasa.punjab.gov.pk/wasalahore/billView.aspx",
    helpline: "042-111-000-027",
    email: "info@wasalahore.com.pk",
    icon: "droplet",
    colorAccent: "#B4530A",
    accountNumberFormat: "9-digit consumer account number",
    accountNumberDigits: 9,
    description:
      "WASA Lahore is the oldest and largest water supply authority in Punjab, serving over 12 million residents across Lahore, Kasur, and Sheikhupura. Bills are issued monthly and available via the official WASA Punjab e-services portal.",
    distinguishingFact:
      "WASA Lahore, along with WASA Rawalpindi and WASA Gujranwala, bills through the same centralised Punjab e-services portal template, so the consumer-lookup flow looks nearly identical across those three cities.",
  },
  {
    id: "wasa-faisalabad",
    acronym: "WASA Faisalabad",
    name: "WASA Faisalabad",
    fullName: "Water and Sanitation Agency Faisalabad",
    city: "Faisalabad",
    province: "Punjab",
    region: "Faisalabad, Toba Tek Singh, Chiniot",
    portalUrl: "https://fwasa.fsd.gov.pk/",
    helpline: "041-111-093-093",
    icon: "droplet",
    colorAccent: "#332B54",
    accountNumberFormat: "8-digit connection number",
    accountNumberDigits: 8,
    description:
      "WASA Faisalabad manages water supply and sewerage services across Pakistan's third-largest city. The authority operates its own online billing portal where consumers can view and download their monthly water bills.",
    distinguishingFact:
      "Unlike Lahore, Rawalpindi, and Gujranwala, WASA Faisalabad runs its own independently hosted billing portal rather than the shared Punjab e-services system.",
  },
  {
    id: "wasa-rawalpindi",
    acronym: "WASA Rawalpindi",
    name: "WASA Rawalpindi",
    fullName: "Water and Sanitation Agency Rawalpindi",
    city: "Rawalpindi",
    province: "Punjab",
    region: "Rawalpindi, Murree, Taxila, Wah Cantt",
    portalUrl: "https://e-services.wasa.punjab.gov.pk/wasarawalpindi/billView.aspx",
    helpline: "051-111-000-027",
    icon: "droplet",
    colorAccent: "#463A72",
    accountNumberFormat: "9-digit consumer account number",
    accountNumberDigits: 9,
    description:
      "WASA Rawalpindi serves Rawalpindi and surrounding areas including Taxila and Wah Cantt. As Punjab's second-busiest WASA, it processes over a million consumer bills monthly through the provincial e-services portal.",
    distinguishingFact:
      "WASA Rawalpindi shares the same centralised Punjab e-services billing portal template as WASA Lahore and WASA Gujranwala, so the lookup steps are effectively identical between the three.",
  },
  {
    id: "wasa-multan",
    acronym: "WASA Multan",
    name: "WASA Multan",
    fullName: "Water and Sanitation Agency Multan",
    city: "Multan",
    province: "Punjab",
    region: "Multan, Vehari, Lodhran",
    portalUrl: "https://wasaonline.pk/",
    helpline: "061-111-000-027",
    icon: "droplet",
    colorAccent: "#B4530A",
    accountNumberFormat: "8-digit connection number",
    accountNumberDigits: 8,
    description:
      "WASA Multan supplies water and sewerage services to South Punjab's largest metropolitan area. The authority bills consumers on a metered slab system and provides online bill viewing through its dedicated portal.",
    distinguishingFact:
      "WASA Multan, like Faisalabad, operates its own separate billing portal instead of the shared Punjab e-services system used by Lahore, Rawalpindi, and Gujranwala.",
  },
  {
    id: "wasa-gujranwala",
    acronym: "WASA Gujranwala",
    name: "WASA Gujranwala",
    fullName: "Water and Sanitation Agency Gujranwala",
    city: "Gujranwala",
    province: "Punjab",
    region: "Gujranwala, Sialkot, Gujrat, Hafizabad",
    portalUrl: "https://e-services.wasa.punjab.gov.pk/wasagujranwala/billView.aspx",
    helpline: "055-111-000-027",
    icon: "droplet",
    colorAccent: "#A04A08",
    accountNumberFormat: "9-digit consumer account number",
    accountNumberDigits: 9,
    description:
      "WASA Gujranwala covers one of Punjab's fastest-growing industrial corridors including Sialkot, Gujrat, and Hafizabad alongside the divisional capital. Bills reflect metered consumption plus sewerage and meter maintenance charges.",
    distinguishingFact:
      "WASA Gujranwala shares the same centralised Punjab e-services billing portal template as WASA Lahore and WASA Rawalpindi, while covering one of Punjab's busiest industrial corridors.",
  },
  {
    id: "kwsb-karachi",
    acronym: "KWSB",
    name: "KWSB Karachi",
    fullName: "Karachi Water and Sewerage Board",
    city: "Karachi",
    province: "Sindh",
    region: "Karachi — all districts",
    portalUrl: "https://www.kwsc.gos.pk/",
    billUrlTemplate: "https://www.kwsc.gos.pk/bill/view?consumerId={id}",
    helpline: "021-111-111-579",
    email: "info@kwsb.gos.pk",
    icon: "droplet",
    colorAccent: "#3B3160",
    accountNumberFormat: "Consumer account / connection number",
    accountNumberDigits: 10,
    description:
      "KWSB (Karachi Water and Sewerage Board) is Pakistan's largest urban water utility, serving over 16 million residents across all seven districts of Karachi. The board issues quarterly and bimonthly bills depending on the consumer category.",
    distinguishingFact:
      "Unlike the Punjab WASAs, which bill monthly, KWSB issues bills on a quarterly or bimonthly cycle depending on the consumer category, and its portal supports looking up a bill directly by consumer ID.",
  },
  {
    id: "wasa-hyderabad",
    acronym: "HESCO-W",
    name: "WASA Hyderabad",
    fullName: "Hyderabad Water and Sanitation Agency",
    city: "Hyderabad",
    province: "Sindh",
    region: "Hyderabad, Latifabad, Qasimabad",
    portalUrl: "https://www.hyswa.gos.pk/",
    helpline: "022-9200000",
    icon: "droplet",
    colorAccent: "#E8760F",
    accountNumberFormat: "Consumer connection number",
    accountNumberDigits: 8,
    description:
      "Hyderabad Water & Sanitation Agency serves Sindh's second-largest city. The agency manages metered and unmetered water connections for domestic, commercial, and industrial consumers across Hyderabad district.",
    distinguishingFact:
      "As Sindh's second water utility after Karachi, Hyderabad's WASA runs its own smaller, independent portal rather than sharing billing infrastructure with KWSB or the Punjab WASAs.",
  },
  {
    id: "wasa-peshawar",
    acronym: "PESCO-W",
    name: "WASA Peshawar",
    fullName: "Peshawar Water and Sanitation Authority",
    city: "Peshawar",
    province: "Khyber Pakhtunkhwa",
    region: "Peshawar, Charsadda, Nowshera",
    portalUrl: "https://www.wasa.gov.pk/",
    helpline: "091-111-000-027",
    icon: "droplet",
    colorAccent: "#453C55",
    accountNumberFormat: "Consumer ID number",
    accountNumberDigits: 9,
    description:
      "Peshawar WASA provides water supply and sanitation services across KPK's provincial capital and nearby districts. The authority is expanding its metering infrastructure to support online billing for all consumer categories.",
    distinguishingFact:
      "Peshawar's water authority is still expanding metered connections, so a meaningful share of consumers remain on unmetered or flat-rate billing rather than consumption-based bills.",
  },
];

export function getWaterProvider(id: string): WaterProvider | undefined {
  return WATER_PROVIDERS.find((p) => p.id === id);
}

export function waterProviderPath(id: string): string {
  return `/water-bill-check/${id}`;
}
