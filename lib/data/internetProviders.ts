export type InternetProvider = {
  id: string;
  name: string;
  fullName: string;
  type: "DSL" | "FTTH" | "Cable" | "Fixed-Wireless" | "Multi";
  coverage: string;
  cities: string;
  portalUrl: string;
  helpline: string;
  email?: string;
  icon: string;
  colorAccent: string;
  accountIdFormat: string;
  maxSpeed: string;
  technology: string;
  description: string;
  billFrequency: "Monthly" | "Quarterly" | "Monthly / Quarterly";
  taxInfo: string;
  /** A real, provider-specific fact that distinguishes this ISP's bill/account setup from the others. */
  distinguishingFact: string;
};

export const INTERNET_PROVIDERS: InternetProvider[] = [
  {
    id: "ptcl",
    name: "PTCL",
    fullName: "Pakistan Telecommunication Company Limited",
    type: "Multi",
    coverage: "Nationwide",
    cities: "All major Pakistani cities and towns",
    portalUrl: "https://epay.ptcl.net.pk/",
    helpline: "1218",
    email: "csc@ptcl.net.pk",
    icon: "wifi",
    colorAccent: "#B4530A",
    accountIdFormat: "10-digit landline / account number",
    maxSpeed: "100 Mbps (FTTH)",
    technology: "DSL, FTTH (Fibre), EVO 4G, Landline",
    description:
      "PTCL is Pakistan's largest fixed-line telecom provider and a subsidiary of Etisalat. It offers DSL broadband, FTTH fibre, EVO wireless, and landline services to millions of subscribers nationwide. Bills are issued monthly and available on the PTCL ePay portal using your 10-digit landline number.",
    billFrequency: "Monthly",
    taxInfo: "FED 19.5% + WHT (12.5% filers / 25% non-filers) + AIT",
    distinguishingFact:
      "PTCL bills typically combine your broadband subscription with landline rental on a single invoice, since most PTCL internet connections are still tied to a copper telephone line — even where the data itself runs over FTTH.",
  },
  {
    id: "nayatel",
    name: "Nayatel",
    fullName: "Nayatel (Pvt.) Limited",
    type: "FTTH",
    coverage: "Regional",
    cities: "Islamabad, Rawalpindi, Peshawar, Abbottabad, Haripur, Mansehra",
    portalUrl: "https://billing.nayatel.com/",
    helpline: "051-111-629-283",
    email: "support@nayatel.com",
    icon: "globe",
    colorAccent: "#3B3160",
    accountIdFormat: "Nayatel account ID (printed on bill)",
    maxSpeed: "1 Gbps (FTTH)",
    technology: "FTTH (Fibre-to-the-Home)",
    description:
      "Nayatel is Pakistan's premier FTTH provider, recognised for its high-speed fibre-optic network primarily serving Islamabad and Rawalpindi. It has expanded to Peshawar, Abbottabad, and surrounding areas. Bills are monthly and accessible via the dedicated Nayatel billing portal.",
    billFrequency: "Monthly",
    taxInfo: "FED 19.5% + WHT + Sales Tax as applicable",
    distinguishingFact:
      "Nayatel connections often carry a one-time installation/security deposit on the first invoice, and many households bundle internet with Nayatel's IPTV and home-phone service on the same bill.",
  },
  {
    id: "stormfiber",
    name: "StormFiber",
    fullName: "StormFiber by Cybernet",
    type: "FTTH",
    coverage: "Multi-city",
    cities: "Karachi, Lahore, Islamabad, Faisalabad, Hyderabad, Multan, Peshawar",
    portalUrl: "https://my.stormfiber.com.pk/",
    helpline: "0800-44444",
    icon: "bolt",
    colorAccent: "#332B54",
    accountIdFormat: "StormFiber account ID / username",
    maxSpeed: "500 Mbps (FTTH)",
    technology: "FTTH (Fibre-to-the-Home)",
    description:
      "StormFiber, operated by Cybernet, is one of Pakistan's fastest-growing fibre-optic ISPs with a presence in seven major cities. It offers unlimited data plans on a pure fibre network. Monthly bills are managed through the My StormFiber self-service portal.",
    billFrequency: "Monthly",
    taxInfo: "FED 19.5% + AIT + applicable WHT",
    distinguishingFact:
      "StormFiber is one of the few Pakistani ISPs to market most residential plans as 'unlimited' with no fair-use data cap, and day-to-day billing is managed mainly through the My StormFiber self-care app rather than SMS.",
  },
  {
    id: "transworld",
    name: "Transworld",
    fullName: "Transworld Home (TWA Internet Services)",
    type: "FTTH",
    coverage: "Multi-city",
    cities: "Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad",
    portalUrl: "https://transworldhome.com/my-account/",
    helpline: "021-111-897-897",
    icon: "globe",
    colorAccent: "#B4530A",
    accountIdFormat: "Transworld account number",
    maxSpeed: "300 Mbps (FTTH)",
    technology: "FTTH / Fibre Ethernet",
    description:
      "Transworld Home offers fibre broadband and is part of one of Pakistan's largest international bandwidth providers. The ISP serves residential and SME customers in major metros, with billing and account management available through the Transworld Home customer portal.",
    billFrequency: "Monthly",
    taxInfo: "FED 19.5% + WHT as per income tax status",
    distinguishingFact:
      "Transworld Home is run by the same group that supplies wholesale international bandwidth to several other Pakistani ISPs, and in some cities it bundles fibre internet with an IPTV service on the same account.",
  },
  {
    id: "wateen",
    name: "Wateen",
    fullName: "Wateen Telecom",
    type: "Fixed-Wireless",
    coverage: "Multi-city",
    cities: "Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Hyderabad, Multan",
    portalUrl: "https://www.wateen.net/customer-care",
    helpline: "021-111-111-222",
    icon: "wifi",
    colorAccent: "#A04A08",
    accountIdFormat: "Wateen subscriber ID",
    maxSpeed: "100 Mbps",
    technology: "Fixed Wireless (WiMAX / LTE)",
    description:
      "Wateen Telecom is a subsidiary of Abu Dhabi Group offering fixed-wireless broadband across major Pakistani cities. It serves residential and enterprise customers, with self-care options available through the Wateen customer care portal.",
    billFrequency: "Monthly",
    taxInfo: "FED 19.5% + WHT + AIT where applicable",
    distinguishingFact:
      "Wateen's network began as WiMAX fixed-wireless and has since been substantially upgraded to LTE, so your bill and modem hardware may reference either technology depending on when your connection was installed.",
  },
  {
    id: "optix",
    name: "Optix",
    fullName: "Optix Internet Services",
    type: "FTTH",
    coverage: "Regional",
    cities: "Karachi (select areas)",
    portalUrl: "https://www.optix.com.pk/",
    helpline: "021-111-678-498",
    icon: "lightbulb",
    colorAccent: "#E8760F",
    accountIdFormat: "Optix account ID",
    maxSpeed: "1 Gbps",
    technology: "FTTH (Fibre-to-the-Home)",
    description:
      "Optix is a Karachi-based FTTH provider delivering gigabit-capable fibre services to select areas of the city. Known for competitive pricing on high-speed fibre packages, Optix bills monthly via its customer self-service portal.",
    billFrequency: "Monthly",
    taxInfo: "FED + applicable taxes",
    distinguishingFact:
      "Optix is a newer, Karachi-only fibre operator, so its billing portal and support footprint are smaller in scale than nationwide ISPs — confirm your area is serviceable before relying on its coverage.",
  },
  {
    id: "jazz-broadband",
    name: "Jazz",
    fullName: "Jazz Home Broadband (Mobilink)",
    type: "Fixed-Wireless",
    coverage: "Nationwide",
    cities: "All major cities — wherever Jazz 4G LTE coverage exists",
    portalUrl: "https://www.jazz.com.pk/myjazz/",
    helpline: "111",
    icon: "smartphone",
    colorAccent: "#463A72",
    accountIdFormat: "Jazz SIM number or MyJazz account",
    maxSpeed: "100 Mbps (LTE)",
    technology: "4G LTE Fixed Wireless",
    description:
      "Jazz offers fixed-wireless home broadband using its nationwide 4G LTE network. Jazz Home users manage bills through the MyJazz app. Packages vary by speed tier and data cap. Bills are generated monthly and sent via SMS and email.",
    billFrequency: "Monthly",
    taxInfo: "FED 19.5% + WHT (12.5% filers / 25% non-filers)",
    distinguishingFact:
      "Jazz Home Broadband runs over the same 4G LTE network as Jazz mobile SIMs, so billing, top-ups, and account management all happen inside the MyJazz app rather than a separate broadband-only portal.",
  },
  {
    id: "linkdotnet",
    name: "LinkDotNet",
    fullName: "Link Direct Internet Services (Pvt.) Ltd.",
    type: "DSL",
    coverage: "Multi-city",
    cities: "Karachi, Lahore, Islamabad, Hyderabad, Quetta, Sukkur",
    portalUrl: "https://www.linkdotnet.com.pk/portal/",
    helpline: "0800-00546",
    icon: "plug",
    colorAccent: "#4C4079",
    accountIdFormat: "LinkDotNet account number / username",
    maxSpeed: "50 Mbps (DSL/VDSL)",
    technology: "DSL / ADSL / VDSL",
    description:
      "LinkDotNet is one of Pakistan's oldest ISPs with a presence in major metropolitan areas. It offers DSL and VDSL broadband with a self-care portal for bill viewing and payment history.",
    billFrequency: "Monthly",
    taxInfo: "FED 19.5% + AIT + WHT",
    distinguishingFact:
      "LinkDotNet is one of Pakistan's longer-running ISPs and still serves a meaningful base of customers on copper-based DSL/VDSL rather than fibre, so your available speed depends heavily on your distance from the local exchange.",
  },
];

export function getInternetProvider(id: string): InternetProvider | undefined {
  return INTERNET_PROVIDERS.find((p) => p.id === id);
}

export function internetProviderPath(id: string): string {
  return `/internet-bill-check/${id}`;
}
