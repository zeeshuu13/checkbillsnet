/**
 * Per-DISCO office directory: head office address plus a short list of the most-searched
 * circle / division offices. Each DISCO splits into Operation Circles which contain Divisions;
 * we list the circle-level anchors here, which is what consumers search for ("LESCO office Lahore").
 */

import { DISCOS, type Disco } from "@/lib/data/discos";

export type DiscoOffice = {
  name: string;
  type: "Head Office" | "Operation Circle" | "Regional Office";
  address: string;
  phone?: string;
};

export type DiscoOfficeProfile = {
  discoId: string;
  headOffice: DiscoOffice;
  circles: DiscoOffice[];
  /** Unit responsible for consumer bill complaints — usually the Customer Services Directorate. */
  consumerServicesNote: string;
};

export const DISCO_OFFICES: DiscoOfficeProfile[] = [
  {
    discoId: "lesco",
    headOffice: { name: "LESCO Head Office", type: "Head Office", address: "22-A Queens Road, Lahore", phone: "042-99205000" },
    circles: [
      { name: "Lahore Central Circle", type: "Operation Circle", address: "Ferozepur Road, Lahore" },
      { name: "Lahore East Circle", type: "Operation Circle", address: "Shalimar Link Road, Lahore" },
      { name: "Lahore North Circle", type: "Operation Circle", address: "Shahdara Town, Lahore" },
      { name: "Lahore West Circle", type: "Operation Circle", address: "Multan Road, Lahore" },
      { name: "Kasur Circle", type: "Operation Circle", address: "Ferozepur Road, Kasur" },
      { name: "Sheikhupura Circle", type: "Operation Circle", address: "Lahore Road, Sheikhupura" },
      { name: "Okara Circle", type: "Operation Circle", address: "M.A. Jinnah Road, Okara" },
    ],
    consumerServicesNote: "Customer Services Directorate handles billing disputes, new connections, and meter replacement requests.",
  },
  {
    discoId: "gepco",
    headOffice: { name: "GEPCO Head Office", type: "Head Office", address: "565/A Model Town, Gujranwala", phone: "055-9200851" },
    circles: [
      { name: "Gujranwala Circle", type: "Operation Circle", address: "Model Town, Gujranwala" },
      { name: "Sialkot Circle", type: "Operation Circle", address: "Paris Road, Sialkot" },
      { name: "Gujrat Circle", type: "Operation Circle", address: "GT Road, Gujrat" },
      { name: "Hafizabad Circle", type: "Operation Circle", address: "Jail Road, Hafizabad" },
      { name: "Mandi Bahauddin Regional", type: "Regional Office", address: "Railway Road, Mandi Bahauddin" },
      { name: "Narowal Regional", type: "Regional Office", address: "Zafarwal Road, Narowal" },
    ],
    consumerServicesNote: "Each circle handles its consumer complaints locally before they escalate to head office.",
  },
  {
    discoId: "fesco",
    headOffice: { name: "FESCO Head Office", type: "Head Office", address: "West Canal Road, Abdullahpur, Faisalabad", phone: "041-9220184" },
    circles: [
      { name: "Faisalabad Circle", type: "Operation Circle", address: "Abdullahpur, Faisalabad" },
      { name: "Sargodha Circle", type: "Operation Circle", address: "University Road, Sargodha" },
      { name: "Jhang Circle", type: "Operation Circle", address: "Jhang Sadar" },
      { name: "Toba Tek Singh Regional", type: "Regional Office", address: "Faisalabad Road, Toba Tek Singh" },
      { name: "Mianwali Regional", type: "Regional Office", address: "Sargodha Road, Mianwali" },
    ],
    consumerServicesNote: "FESCO operates a dedicated Customer Services Directorate at the Abdullahpur head office.",
  },
  {
    discoId: "iesco",
    headOffice: { name: "IESCO Head Office", type: "Head Office", address: "Street No. 40, G-7/4, Islamabad", phone: "051-9252933" },
    circles: [
      { name: "Islamabad Circle", type: "Operation Circle", address: "G-7/4, Islamabad" },
      { name: "Rawalpindi Circle", type: "Operation Circle", address: "Committee Chowk, Rawalpindi" },
      { name: "Attock Circle", type: "Operation Circle", address: "Mall Road, Attock" },
      { name: "Jhelum Circle", type: "Operation Circle", address: "GT Road, Jhelum" },
      { name: "Chakwal Regional", type: "Regional Office", address: "Talagang Road, Chakwal" },
    ],
    consumerServicesNote: "Consumer complaints flow through division, circle, then head office in IESCO's three-tier structure.",
  },
  {
    discoId: "mepco",
    headOffice: { name: "MEPCO Head Office", type: "Head Office", address: "Khanewal Road, Multan", phone: "061-9220171" },
    circles: [
      { name: "Multan Circle", type: "Operation Circle", address: "Khanewal Road, Multan" },
      { name: "Bahawalpur Circle", type: "Operation Circle", address: "Model Town, Bahawalpur" },
      { name: "Dera Ghazi Khan Circle", type: "Operation Circle", address: "Jampur Road, D.G. Khan" },
      { name: "Sahiwal Circle", type: "Operation Circle", address: "Arifwala Road, Sahiwal" },
      { name: "Rahim Yar Khan Circle", type: "Operation Circle", address: "Model Town, Rahim Yar Khan" },
      { name: "Muzaffargarh Regional", type: "Regional Office", address: "Multan Road, Muzaffargarh" },
      { name: "Vehari Regional", type: "Regional Office", address: "Multan Road, Vehari" },
    ],
    consumerServicesNote: "MEPCO is Pakistan's largest DISCO by area; every circle has its own consumer services officer.",
  },
  {
    discoId: "pesco",
    headOffice: { name: "PESCO Head Office", type: "Head Office", address: "WAPDA House, Shami Road, Peshawar", phone: "091-9212400" },
    circles: [
      { name: "Peshawar Circle", type: "Operation Circle", address: "WAPDA House, Peshawar" },
      { name: "Mardan Circle", type: "Operation Circle", address: "Bank Road, Mardan" },
      { name: "Swat Circle", type: "Operation Circle", address: "Mingora, Swat" },
      { name: "Kohat Circle", type: "Operation Circle", address: "KDA, Kohat" },
      { name: "Bannu Regional", type: "Regional Office", address: "Mandan Road, Bannu" },
      { name: "D.I. Khan Regional", type: "Regional Office", address: "East Circular Road, Dera Ismail Khan" },
    ],
    consumerServicesNote: "PESCO consumer services are handled through sub-division offices (SDOs) in each district.",
  },
  {
    discoId: "hazeco",
    headOffice: { name: "HAZECO Head Office", type: "Head Office", address: "Mansehra Road, Abbottabad" },
    circles: [
      { name: "Abbottabad Circle", type: "Operation Circle", address: "Mansehra Road, Abbottabad" },
      { name: "Mansehra Regional", type: "Regional Office", address: "KKH, Mansehra" },
      { name: "Haripur Regional", type: "Regional Office", address: "GT Road, Haripur" },
    ],
    consumerServicesNote: "HAZECO is a newer DISCO carved out of PESCO; head office handles most escalations directly.",
  },
  {
    discoId: "hesco",
    headOffice: { name: "HESCO Head Office", type: "Head Office", address: "WAPDA Offices Complex, Hyderabad", phone: "022-9260139" },
    circles: [
      { name: "Hyderabad Circle", type: "Operation Circle", address: "WAPDA Offices, Hyderabad" },
      { name: "Nawabshah Circle", type: "Operation Circle", address: "Mohni Bazaar, Nawabshah" },
      { name: "Mirpurkhas Circle", type: "Operation Circle", address: "Umerkot Road, Mirpurkhas" },
      { name: "Badin Regional", type: "Regional Office", address: "Thatta Road, Badin" },
    ],
    consumerServicesNote: "HESCO maintains a 24/7 control room at the Hyderabad head office for major outages.",
  },
  {
    discoId: "sepco",
    headOffice: { name: "SEPCO Head Office", type: "Head Office", address: "SEPCO Complex, Bunder Road, Sukkur", phone: "071-9310173" },
    circles: [
      { name: "Sukkur Circle", type: "Operation Circle", address: "Bunder Road, Sukkur" },
      { name: "Larkana Circle", type: "Operation Circle", address: "Station Road, Larkana" },
      { name: "Khairpur Regional", type: "Regional Office", address: "Mir's Palace Road, Khairpur" },
      { name: "Jacobabad Regional", type: "Regional Office", address: "Shahi Bazaar, Jacobabad" },
    ],
    consumerServicesNote: "SEPCO was separated from HESCO in 2012 and operates its own complaint cell at Sukkur head office.",
  },
  {
    discoId: "qesco",
    headOffice: { name: "QESCO Head Office", type: "Head Office", address: "Zarghoon Road, Quetta", phone: "081-9202955" },
    circles: [
      { name: "Quetta Circle", type: "Operation Circle", address: "Zarghoon Road, Quetta" },
      { name: "Sibi Circle", type: "Operation Circle", address: "Jinnah Road, Sibi" },
      { name: "Turbat Regional", type: "Regional Office", address: "Coastal Highway, Turbat" },
      { name: "Zhob Regional", type: "Regional Office", address: "Quetta Road, Zhob" },
      { name: "Khuzdar Regional", type: "Regional Office", address: "Karachi Road, Khuzdar" },
    ],
    consumerServicesNote: "QESCO's service area is Balochistan-wide; remote districts may reach Quetta head office by landline or PMDU.",
  },
  {
    discoId: "tesco",
    headOffice: { name: "TESCO Head Office", type: "Head Office", address: "University Road, Peshawar" },
    circles: [
      { name: "Khyber Regional", type: "Regional Office", address: "Jamrud, Khyber District" },
      { name: "Mohmand Regional", type: "Regional Office", address: "Ghalanai, Mohmand District" },
      { name: "Bajaur Regional", type: "Regional Office", address: "Khar, Bajaur District" },
      { name: "Kurram Regional", type: "Regional Office", address: "Parachinar, Kurram District" },
    ],
    consumerServicesNote: "TESCO serves the former FATA tribal districts; offices are smaller and complaints often route via the Peshawar head office.",
  },
];

export function getDiscoOffice(discoId: string): DiscoOfficeProfile | undefined {
  return DISCO_OFFICES.find((o) => o.discoId === discoId);
}

export function discoListForOfficesHub(): Disco[] {
  const ids = new Set(DISCO_OFFICES.map((o) => o.discoId));
  return DISCOS.filter((d) => ids.has(d.id));
}
