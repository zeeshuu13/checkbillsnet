export type SolarGuideSection = {
  heading: string;
  paragraphs: string[];
};

export type SolarGuide = {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  sections: SolarGuideSection[];
};

export const SOLAR_GUIDES: SolarGuide[] = [
  {
    slug: "solar-power-basics-pakistan",
    title: "Solar Power Basics in Pakistan — PV, Grid & Your Bill",
    description:
      "Introductory guide to rooftop solar in Pakistan: how PV turns sunlight into usable AC power, how grid-tied systems interact with your DISCO meter, and how to think about savings alongside your official electricity bill.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "What solar does on your roof",
        paragraphs: [
          "Solar photovoltaic (PV) modules convert sunlight into direct current (DC). An inverter converts DC into alternating current (AC) that matches the grid frequency your home already uses—typically the same voltage class as your existing connection.",
          "In a common grid-tied layout, the solar system runs in parallel with the DISCO supply. Your loads use solar first when production is high; when production is low, you import from the grid. Exact behaviour depends on inverter settings, protection, and your approved net-metering arrangement.",
        ],
      },
      {
        heading: "Why your bill still matters",
        paragraphs: [
          "Solar changes how many units you buy from the grid, not the fact that DISCO tariffs, taxes, and fixed charges remain defined under NEPRA notifications and your tariff category. Always use your printed or duplicate bill as the reference for slab movement, FPA, and payment deadlines.",
          "CheckBills.net helps you read the official duplicate bill; solar economics sit on top of that same tariff structure. Treat estimates from online calculators as illustrative only.",
        ],
      },
      {
        heading: "Next steps",
        paragraphs: [
          "If you are considering net metering, read the policy summary and application checklist guides in this series. For commercial categories, review the commercial tariff and TOU alignment guides before sizing equipment.",
        ],
      },
    ],
  },
  {
    slug: "nepra-net-metering-overview",
    title: "NEPRA Net Metering in Pakistan — Overview for Consumers",
    description:
      "High-level explanation of net metering under Pakistan’s regulatory framework: what gets exported, how credits are conceptualised, and why DISCO-level implementation matters.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "What net metering is meant to do",
        paragraphs: [
          "Net metering allows eligible consumers to connect an on-site generation facility (typically rooftop solar) and exchange energy with the grid through a certified meter arrangement. Surplus generation can offset grid imports over a billing period according to approved rules—not a cash purchase guarantee from the DISCO.",
          "Regulatory documents and DISCO procedures are updated over time. For binding requirements, rely on the latest NEPRA determinations and your DISCO’s published net-metering forms and technical standards.",
        ],
      },
      {
        heading: "Why your DISCO is central",
        paragraphs: [
          "Each distribution company applies the framework with local checks: protection settings, transformer capacity, inspection, and meter type. Two households in different cities can face different timelines even with similar kW sizes.",
          "Outages, safety, and account disputes still route through your DISCO—not through a third-party website. Keep helpline numbers from your printed bill for escalation.",
        ],
      },
    ],
  },
  {
    slug: "residential-solar-tariffs-explained",
    title: "Residential Solar & Electricity Tariffs — How They Fit Together",
    description:
      "How domestic tariff categories, slab rates, and fixed charges relate to rooftop solar savings and net-metering credits in Pakistan.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Tariff category stays with your connection",
        paragraphs: [
          "Your residential tariff class (A-1 and subcategories, protected vs unprotected where applicable) defines how energy charges and minimum charges are applied. Solar does not automatically change that class; it changes how many kWh you import.",
          "Slab progression still matters for imported units. Strong solar months may keep you in lower slabs; weak months (e.g. heavy AC use with low sun) may still push imports up.",
        ],
      },
      {
        heading: "Reading the bill after solar",
        paragraphs: [
          "Look for net-metering or adjustment lines as your DISCO labels them, alongside import kWh and export kWh if your meter registers separately. Compare month-to-month with weather and load, not a single snapshot.",
        ],
      },
    ],
  },
  {
    slug: "commercial-electricity-tariffs-pakistan",
    title: "Commercial Electricity Tariffs in Pakistan — Context for Solar",
    description:
      "Plain-language notes on commercial (A-2) and similar categories: demand charges, time-of-use, and why commercial solar ROI differs from residential.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "What makes commercial bills different",
        paragraphs: [
          "Commercial and small-business connections often include demand (kW) or time-of-use (TOU) components that residential slabs do not emphasise. Peak demand in the evening can dominate cost even when total kWh is moderate.",
          "Solar production peaks near midday; commercial load may peak in early evening or late afternoon depending on the business. That mismatch affects self-consumption value and export potential.",
        ],
      },
      {
        heading: "Sizing for tariff shape",
        paragraphs: [
          "A good commercial study combines interval load data (if available), tariff windows, and proposed inverter behaviour. Oversizing without load alignment can waste export capacity.",
        ],
      },
    ],
  },
  {
    slug: "industrial-tou-solar-alignment",
    title: "Industrial Tariffs, TOU & Solar Production Alignment",
    description:
      "How industrial time-of-use windows and peak demand charges interact with solar generation curves in Pakistan.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "TOU and the solar curve",
        paragraphs: [
          "Industrial TOU meters charge different rates across peak, shoulder, and off-peak blocks. Solar often overlaps the midday shoulder or off-peak more than the evening peak—when factories may still run heavy loads.",
          "Battery storage or load shifting can improve alignment with expensive TOU blocks, but adds capital and maintenance cost.",
        ],
      },
      {
        heading: "Practical takeaway",
        paragraphs: [
          "Industrial solar economics should be modelled with your actual tariff schedule and demand history, not a generic rupee-per-kWh guess.",
        ],
      },
    ],
  },
  {
    slug: "solar-net-metering-policy-consumer",
    title: "Solar Net Metering Policy — What Consumers Should Know",
    description:
      "Consumer-friendly summary of net metering policy themes: eligibility, capacity limits, and the importance of approved equipment and DISCO inspection.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Eligibility and capacity",
        paragraphs: [
          "Policy documents typically cap eligible capacity and restrict equipment to certified inverters and protection schemes. Limits evolve—verify the latest published limit for your DISCO before you purchase hardware.",
          "Single-phase and three-phase homes may have different practical ceilings based on service capacity and transformer loading.",
        ],
      },
      {
        heading: "Compliance is not optional",
        paragraphs: [
          "Unauthorized connection of generation without approval can violate safety and billing rules. Always follow the formal application path and obtain a sanctioned diagram where required.",
        ],
      },
    ],
  },
  {
    slug: "net-metering-application-checklist",
    title: "Net Metering Application — Document & Step Checklist",
    description:
      "Checklist-style guide for preparing a net metering application: typical documents, single-line diagrams, and coordination with your installer and DISCO.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Before you apply",
        paragraphs: [
          "Confirm your latest electricity bill, CNIC, proof of ownership or tenancy (as DISCO requires), and a technical proposal from a certified installer. You may need a single-line diagram (SLD) and equipment datasheets.",
          "Ask your DISCO for the current application pack—forms and fee schedules change.",
        ],
      },
      {
        heading: "After submission",
        paragraphs: [
          "Expect inspection, meter change or reprogramming, and a commissioning letter. Keep copies of approvals and warranty cards for inverter and modules.",
        ],
      },
    ],
  },
  {
    slug: "solar-panels-plates-explained-beginners",
    title: "Solar Plates (Panels) Explained — Beginner’s Guide",
    description:
      "What people mean by solar plates in Pakistan, how modules are rated, and how to compare basic specifications before buying.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Solar plates = PV modules",
        paragraphs: [
          "In everyday Urdu/English mix, solar plates or solar plates refer to photovoltaic panels mounted on a frame. Each module has a DC power rating in watts under standard test conditions (STC).",
          "Real output varies with temperature, dust, angle, and shading. A 10 kWp array rarely produces 10 kW all day—expect a bell-shaped curve centred on noon.",
        ],
      },
      {
        heading: "Quality signals",
        paragraphs: [
          "Look for IEC-style testing references, manufacturer warranty split (product vs performance), and local installer support. Avoid unknown brands with no traceable warranty.",
        ],
      },
    ],
  },
  {
    slug: "solar-panel-types-mono-poly-perc",
    title: "Solar Panel Types — Mono, Poly & PERC in Pakistan",
    description:
      "Compare monocrystalline, polycrystalline, and PERC technologies for rooftop projects: efficiency, aesthetics, and heat behaviour.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Technology differences",
        paragraphs: [
          "Monocrystalline cells usually offer higher efficiency and a uniform black look; polycrystalline cells are often bluish and may have slightly lower efficiency per square metre.",
          "PERC (Passivated Emitter Rear Cell) is a design improvement that can boost efficiency on mono or poly bases. In hot climates, check temperature coefficients and degradation claims.",
        ],
      },
      {
        heading: "Choosing for your roof",
        paragraphs: [
          "If roof space is limited, higher-efficiency modules can help. If space is abundant, cost per watt may matter more than peak efficiency.",
        ],
      },
    ],
  },
  {
    slug: "solar-inverter-sizing-home-pakistan",
    title: "Solar Inverter Sizing for Homes in Pakistan",
    description:
      "How inverter AC output relates to module DC capacity, clipping, and grid limits for residential net-metered systems.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "DC vs AC ratio",
        paragraphs: [
          "Installers often pair a slightly larger DC array with a smaller AC inverter to save cost—some clipping on the coolest brightest days may be acceptable if annual yield is optimised.",
          "Inverter size must still align with DISCO-approved net-metering kW and your service capacity.",
        ],
      },
      {
        heading: "String vs micro",
        paragraphs: [
          "String inverters are common for simple roofs; micro-inverters or optimisers help with partial shading. Discuss shading honestly before you lock the design.",
        ],
      },
    ],
  },
  {
    slug: "grid-tie-solar-vs-hybrid-battery",
    title: "Grid-Tie Solar vs Hybrid (Battery) Systems in Pakistan",
    description:
      "Compare grid-tied solar with hybrid systems that include batteries: backup during outages, cost, and maintenance.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Grid-tie only",
        paragraphs: [
          "A pure grid-tied system typically shuts down or isolates when the grid fails—so you do not energise dead lines during a DISCO outage. It is usually the lowest cost and simplest path.",
          "Battery-free designs do not provide night backup unless paired with other sources.",
        ],
      },
      {
        heading: "Hybrid with batteries",
        paragraphs: [
          "Hybrid inverters and lithium batteries can power critical loads during load shedding—at significantly higher upfront cost and with battery replacement cycles. Size batteries for realistic backup hours, not the whole house on full AC.",
        ],
      },
    ],
  },
  {
    slug: "electricity-bill-savings-rooftop-solar",
    title: "Electricity Bill Savings with Rooftop Solar — Realistic Expectations",
    description:
      "How to estimate savings from solar: self-consumption, import reduction, and net-metering credits—without confusing marketing promises.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Where savings come from",
        paragraphs: [
          "Every kWh you self-consume avoids buying that kWh at your current tariff (including variable charges that apply). Every exported kWh may earn a credit or adjustment depending on your net-metering rules and billing cycle.",
          "Savings swing with season, dust, and household habits. Compare year-one estimates with conservative assumptions.",
        ],
      },
      {
        heading: "Use your bill as baseline",
        paragraphs: [
          "Pull 12 months of duplicate bills from the official PITC flow to understand monthly kWh and slab trends before you trust a rooftop survey.",
        ],
      },
    ],
  },
  {
    slug: "solar-payback-period-pakistan",
    title: "Solar Payback Period in Pakistan — What Affects ROI",
    description:
      "Factors that shorten or lengthen payback: tariff escalation assumptions, system cost, financing cost, and maintenance.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Simple payback math",
        paragraphs: [
          "Divide net installed cost by annual bill savings to get a rough payback in years. If financing adds interest, include finance charges in the net cost.",
          "Tariff increases can improve payback on paper, but they are not guaranteed—stress-test with flat tariffs too.",
        ],
      },
      {
        heading: "Hidden costs",
        paragraphs: [
          "Include inverter replacement reserves, cleaning, and any insurance. Exclude payback claims that ignore inverter end-of-life.",
        ],
      },
    ],
  },
  {
    slug: "peak-hours-solar-self-consumption",
    title: "Peak Hours & Solar Self-Consumption in Pakistan",
    description:
      "Why evening peak tariffs matter even when solar peaks at noon—and how load shifting, appliance scheduling, and small storage choices affect what you actually save.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "The timing mismatch",
        paragraphs: [
          "Solar production is strongest during daylight hours, roughly 9am to 4pm depending on season and roof orientation. Many households spike demand after sunset when cooling and cooking load rises—exactly when expensive on-peak or TOU blocks may apply on some connections.",
          "Shifting flexible loads (water heating, washing machines, pool pumps, daytime ironing) into solar hours can raise self-consumption without adding a single extra panel. The value of a kWh you use directly from your own array is usually higher than the credit you would get for exporting it, so timing matters as much as system size.",
        ],
      },
      {
        heading: "What self-consumption actually changes on your bill",
        paragraphs: [
          "Self-consumption is the share of solar energy you use as it is generated, instead of exporting it to the grid. A higher self-consumption ratio generally means fewer units imported at your normal tariff and less reliance on however your DISCO values exported units—which can be less favourable than the retail rate you avoid by using solar directly.",
          "Two households with identical panel counts can see different savings purely because one runs its geyser, iron, and washing machine mid-day while the other runs them in the evening. Before assuming a bigger system is the answer, check whether load scheduling alone would move the needle.",
        ],
      },
      {
        heading: "Practical scheduling ideas",
        paragraphs: [
          "Common candidates for shifting into daylight hours include electric water heating, laundry, dishwashing, ironing, and charging power banks, cordless tools, or an EV if you have one. Kitchen appliances used for meal prep can sometimes move earlier without disrupting routines.",
          "Smart plugs or simple timers on your inverter/monitoring app can automate this. Some hybrid inverters let you set priority rules (e.g., charge a small battery buffer first, then export). If your household's evening peak is unavoidable—cooking dinner, air conditioning after sunset—a battery buffer sized for a few key evening hours can do more for comfort than an oversized solar array chasing exports it may not be credited for at full value.",
        ],
      },
    ],
  },
  {
    slug: "net-metering-bill-credit-adjustments",
    title: "Net Metering on Your Bill — Credits & Adjustments",
    description:
      "How net-metering results may appear on DISCO bills: import/export registers, net energy, reconciliation concepts, and what to do when the numbers look wrong.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Reading the lines",
        paragraphs: [
          "Your bill may show imported units, exported units, and a net adjustment depending on meter type and billing software. Labels differ by DISCO—some print separate import/export registers, others print a single net figure after internal reconciliation.",
          "If something looks wrong, gather photos of the meter display during a clear day (showing both registers if visible) and contact your DISCO with your reference number and net-metering agreement details.",
        ],
      },
      {
        heading: "Bi-directional meters vs simple netting",
        paragraphs: [
          "A true bi-directional (net) meter records import and export separately, then the billing system nets them for the period, often carrying any export surplus forward as a credit against future bills rather than paying cash. Older or misconfigured setups sometimes only track import, which can under-credit genuine exports—another reason to confirm your meter type at commissioning.",
          "Ask your installer or DISCO which register type was installed and how the export credit is expressed on your bill (as adjusted units, a rupee credit line, or a carried-forward balance) so you know what to check each month.",
        ],
      },
      {
        heading: "When the numbers do not match your expectations",
        paragraphs: [
          "Common causes of a mismatch include a meter reading error, a change in tariff category, seasonal production swings you did not account for, or a delay in the DISCO's back-office reconciliation after commissioning. Compare at least two to three consecutive bills before assuming a fault—one odd month is often explained by weather or a billing cycle date shift.",
          "If the discrepancy persists, escalate in writing (email or the DISCO's complaint portal) referencing your net-metering agreement number, and keep copies of every bill and meter photo until it is resolved.",
        ],
      },
    ],
  },
  {
    slug: "feed-in-tariff-vs-net-metering-pakistan",
    title: "Feed-in Tariff vs Net Metering in Pakistan — Concepts",
    description:
      "Clarify the difference between selling all energy at a feed-in rate versus netting imports and exports under net-metering rules, and which one typically applies to a household rooftop system.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Different mechanisms",
        paragraphs: [
          "Feed-in tariffs (FiT) typically pay for all generation at a defined rate, separate from what you consume—every unit produced is sold, and every unit consumed is bought, often through separate meters or registers. Net metering instead offsets your own consumption with your own production first, and only the surplus is exported and credited under approved rules.",
          "Pakistan's consumer rooftop framework is commonly discussed and implemented as net metering; verify any project-specific regime (such as larger commercial or IPP-scale arrangements that may reference feed-in style contracts) with your DISCO and a qualified lawyer before signing large contracts.",
        ],
      },
      {
        heading: "Which one applies to a typical household",
        paragraphs: [
          "For the overwhelming majority of residential and small-commercial rooftop installations in Pakistan, net metering—not a feed-in tariff—is the relevant mechanism. That means your economics depend heavily on self-consumption (see the related guide on peak hours and self-consumption), since offsetting your own retail-rate usage is usually worth more than the export credit alone.",
          "Larger generation projects, dedicated solar farms, or bulk power producers may operate under different commercial arrangements that resemble feed-in structures, but these are a different regulatory track from the net-metering path an individual homeowner applies for through their DISCO.",
        ],
      },
      {
        heading: "Why the distinction matters when comparing quotes",
        paragraphs: [
          "Some sales pitches blur the two concepts to make projected returns look better than what net metering actually delivers. If a quote assumes every exported unit is paid at the same rate as your import tariff, ask the installer to show which mechanism that assumption is based on and whether it matches your DISCO's current net-metering rules.",
        ],
      },
    ],
  },
  {
    slug: "rooftop-solar-maintenance-home",
    title: "Rooftop Solar Maintenance for Homes in Pakistan",
    description:
      "Cleaning dust, seasonal checks, inspecting mounts, monitoring inverter alerts, and when to call a professional for a residential rooftop system.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Routine care",
        paragraphs: [
          "Dust after dry spells can cut output noticeably—gentle rinsing with safety precautions may help; follow installer guidance on water pressure, timing (early morning or evening, never on hot panels), and whether your specific frame and roof type tolerate rinsing at all. Check for loose DC connectors only if you are trained; untrained handling of live DC wiring is a safety hazard.",
          "Monitor inverter error codes and daily/monthly yield ratios through the manufacturer's app or display; sudden or gradual drops compared with the same month last year warrant a service visit rather than an assumption that it is just \"a cloudy month.\"",
        ],
      },
      {
        heading: "Seasonal checks for Pakistan's climate",
        paragraphs: [
          "Before and after monsoon season, inspect mounting bolts, cable glands, and roof penetrations for water ingress or corrosion; heavy rain can also wash dust off panels naturally, which sometimes shows up as a temporary output bump. During the dustiest pre-monsoon months, cleaning frequency may need to increase.",
          "After major dust storms or heat waves, look for discoloration, hot spots, or visible micro-cracks on panel glass, and check that rooftop wildlife (birds, rodents) has not damaged cabling or junction boxes—a common but under-discussed cause of unexplained yield drops.",
        ],
      },
      {
        heading: "When to call a professional",
        paragraphs: [
          "Call your installer or a qualified technician for any DC-side fault, repeated inverter shutdowns, visible burn marks or unusual smells near the inverter or combiner box, or if yield drops by more than roughly 10-15% without an obvious weather explanation. Keep your installation's commissioning report, warranty cards, and single-line diagram on hand—professionals move faster with that paperwork available.",
        ],
      },
    ],
  },
  {
    slug: "solar-electrical-safety-ac-dc",
    title: "Solar Electrical Safety — AC, DC & Shutdown Basics",
    description:
      "Non-technical safety basics for homeowners: why DC wiring is not DIY, common hazard signs, emergency shutdown steps, and what shutdown procedures mean during maintenance.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Respect DC and AC zones",
        paragraphs: [
          "Solar arrays produce live DC whenever the sun shines—even on a cloudy day—so only qualified installers should open combiner boxes or touch string wiring. AC-side work connecting the inverter output to your household circuit also needs a licensed electrician, since it interacts with your existing wiring and the DISCO meter.",
          "Know where your inverter's AC isolator and DC isolators are located, but do not operate or bypass them without training; isolators are meant to be used by installers during service, not as a routine on/off switch for daily use.",
        ],
      },
      {
        heading: "Warning signs that mean stop and call a professional",
        paragraphs: [
          "Burning smells, visible scorch marks, buzzing or crackling sounds near the inverter or combiner box, repeated fault codes, or a DC arc (a small flash or spark at a connector) are all signs to stop using the system and call your installer immediately rather than investigating yourself.",
          "Loose or corroded connectors, damaged cable insulation, or rodent chew marks on cabling should also be treated as urgent—these are common causes of DC arc-fault fires in rooftop installations worldwide, not just a cosmetic issue.",
        ],
      },
      {
        heading: "What an emergency shutdown means",
        paragraphs: [
          "Most residential inverters have a documented shutdown sequence: typically switch off the AC isolator first, then the DC isolator, and never assume the array is de-energised just because the inverter display is off—exposed DC conductors can remain live in daylight even with the inverter powered down.",
          "Keep your installer's emergency contact number, and if there is ever a fire risk, treat it like any electrical fire: do not use water, and inform first responders that rooftop solar is present, since it may still be live during daylight hours even after the main supply is cut.",
        ],
      },
    ],
  },
  {
    slug: "commercial-rooftop-solar-pakistan",
    title: "Commercial Rooftop Solar in Pakistan — Planning Notes",
    description:
      "Higher-level planning for shops, offices, and warehouses: structural checks, load profiles, coordination with DISCO demand charges, O&M, and insurance considerations.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Structural and electrical",
        paragraphs: [
          "Flat roofs need ballast or penetration plans reviewed by a structural engineer, factoring in wind loads and the added dead weight of racking, panels, and cabling over the building's lifetime—not just at installation. Check existing cable routes and spare room in distribution panels for solar breakers, and confirm the building's earthing system meets current standards before tying in new equipment.",
          "Coordinate with your accountant for depreciation and tax treatment if applicable, since commercial assets are often treated differently from consumer purchases for accounting purposes.",
        ],
      },
      {
        heading: "Load profile and demand-charge coordination",
        paragraphs: [
          "Commercial and industrial tariffs often include demand (kW) charges that solar production may not reduce much if your peak demand occurs outside solar hours (early morning start-up loads, evening closing routines, or equipment that runs regardless of sunlight). Before sizing a system, review at least 12 months of interval or monthly demand data if your DISCO provides it, so the design targets your actual demand pattern rather than a generic assumption.",
          "For businesses with variable hours (retail, warehousing, manufacturing shifts), model separate weekday/weekend or seasonal load profiles—self-consumption value can differ sharply between a five-day office and a seven-day retail outlet.",
        ],
      },
      {
        heading: "Operations, maintenance, and insurance",
        paragraphs: [
          "Commercial arrays typically justify a formal operations and maintenance (O&M) contract covering cleaning schedules, inverter monitoring, and response times for faults—downtime on a commercial system has a direct revenue impact, unlike a home rooftop. Ask installers what O&M packages they offer and what response time is guaranteed.",
          "Check whether your existing property or business insurance covers rooftop solar equipment, or whether a rider is needed for fire, theft, or storm damage; also confirm liability coverage during installation and maintenance work performed by contractors on your roof.",
        ],
      },
    ],
  },
  {
    slug: "solar-financing-options-pakistan",
    title: "Solar Financing & Leasing Options in Pakistan — Overview",
    description:
      "How bank loans, leases, installer instalment plans, and green financing schemes may affect ownership, warranty responsibility, and payback for a rooftop solar purchase.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Know who owns the system",
        paragraphs: [
          "Under a lease or loan, the asset may belong to the lender or leasing company until payoff, even though it sits on your roof and appears on your electricity connection. Warranty claims and net-metering paperwork should follow whatever the contract specifies—confirm in writing who is named as the system owner on the net-metering application, since DISCOs generally register the agreement against the account holder, not necessarily the financier.",
          "Compare total cost of ownership including insurance, early repayment penalties, and what happens to the loan or lease if you sell the property before payoff.",
        ],
      },
      {
        heading: "Common routes used in Pakistan",
        paragraphs: [
          "Options typically available include commercial bank loans (some banks have run renewable-energy or green financing windows with preferential terms at various times—check current offers directly with banks, as schemes change), installer-arranged instalment plans, and straightforward cash purchase. Leasing structures are less common for small residential systems than for larger commercial installations.",
          "Whichever route you choose, ask for the effective annual cost (including markup, processing fees, and any insurance bundled into the plan) rather than comparing only the advertised monthly instalment, so you can fairly weigh it against a cash-purchase payback estimate.",
        ],
      },
      {
        heading: "What to check before signing",
        paragraphs: [
          "Confirm the manufacturer and installer warranty terms survive a change in financing arrangement, get the full repayment schedule in writing, and clarify whether the financier's name will appear on any government or DISCO paperwork in a way that could complicate future net-metering transfers if you move house.",
        ],
      },
    ],
  },
  {
    slug: "nepra-renewable-energy-policy-context",
    title: "NEPRA & Renewable Energy Policy — Context for Consumers",
    description:
      "High-level context on how NEPRA fits into renewable energy policy, how policy changes may affect existing net-metering consumers, and where to find authoritative updates, without substituting legal advice.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Regulatory role",
        paragraphs: [
          "The National Electric Power Regulatory Authority (NEPRA) sets and reviews tariffs and regulatory frameworks for licensed distribution and generation entities; individual DISCOs then implement those frameworks locally, which is why practical experience (timelines, forms, inspection steps) can vary by area even under the same national policy. Consumers should read public determinations and notifications on NEPRA's own channels for the binding text, rather than relying on summaries alone—including the summaries in this guide series.",
          "This guide is educational only; consult a qualified professional or lawyer for project finance decisions, contract disputes, or anything with meaningful money at stake.",
        ],
      },
      {
        heading: "How policy changes can affect existing consumers",
        paragraphs: [
          "Net-metering rules, capacity limits, and buy-back terms have been revised over time in various jurisdictions worldwide, and Pakistan's framework is not static either. When policies change, a common consumer question is whether existing, already-commissioned installations are \"grandfathered\" under the terms they signed up for, or migrated to new terms. This distinction is determined by the specific regulatory text and your signed net-metering agreement, not by general assumption—so keep your original agreement and approval letter on file indefinitely.",
          "If you are considering an installation now partly because of a specific policy provision (a capacity limit, a credit mechanism, a rate), treat that provision as subject to change and avoid financial plans that only work if today's rules never move.",
        ],
      },
      {
        heading: "Staying updated",
        paragraphs: [
          "Check NEPRA's official website and your DISCO's public notices periodically, especially before submitting a new application or making a large equipment purchase. Installer sales material is not a substitute for the primary regulatory text when the details materially affect your decision.",
        ],
      },
    ],
  },
  {
    slug: "solar-net-metering-faq-pakistan",
    title: "Solar Net Metering FAQ — Pakistan",
    description:
      "Short answers to frequent questions: capacity, batteries, billing, and whom to contact.",
    datePublished: "2026-03-01",
    sections: [
      {
        heading: "Common questions",
        paragraphs: [
          "Do I need batteries for net metering? Usually not—grid-tied net metering works without storage, but storage can add backup. Will solar remove my fixed charges? No—fixed charges and taxes may still apply.",
          "Who approves my connection? Your DISCO applies the framework under NEPRA rules; keep your reference number handy for all correspondence.",
        ],
      },
      {
        heading: "Still stuck?",
        paragraphs: [
          "Use your official duplicate bill to confirm tariff category and contact details, then escalate through DISCO channels.",
        ],
      },
    ],
  },
];

export function getSolarGuideBySlug(slug: string): SolarGuide | undefined {
  return SOLAR_GUIDES.find((g) => g.slug === slug);
}

export function getAllSolarGuideSlugs(): string[] {
  return SOLAR_GUIDES.map((g) => g.slug);
}
