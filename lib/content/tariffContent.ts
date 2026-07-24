/**
 * Tariff cluster content for checkbills.net. Each entry is one URL under `/tariff`.
 * Keeps the cluster's sub-intents and outlines in a single source of truth so
 * pages, JSON-LD, sitemap weights, and internal links stay aligned.
 */

export type TariffArticle = {
  slug: string;
  title: string;
  description: string;
  subIntent: string;
  definition: string;
  sections: { heading: string; body: string[] }[];
  faq: { question: string; answer: string }[];
};

export const TARIFF_ARTICLES: TariffArticle[] = [
  {
    slug: "protected-unprotected-consumer",
    title: "Protected vs Unprotected Consumer — Pakistan Electricity Bill",
    description:
      "Are you a protected or unprotected electricity consumer in Pakistan? See who qualifies, how your status is set, and how it changes what you pay.",
    subIntent: "Understand the protected/unprotected status printed on my bill.",
    definition:
      "A protected consumer is a residential user who has kept monthly consumption at or below 200 units in every one of the last six months; everyone else is treated as unprotected and billed at higher tariff slabs.",
    sections: [
      {
        heading: "How NEPRA defines a protected consumer",
        body: [
          "NEPRA's tariff notifications split residential consumers into two groups so low-income households on single-phase meters receive a softer price. Protected status is held by a domestic consumer whose usage has not exceeded 200 units in any single month across the last six billing cycles.",
          "The DISCO recomputes your status every month based on your meter history. One month of usage above 200 units is enough to move you to unprotected for the next six months.",
        ],
      },
      {
        heading: "Where the status shows up on your bill",
        body: [
          "Look for a label near your tariff code (A-1, A-1a, A-2). A protected consumer typically sees A-1(01)-Protected or a similar marker; unprotected consumers see A-1(02) or higher. The slab rates printed on the reverse of the bill match the marker.",
          "If you believe the marker is wrong, your DISCO's Subdivision Officer (SDO) can request a status review with meter reading history attached.",
        ],
      },
      {
        heading: "Why unprotected rates feel sudden",
        body: [
          "Unprotected slabs start at a higher base rate and climb steeply after 100, 200, 300, 400, 500, 600, and 700 units. A single 250-unit month in summer can push a household to unprotected for the rest of the year and lift the bill sharply even when next-month units drop.",
          "Combine this with FPA (Fuel Price Adjustment) and the monthly hit can look shocking. Our FPA guide explains that component separately.",
        ],
      },
    ],
    faq: [
      {
        question: "How quickly can I return to protected status?",
        answer:
          "After six consecutive months with every month at or below 200 units, your DISCO re-classifies you as protected at the next billing cycle.",
      },
      {
        question: "Do prepaid or Time-of-Use (TOU) consumers get protected status?",
        answer: "No. Protected status is defined for the single-phase residential A-1 tariff; TOU and three-phase consumers are billed on different schedules.",
      },
    ],
  },
  {
    slug: "slab-benefit-explained",
    title: "Electricity Slab Benefit and Slab Jump — How Pakistan Tariff Slabs Work",
    description:
      "How Pakistan's residential slab tariff actually calculates your bill, what slab benefit means, and why a single extra unit can move you into a higher slab and raise every unit above you.",
    subIntent: "Understand how slab rates change my bill and how to avoid slab jumps.",
    definition:
      "A slab is a consumption bucket (0–100, 101–200, 201–300, and so on) with its own per-unit price; the slab benefit means low-volume unprotected users are billed entirely at the lowest slab rate up to 100 units rather than being averaged across slabs.",
    sections: [
      {
        heading: "Slab benefit in plain English",
        body: [
          "For unprotected residential consumers, crossing 100 units in a month removes slab benefit — the entire month's bill is recalculated at each slab rate, not just the units above 100. That is why a bill for 101 units can be dramatically higher than a bill for 99 units.",
          "This design encourages low consumption and is regulator-approved; it is not a DISCO calculation error.",
        ],
      },
      {
        heading: "How to avoid a slab jump",
        body: [
          "Track daily units on your meter display or with the MEPCO/LESCO consumer app. If you are at 180 units on day 25, switch off water heaters and geysers for the last week of the cycle to stay under 200.",
          "Shift heavy loads (AC, iron, pump) to early morning or late night and set AC thermostats to 26 °C to reduce the per-hour draw.",
        ],
      },
      {
        heading: "Slab structure at a glance",
        body: [
          "Typical unprotected slabs: 1–100, 101–200, 201–300, 301–400, 401–500, 501–600, 601–700, 701+. Each slab has its own published per-unit rate plus FPA, ET, TRS, and GST on top.",
          "Always confirm the current rates on the tariff table printed on your bill or on the NEPRA notification for the month — the numbers are revised periodically.",
        ],
      },
    ],
    faq: [
      {
        question: "Does slab benefit apply to protected consumers?",
        answer:
          "Protected users already sit on the cheapest slab structure and do not lose benefit the same way. Their slabs are lower and slower to step up.",
      },
      {
        question: "Does solar net metering affect my slab?",
        answer: "Yes — net metering reduces net units imported from the grid, which can keep you inside a lower slab and preserve slab benefit for unprotected users.",
      },
    ],
  },
  {
    slug: "fpa-fuel-price-adjustment",
    title: "Fuel Price Adjustment (FPA) on Pakistan Electricity Bills",
    description:
      "What FPA is on a Pakistani electricity bill, how NEPRA approves it each month, why it can flip between positive and negative, and how it changes the amount you pay.",
    subIntent: "Understand the FPA line on my bill and why it fluctuates month to month.",
    definition:
      "Fuel Price Adjustment (FPA) is a per-unit surcharge or refund NEPRA approves monthly to reconcile the fuel cost that was actually incurred to generate electricity two months earlier with the reference cost already built into tariffs.",
    sections: [
      {
        heading: "How FPA is calculated",
        body: [
          "Each month, the Central Power Purchasing Agency (CPPA-G) files the previous month's actual generation cost with NEPRA. NEPRA holds a public hearing, reviews the fuel mix (RLNG, coal, hydel, wind, nuclear) and exchange rate, and approves a positive or negative per-unit adjustment that is billed to all DISCO consumers two months later.",
          "Positive FPA means actual fuel was more expensive than the reference; negative FPA means it was cheaper and you receive a refund.",
        ],
      },
      {
        heading: "Where FPA shows on your bill",
        body: [
          "Find the line labelled FPA, F.P.A., or Fuel Price Adjustment near the mid-section of the bill. The per-unit rate is multiplied by your units consumed in the billing month, so FPA on a 700-unit summer bill is much larger than on a 150-unit winter bill even at the same rate.",
        ],
      },
      {
        heading: "Why your FPA feels volatile",
        body: [
          "FPA tracks the rupee, imported fuel prices, plant availability, and hydel flows. A dry spring with low hydel output plus an LNG price spike pushes FPA up; a strong monsoon with cheaper furnace-oil alternatives can push it negative.",
          "It is not a DISCO-level charge and cannot be contested with your local office — it is a regulator-approved national adjustment.",
        ],
      },
    ],
    faq: [
      {
        question: "Is FPA the same on every bill in Pakistan?",
        answer:
          "Yes, the per-unit FPA is identical for all DISCO consumers in the same tariff category for the same month; only the total amount differs because each household uses different units.",
      },
      {
        question: "Are lifeline and protected users exempt from FPA?",
        answer:
          "Lifeline consumers (≤50 units for 6 months) are exempt. Protected consumers typically remain exempt below certain unit thresholds per current NEPRA notifications.",
      },
    ],
  },
  {
    slug: "tv-fee-gst-trs",
    title: "TV Fee, GST, ET, and TRS on Pakistan Electricity Bills",
    description:
      "Plain-English breakdown of the other lines on your Pakistani electricity bill: PTV TV licence fee, GST, Electricity Duty, Tariff Rationalization Surcharge (TRS), Neelum-Jhelum surcharge, and financing cost surcharge.",
    subIntent: "Understand every tax and surcharge line so I know what I'm really paying for.",
    definition:
      "Beyond units × rate, a Pakistani electricity bill adds federal and provincial taxes (GST, ED), government surcharges (TRS, Neelum-Jhelum, financing cost), and a fixed PTV licence fee collected on behalf of the state broadcaster.",
    sections: [
      {
        heading: "GST (General Sales Tax)",
        body: [
          "Federal GST is applied on the cost of electricity (units × tariff + FPA + surcharges). The rate follows the Sales Tax Act and has historically ranged 17%–18%. Lifeline users are exempt.",
        ],
      },
      {
        heading: "Electricity Duty (ED)",
        body: [
          "ED is a provincial levy (typically 1%–1.5% of base tariff) collected by the DISCO for the provincial government. It appears as a separate line and varies slightly between provinces.",
        ],
      },
      {
        heading: "Tariff Rationalization Surcharge (TRS)",
        body: [
          "TRS equalises tariffs across DISCOs — consumers in profitable regions (IESCO, LESCO) effectively subsidise loss-making regions. The per-unit rate is set by NEPRA and appears as TR Surcharge or similar on the bill.",
        ],
      },
      {
        heading: "Neelum-Jhelum and Financing Cost Surcharges",
        body: [
          "Project-specific surcharges fund hydropower projects and the power-sector circular debt repayment. They are applied per unit and shown separately on the bill.",
        ],
      },
      {
        heading: "PTV Fee",
        body: [
          "A fixed monthly fee (currently PKR 35 for domestic consumers, higher for commercial) collected on behalf of Pakistan Television Corporation. It is not linked to your usage and cannot be removed from the bill.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I dispute the PTV fee?",
        answer:
          "The fee is mandated by government notification. Consumers in some categories (for example, mosques, lifeline) have exemptions; ask your DISCO's commercial office for current eligibility.",
      },
      {
        question: "Why did my GST amount jump even though units were similar?",
        answer:
          "GST is a percentage of the total energy charge including FPA and surcharges. A spike in FPA pushes the base higher and therefore the GST number too.",
      },
    ],
  },
];

export function getTariffArticle(slug: string): TariffArticle | undefined {
  return TARIFF_ARTICLES.find((a) => a.slug === slug);
}
