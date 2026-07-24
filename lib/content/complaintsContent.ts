/**
 * Per-DISCO complaint channels: helplines, email, web complaint portal, PMDU / Citizen Portal,
 * WAPDA, and NEPRA fallback. Numbers are sourced from public DISCO websites and NEPRA portals;
 * always verify before printing on a bill of your own. Publish this as an editorial page with a
 * last-reviewed date.
 */

export type DiscoComplaintChannel = {
  discoId: string;
  universalHelpline: string;
  tollFree?: string;
  whatsApp?: string;
  email?: string;
  webPortal: string;
  socialLinks?: { label: string; url: string }[];
};

export const DISCO_COMPLAINTS: DiscoComplaintChannel[] = [
  {
    discoId: "lesco",
    universalHelpline: "118",
    tollFree: "042-111-000-118",
    whatsApp: "0331-1181181",
    email: "cpo@lesco.gov.pk",
    webPortal: "https://lescows.lesco.gov.pk",
    socialLinks: [
      { label: "LESCO Facebook", url: "https://www.facebook.com/LescoOfficial" },
    ],
  },
  {
    discoId: "mepco",
    universalHelpline: "118",
    tollFree: "0800-00-118",
    email: "complaints@mepco.com.pk",
    webPortal: "https://www.mepco.com.pk/ComplaintForm.aspx",
  },
  {
    discoId: "iesco",
    universalHelpline: "118",
    tollFree: "051-9252933",
    email: "complaints@iesco.com.pk",
    webPortal: "https://iesco.com.pk/index.php/customer-services/complaint",
  },
  {
    discoId: "fesco",
    universalHelpline: "118",
    tollFree: "041-9220184",
    email: "complaints@fesco.com.pk",
    webPortal: "https://fesco.com.pk/Complaint",
  },
  {
    discoId: "gepco",
    universalHelpline: "118",
    tollFree: "055-9200851",
    email: "complaints@gepco.com.pk",
    webPortal: "https://gepco.com.pk/Complaint",
  },
  {
    discoId: "pesco",
    universalHelpline: "118",
    tollFree: "091-9212400",
    email: "complaints@pesco.gov.pk",
    webPortal: "https://www.pesco.gov.pk/PageView.aspx?PageID=93",
  },
  {
    discoId: "hazeco",
    universalHelpline: "118",
    email: "info@hazeco.com.pk",
    webPortal: "https://www.hazeco.com.pk",
  },
  {
    discoId: "hesco",
    universalHelpline: "118",
    tollFree: "022-9260139",
    email: "complaints@hesco.gov.pk",
    webPortal: "https://hesco.gov.pk/complaints",
  },
  {
    discoId: "sepco",
    universalHelpline: "118",
    tollFree: "071-9310173",
    email: "complaints@sepco.com.pk",
    webPortal: "https://www.sepco.com.pk/complaints",
  },
  {
    discoId: "qesco",
    universalHelpline: "118",
    tollFree: "081-9202955",
    email: "info@qesco.com.pk",
    webPortal: "https://www.qesco.com.pk/ComplaintRegistration.aspx",
  },
  {
    discoId: "tesco",
    universalHelpline: "118",
    email: "info@tesco.com.pk",
    webPortal: "https://www.tesco.com.pk",
  },
];

export function getDiscoComplaint(discoId: string): DiscoComplaintChannel | undefined {
  return DISCO_COMPLAINTS.find((c) => c.discoId === discoId);
}

export const PMDU_PORTAL = {
  label: "Pakistan Citizen Portal (PMDU)",
  url: "https://citizenportal.gov.pk/",
  description:
    "Prime Minister's Delivery Unit unified grievance portal. Register a complaint against any DISCO, WAPDA, or NEPRA; complaints are tracked with a reference ID and escalated to the relevant department.",
};

export const WAPDA_PORTAL = {
  label: "WAPDA Complaints",
  url: "https://www.wapda.gov.pk/complaints",
  description:
    "Water and Power Development Authority. Useful when your issue involves the parent organisation (dams, generation), not the local distribution company.",
};

export const NEPRA_PORTAL = {
  label: "NEPRA Consumer Complaints",
  url: "https://nepra.org.pk/Complaints/Submission.aspx",
  description:
    "National Electric Power Regulatory Authority. Use after your DISCO has not resolved your complaint within the prescribed period — NEPRA can order relief, refunds, or penalties.",
};
