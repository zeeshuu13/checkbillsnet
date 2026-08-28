export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  description: string;
  keywords: string[];
  /** Structured content: headings + paragraphs for rich SEO pages */
  sections: BlogSection[];
  /** CTA text shown at bottom */
  ctaText?: string;
  /** Hero illustration shown under the article header */
  heroImage?: { src: string; alt: string };
};

export type BlogSection = {
  heading?: string;
  headingLevel?: "h2" | "h3";
  paragraphs: string[];
  listItems?: string[];
  /** Optional supporting illustration rendered after this section's content */
  image?: { src: string; alt: string; caption?: string };
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-check-electricity-bill-online-pakistan",
    title: "Check Your Electricity Bill Online",
    date: "2026-03-01",
    description:
      "See your electricity bill online in Pakistan in under a minute — enter your reference number, view the official duplicate, and download or print it free.",
    keywords: ["check electricity bill online Pakistan", "duplicate bill Pakistan", "PITC bill check"],
    ctaText: "Check your electricity bill now",
    sections: [
      {
        paragraphs: [
          "Every DISCO bill in Pakistan — MEPCO in Multan, LESCO in Lahore, PESCO in Peshawar, or any of the other eight — sits on the same backend: the Power Information Technology Company's (PITC) centralized portal at bill.pitc.com.pk. That single detail is what makes online bill checking possible at all: you don't need a separate login for each company, just the reference number printed on your paper bill.",
          "CheckBills.net queries that same PITC backend directly, so the bill you see here is the identical duplicate you'd get from the official portal — just without the DISCO selection screen and slower page loads.",
        ],
      },
      {
        heading: "What You Need to Check Your Bill Online",
        headingLevel: "h2",
        paragraphs: [
          "To check your electricity bill online, you only need one thing: your reference number. This is a 10–14 digit number printed on every electricity bill you receive. No account registration, no login, no password — just your reference number.",
        ],
        listItems: [
          "Your 10–14 digit reference number (found on your printed bill)",
          "A smartphone, tablet, or computer with internet access",
          "Know which DISCO (distribution company) supplies your electricity",
        ],
      },
      {
        heading: "Step-by-Step: How to Check Your Electricity Bill",
        headingLevel: "h2",
        paragraphs: [
          "Follow these simple steps to check your electricity bill online using CheckBills.net:",
        ],
        listItems: [
          "Visit CheckBills.net or go directly to your DISCO's bill check page (e.g., MEPCO Bill Check)",
          "Enter your 10–14 digit reference number in the input field",
          "Select your distribution company (DISCO) from the dropdown if on the homepage",
          "Click 'Check Bill' or 'View Bill' to load your duplicate bill",
          "Your bill will load directly from the official PITC portal",
          "Use your browser's print option (Ctrl+P) to save as PDF or print a hard copy",
        ],
      },
      {
        heading: "Where to Find Your Reference Number",
        headingLevel: "h2",
        paragraphs: [
          "The reference number is usually located in the top section of your electricity bill, near your consumer name and address. It may be labeled as 'Reference No.', 'Consumer Reference', or similar. The number is purely numeric (digits only) and typically ranges from 10 to 14 characters.",
          "If your physical bill is lost or faded, check your SMS alerts from your DISCO, previous bank payment receipts, or contact your DISCO's helpline for assistance. The reference number usually stays the same unless you have a meter change or account modification.",
        ],
      },
      {
        heading: "Supported Distribution Companies",
        headingLevel: "h2",
        paragraphs: [
          "CheckBills.net supports all major Pakistani electricity distribution companies through the PITC portal:",
        ],
        listItems: [
          "MEPCO — Multan Electric Power Company (South Punjab)",
          "LESCO — Lahore Electric Supply Company (Lahore division)",
          "FESCO — Faisalabad Electric Supply Company",
          "IESCO — Islamabad Electric Supply Company",
          "GEPCO — Gujranwala Electric Power Company",
          "PESCO — Peshawar Electric Supply Company",
          "HESCO — Hyderabad Electric Supply Company",
          "SEPCO — Sukkur Electric Power Company",
          "QESCO — Quetta Electric Supply Company",
          "TESCO — Tribal Electric Supply Company",
          "HAZECO — Hazara Electric Supply Company",
        ],
      },
      {
        heading: "Tips for a Smooth Bill Check Experience",
        headingLevel: "h2",
        paragraphs: [
          "To avoid errors when checking your bill online, double-check every digit of your reference number before submitting. Make sure you have selected the correct DISCO — using the wrong company will show an error from the PITC portal. Bills are usually updated a few days after your meter reading date, so very new bills may not appear immediately.",
        ],
      },
    ],
  },
  {
    slug: "what-is-fpa-in-electricity-bill",
    title: "What FPA Means on Your Electricity Bill",
    date: "2026-03-05",
    description:
      "FPA (Fuel Price Adjustment) explains why your Pakistani electricity bill changes even when usage doesn't. See how it's calculated and what it means for you.",
    keywords: ["FPA electricity bill", "fuel price adjustment Pakistan", "electricity bill calculation Pakistan"],
    ctaText: "Check your latest electricity bill",
    sections: [
      {
        paragraphs: [
          "Two bills with almost identical units consumed can still differ by hundreds of rupees, and the reason is usually one line: FPA, or Fuel Price Adjustment. It's a monthly surcharge (or occasionally a refund) NEPRA approves on top of your base tariff rate, and it moves independently of how much electricity you actually used.",
        ],
      },
      {
        heading: "What Does FPA Stand For, and Who Sets It?",
        headingLevel: "h2",
        paragraphs: [
          "FPA stands for Fuel Price Adjustment. Each month, the Central Power Purchasing Agency (CPPA-G) reports the actual cost of generating electricity — the fuel mix of RLNG, furnace oil, coal, hydel, and imported power — to NEPRA. NEPRA compares that actual cost against the reference fuel cost already built into the base tariff and approves a per-unit adjustment. Because of the reporting and hearing cycle, the FPA you pay in a given month typically reflects generation costs from about two months earlier, not the current month's fuel mix.",
          "When actual fuel costs run higher than the reference, you get a positive FPA charge. When cheaper hydel or a stronger rupee brings costs down, NEPRA can approve a negative FPA — a credit that lowers your bill below the base tariff.",
        ],
      },
      {
        heading: "How FPA Affects Your Bill",
        headingLevel: "h2",
        paragraphs: [
          "FPA is typically calculated on a per-unit (kWh) basis and multiplied by the total units you consumed during the billing period. For example, if the FPA rate is Rs. 2.50 per unit and you consumed 200 units, the FPA charge on your bill would be Rs. 500.",
          "This is why two consecutive bills with similar unit consumption can show significantly different totals. The underlying tariff rate stays the same, but the FPA component fluctuates based on market fuel prices and NEPRA decisions.",
        ],
      },
      {
        heading: "Why Does FPA Change Every Month?",
        headingLevel: "h2",
        paragraphs: [
          "International fuel prices — particularly crude oil, LNG (liquefied natural gas), and coal — fluctuate based on global supply and demand. Pakistan imports a significant portion of its energy fuels, so international price movements directly impact the cost of generating electricity domestically.",
          "Additionally, the energy mix varies: during some months, more expensive thermal generation is used (especially in summer when demand peaks), while in other months, cheaper hydro power is more available. These variations result in different FPA charges month to month.",
        ],
      },
      {
        heading: "How to Read FPA on Your Bill",
        headingLevel: "h2",
        paragraphs: [
          "On most DISCO bills, FPA appears as a separate line item, often listed under adjustments or surcharges. Look for labels like 'FPA', 'Fuel Price Adj.', or 'Fuel Charges Adjustment'. Some bills bundle it into the overall unit charge, making it less visible. If you are unsure, compare the per-unit rate on your bill with the standard tariff rate — the difference often represents the FPA component.",
        ],
      },
      {
        heading: "Can You Dispute FPA Charges?",
        headingLevel: "h2",
        paragraphs: [
          "No — the per-unit FPA rate is a NEPRA-approved national adjustment, identical for every consumer in the same tariff category regardless of which DISCO bills them, so it cannot be disputed at your local office. Lifeline consumers (residential users who have stayed at or below roughly 50 units for six consecutive months) are generally exempt from FPA under current NEPRA notifications, so if you're a very low-usage household and still see an FPA line, it's worth asking your DISCO to confirm your lifeline status.",
          "What you can dispute is the units your FPA was calculated on. Since FPA = per-unit rate x units consumed, an inflated meter reading inflates the FPA charge along with the base bill. Contact your DISCO's customer service with your reference number and request a meter check if the units look wrong. For the full mechanics of how FPA interacts with slabs, GST, and surcharges, see our tariff-cluster deep dive on Fuel Price Adjustment.",
        ],
      },
    ],
  },
  {
    slug: "how-to-pay-electricity-bill-jazzcash-easypaisa",
    title: "Pay Electricity Bill via JazzCash or Easypaisa",
    date: "2026-03-10",
    description:
      "Complete guide to paying Pakistani electricity bills through JazzCash and Easypaisa mobile wallets. Works for MEPCO, LESCO, and all DISCOs.",
    keywords: ["pay electricity bill JazzCash", "pay bill Easypaisa", "online bill payment Pakistan"],
    ctaText: "View your bill before paying",
    sections: [
      {
        paragraphs: [
          "JazzCash and Easypaisa both settle electricity bill payments through the same backend as your bank's app: the 1Link utility-billing network, which every DISCO in Pakistan connects to. That's why the steps in both apps are almost identical, and why the reference number that works on one channel works on all of them.",
        ],
      },
      {
        heading: "Paying Through JazzCash",
        headingLevel: "h2",
        paragraphs: [
          "JazzCash makes electricity bill payment straightforward. Open the JazzCash app on your phone, navigate to the 'Bill Payment' or 'Utility Bills' section, and select 'Electricity'. Choose your distribution company (MEPCO, LESCO, FESCO, etc.) from the list, enter your consumer reference number, and the app will automatically fetch the payable amount.",
          "Review the consumer name and bill amount carefully before confirming the payment. After successful payment, save the transaction receipt — you can find it in your JazzCash transaction history. Payment usually reflects in the DISCO system within 24–48 hours.",
        ],
      },
      {
        heading: "Paying Through Easypaisa",
        headingLevel: "h2",
        paragraphs: [
          "Easypaisa follows a similar process. Open the Easypaisa app, tap on 'Bill Payment', select 'Electricity', and choose your DISCO. Enter your reference or consumer number as prompted. The app will display the bill amount and consumer details for you to verify.",
          "Confirm the payment and keep a screenshot of the confirmation screen. Easypaisa also sends an SMS confirmation that serves as your payment receipt. If you do not receive confirmation within a few minutes, check your transaction history before attempting another payment to avoid double payment.",
        ],
      },
      {
        heading: "Important Tips for Mobile Wallet Payments",
        headingLevel: "h2",
        paragraphs: ["Follow these best practices to ensure smooth bill payments:"],
        listItems: [
          "Always verify the consumer name and amount match your bill before confirming",
          "Ensure sufficient balance in your wallet before starting the payment",
          "Pay before the due date to avoid late payment surcharges",
          "Save your transaction ID or receipt screenshot",
          "If payment fails, wait a few minutes before retrying",
          "Check your bill on CheckBills.net first to know the exact amount due",
        ],
      },
      {
        heading: "Alternative Payment Methods",
        headingLevel: "h2",
        paragraphs: [
          "Besides JazzCash and Easypaisa, you can also pay electricity bills through banking apps (HBL, UBL, Meezan, etc.), ATMs, and physical post office or bank branches. Some DISCOs also accept payments at authorized collection centers. The reference number on your bill is your universal payment identifier across all channels.",
        ],
      },
    ],
  },
  {
    slug: "how-to-reduce-electricity-bill-pakistan",
    title: "10 Ways to Reduce Your Electricity Bill",
    date: "2026-03-15",
    description:
      "Ten practical ways to lower your electricity bill in Pakistan — inverter tips, peak-hour habits, solar options, and smart usage changes that save money.",
    keywords: [
      "reduce electricity bill Pakistan",
      "save electricity Pakistan",
      "high electricity bill solution",
      "lower bijli bill",
    ],
    ctaText: "Check your current bill amount",
    sections: [
      {
        paragraphs: [
          "Most of a Pakistani household's summer bill comes down to two things stacking on top of each other: how many units the AC alone burns through, and which slab those units push you into. Cut units enough to stay a slab lower, and the saving is bigger than the unit reduction alone would suggest — because the entire month gets billed at the lower rate once you're back under the threshold. The ten changes below are ranked roughly by how much they actually move that number, not by how easy they are to write about.",
        ],
      },
      {
        heading: "1. Switch to Inverter Technology Appliances",
        headingLevel: "h2",
        paragraphs: [
          "Inverter air conditioners, refrigerators, and washing machines use variable-speed compressors that adjust power consumption based on actual load. An inverter AC can save 40–60% electricity compared to a conventional (fixed-speed) unit. Yes, inverter appliances cost more upfront, but the monthly savings typically pay for the difference within 1–2 years.",
          "When shopping for appliances, look for the energy efficiency label. A 5-star rated appliance will consume significantly less electricity than a 1-star or unrated unit.",
        ],
      },
      {
        heading: "2. Avoid Peak Hours (7 PM – 11 PM)",
        headingLevel: "h2",
        paragraphs: [
          "In Pakistan, electricity demand peaks between 7 PM and 11 PM, especially during summer. While Time-of-Use (TOU) metering is not universal yet, running heavy appliances (washing machines, irons, water pumps) during off-peak hours reduces load on the grid and can lower costs if you are on a TOU tariff.",
          "Simple habit changes — like doing laundry in the morning or ironing clothes in the afternoon — can add up to noticeable savings over a billing period.",
        ],
      },
      {
        heading: "3. Use LED Lighting Throughout Your Home",
        headingLevel: "h2",
        paragraphs: [
          "If you still have incandescent or CFL bulbs, replace them with LED lights immediately. LED bulbs use up to 80% less electricity and last 10–15 times longer. A single LED bulb (9W) produces the same light as a 60W incandescent bulb — that is a huge saving when multiplied across every light fixture in your home.",
        ],
      },
      {
        heading: "4. Optimize Your AC Usage",
        headingLevel: "h2",
        paragraphs: [
          "Air conditioning is typically the single largest electricity consumer in Pakistani homes. Setting your AC to 26°C instead of 18°C can reduce energy consumption by 20–30%. Use the timer function to avoid running the AC all night. Keep windows and doors closed while the AC is on, and clean filters monthly for optimal efficiency.",
          "If your room gets direct sunlight, use curtains or blinds during the day to reduce heat gain — your AC will not have to work as hard to cool the space.",
        ],
      },
      {
        heading: "5. Unplug Standby Electronics and Idle UPS Chargers",
        headingLevel: "h2",
        paragraphs: [
          "A UPS left on trickle-charge, a router, a set-top box, and a phone charger left in the socket each draw a few watts around the clock even when nothing is 'in use' — usually 5-15 watts combined per outlet cluster, which adds up to 3-10 units a month across a household with several TVs and UPS units. It's a small line item next to a 300-unit AC load, but it's also the only one on this list that costs nothing and takes zero behavioral change once you've fitted a switched power strip.",
        ],
      },
      {
        heading: "6. Consider Solar Panels",
        headingLevel: "h2",
        paragraphs: [
          "Solar energy is becoming increasingly practical in Pakistan, with abundant sunshine in most regions. A 5 kW solar system can cover most of a typical household's electricity needs. With net metering policies, you can even sell excess power back to the grid and receive credits on your bill.",
          "While the initial investment (Rs. 800,000 – 1,500,000 for a 5 kW system) is significant, many families recover the cost within 3–5 years through bill savings. Government-backed financing schemes and easy installment plans from solar companies are making it more accessible.",
        ],
      },
      {
        heading: "7. Maintain Your Appliances Regularly",
        headingLevel: "h2",
        paragraphs: [
          "Dirty filters, dusty coils, and worn-out seals force appliances to work harder and consume more electricity. Clean your AC filters monthly, defrost your refrigerator regularly, and check door seals. A well-maintained appliance runs more efficiently and lasts longer.",
        ],
      },
      {
        heading: "8. Batch Heavy Appliance Cycles Instead of Running Them Half-Full",
        headingLevel: "h2",
        paragraphs: [
          "A washing machine or iron uses roughly the same electricity whether the load is half full or full, so two half-loads a week cost close to double one full load. The same logic applies to running an iron for five separate small batches of clothes instead of one session. None of this requires new equipment — it's purely about batching, and it's the one habit change on this list that costs literally nothing to start today.",
        ],
      },
      {
        heading: "9. Insulate Your Home",
        headingLevel: "h2",
        paragraphs: [
          "Poor insulation means your cooling and heating systems work overtime. In Pakistan's hot climate, heat-reflective paint on rooftops, proper window insulation, and even false ceilings can significantly reduce the indoor temperature and your AC workload. White or light-colored roof paint alone can reduce indoor temperatures by 5–8°C.",
        ],
      },
      {
        heading: "10. Monitor Your Consumption Regularly",
        headingLevel: "h2",
        paragraphs: [
          "Check your electricity bill regularly using CheckBills.net to track your unit consumption month by month. If you notice a sudden spike, investigate immediately — it could be a faulty appliance, a meter issue, or simply a change in habits. Early detection prevents costly surprises.",
          "Keep a simple log of your monthly units consumed. This awareness alone often motivates families to adopt better electricity habits.",
        ],
      },
      {
        heading: "Understanding Your Bill to Save More",
        headingLevel: "h2",
        paragraphs: [
          "Beyond these tips, understanding how your bill is calculated — slab rates, FPA charges, taxes, and surcharges — helps you make informed decisions. Pakistan uses a progressive slab system where the per-unit rate increases as consumption rises. Staying within lower slabs can save significantly on per-unit costs.",
          "Use our bill check tool to view your current bill, and read our guide on understanding FPA charges to learn more about the various components of your electricity statement.",
        ],
      },
    ],
  },
  {
    slug: "understanding-electricity-bill-pakistan",
    title: "Understanding Your Electricity Bill",
    date: "2026-03-20",
    description:
      "A clear breakdown of every section on your Pakistani electricity bill — units, slabs, FPA, taxes and surcharges — explained in plain English.",
    keywords: [
      "electricity bill calculation Pakistan",
      "how to read electricity bill",
      "electricity tariff slabs Pakistan",
    ],
    ctaText: "Check your bill details now",
    sections: [
      {
        paragraphs: [
          "A Pakistani electricity bill packs in a consumer info block, a meter reading table, slab-rate charges, FPA, half a dozen taxes and surcharges, and a due date — all on one page, with little explanation of what each line actually means. Here's what each section is, in the order it appears on a typical DISCO bill.",
        ],
      },
      {
        heading: "Consumer Information Section",
        headingLevel: "h2",
        paragraphs: [
          "The top of your bill shows your consumer details: name, address, reference number, meter number, tariff category, and connection load. Your reference number (10–14 digits) is the key identifier for checking bills online. The tariff category (domestic, commercial, industrial) determines your rate structure.",
        ],
      },
      {
        heading: "Units Consumed and Meter Reading",
        headingLevel: "h2",
        paragraphs: [
          "This section shows your current and previous meter readings. The difference between the two is your 'units consumed' (measured in kWh). One unit equals one kilowatt-hour — the energy consumed by a 1000-watt appliance running for one hour. If you have a 100W fan running 10 hours, that is 1 unit.",
          "Peak and off-peak readings may appear separately if you have a Time-of-Use (TOU) meter. Peak hours generally carry higher rates.",
        ],
      },
      {
        heading: "Tariff Slabs and Charges",
        headingLevel: "h2",
        paragraphs: [
          "Pakistan uses a progressive slab-based tariff system for domestic consumers. The more units you consume, the higher the per-unit rate. For example, units from 1–100 are charged at a lower rate than units from 301–700. This encourages conservation — heavy users pay disproportionately more per unit.",
          "The exact slab rates are determined by NEPRA and updated periodically. Your bill may show the breakdown of charges across different slabs depending on your total consumption.",
        ],
      },
      {
        heading: "FPA, Taxes, and Surcharges",
        headingLevel: "h2",
        paragraphs: [
          "Beyond the basic unit charges, your bill includes several additional components: FPA (Fuel Price Adjustment), GST (General Sales Tax), Electricity Duty, PTV Fee, NJ Surcharge, FC Surcharge, and possibly others. These government-mandated charges can add 15–30% to your base bill amount.",
          "FPA fluctuates monthly based on fuel costs, while taxes are typically percentage-based. Understanding these components helps explain why your bill varies even with consistent usage.",
        ],
      },
      {
        heading: "Due Date and Late Payment Surcharge",
        headingLevel: "h2",
        paragraphs: [
          "Every bill has a due date and a 'last date' after which a late payment surcharge (LPS) applies. Paying after the due date typically adds a percentage-based penalty to your bill. Always check the due date on your duplicate bill and pay before it to avoid unnecessary charges.",
        ],
      },
    ],
  },
  {
    slug: "peak-hours-electricity-pakistan",
    title: "Peak Hours: Who Actually Pays More",
    date: "2026-03-22",
    description:
      "Peak hours on Pakistani TOU meters run 7 PM-11 PM. But most domestic consumers are on a flat-rate A-1 tariff and don't pay a peak rate at all — here's who actually does.",
    keywords: [
      "peak hours electricity Pakistan",
      "off-peak hours Pakistan",
      "time of use electricity Pakistan",
      "TOU meter Pakistan",
    ],
    ctaText: "Check your bill and units consumed",
    sections: [
      {
        paragraphs: [
          "\"Peak hours 7-11 PM\" gets repeated everywhere, but it only changes your bill if you actually have a Time-of-Use (TOU) meter — and most Pakistani households don't. The overwhelming majority of domestic connections are billed on the flat-rate A-1 tariff, where a unit costs the same at 8 AM and 8 PM. TOU pricing is built for, and mainly assigned to, commercial (C2/C3) and industrial connections with three-phase meters and higher sanctioned loads.",
        ],
      },
      {
        heading: "Do You Even Have a TOU Meter?",
        headingLevel: "h2",
        paragraphs: [
          "Check your bill's tariff code, not the clock. If it reads A-1 or A-1(01)/A-1(02) — the standard single-phase domestic code — you are on flat-rate billing and the 7-11 PM window is irrelevant to your total. TOU meters show separate 'peak units' and 'off-peak units' line items on the bill instead of a single 'units consumed' figure; if your bill only has one consumption number, you don't have one.",
          "Some newer smart-meter rollouts have started offering optional domestic TOU plans in limited feeders, but this is still the exception, not the default, for residential consumers.",
        ],
      },
      {
        heading: "If You Are on a TOU Tariff: 7 PM-11 PM Is the Expensive Window",
        headingLevel: "h2",
        paragraphs: [
          "For C2/C3 commercial and industrial TOU consumers, peak hours are 7:00 PM-11:00 PM, when national grid demand is highest and generation leans more heavily on expensive thermal plants. Off-peak (11 PM-7 PM the next day) is billed at a lower per-unit rate. Shifting production schedules, water pumps, or heavy machinery outside that four-hour window is where TOU billing actually rewards you — the saving shows up as a separate, smaller number in the 'peak units' line on next month's bill.",
        ],
      },
      {
        heading: "Why This Matters Even on a Flat-Rate Bill",
        headingLevel: "h2",
        paragraphs: [
          "Even without TOU pricing, running heavy appliances in the 7-11 PM window still costs you indirectly: it's the same window when national load-shedding risk and voltage sag are highest in many feeders, since everyone's AC, iron, and water pump are drawing at once. Pre-cooling a room before 7 PM, ironing in the afternoon, and running the washing machine in the morning reduce strain on your local transformer even if the per-unit rate on your bill doesn't change.",
        ],
        listItems: [
          "Pre-cool rooms with AC before 7 PM so the compressor cycles less during the evening spike",
          "Iron clothes and run washing machines in the morning or early afternoon",
          "Use timers on water pumps and geysers to avoid the 7-11 PM window",
          "Charge UPS batteries during the day when the grid is under less load",
        ],
      },
      {
        heading: "Check Your Tariff Category on CheckBills.net",
        headingLevel: "h2",
        paragraphs: [
          "Your reference number brings up your official bill, including the tariff code that tells you whether TOU pricing applies at all. If you run a shop, workshop, or small factory and are unsure whether switching to a TOU commercial tariff would help, ask your DISCO's commercial office for a load and usage-pattern review before committing — the switch usually requires a meter change.",
        ],
      },
    ],
  },
  {
    slug: "why-electricity-bill-high-in-summer-pakistan",
    title: "Why Your Electricity Bill Spikes in Summer",
    date: "2026-06-10",
    description:
      "Find out why Pakistani electricity bills jump sharply in summer months. Covers AC load, higher FPA, slab jumps, and practical ways to control the spike.",
    keywords: [
      "electricity bill high in summer Pakistan",
      "summer bijli bill zyada",
      "AC electricity bill Pakistan",
      "summer FPA electricity bill",
      "why is my bill so high",
    ],
    ctaText: "Check how many units your bill shows this month",
    heroImage: {
      src: "/images/blog/summer-bill-spike-hero.svg",
      alt: "Illustration of a rising electricity bill chart next to a sun and air conditioner representing summer usage spikes",
    },
    sections: [
      {
        paragraphs: [
          "Every year between May and September, millions of Pakistani households open their electricity bill and are shocked to see it has doubled or even tripled compared to winter months. If you are asking 'why is my bill so high this month' during summer, you are not alone — this is one of the most searched electricity questions in Pakistan every summer.",
          "The jump is not a billing error in most cases. It is the combined effect of higher air conditioner usage, a progressive slab tariff that punishes higher consumption, and a fuel price adjustment (FPA) that tends to rise when thermal generation increases during peak demand season.",
        ],
      },
      {
        heading: "1. Air Conditioners Are the Single Biggest Driver",
        headingLevel: "h2",
        paragraphs: [
          "A single 1.5-ton AC running 8 hours a day can consume 300–450 units a month on its own — more than an entire household's winter consumption. Running two or three ACs, even for a few hours each, easily pushes a home from the 200-unit slab into the 400 or 700-unit slab, where the per-unit rate is significantly higher.",
          "This is why a household that used 180 units in February can suddenly consume 550+ units in June — not because habits changed dramatically, but because cooling load is now active for most of the day and night.",
        ],
      },
      {
        heading: "2. You Jump Into a Higher Tariff Slab",
        headingLevel: "h2",
        paragraphs: [
          "Pakistan's domestic tariff is slab-based: the more units you consume, the higher the rate on the additional units. Crossing from the 200-unit slab into the 300, 400, or 700-unit slab does not just add a proportional amount to your bill — the rate on every unit above the threshold increases, and in some structures the higher rate applies retroactively to the whole bill. This is why summer bills can feel disproportionately larger than the increase in actual usage would suggest.",
        ],
        image: {
          src: "/images/blog/summer-usage-chart.svg",
          alt: "Bar chart showing electricity unit consumption rising from winter through summer months",
          caption: "Typical seasonal unit consumption pattern for a Pakistani household",
        },
      },
      {
        heading: "3. FPA (Fuel Price Adjustment) Tends to Rise in Summer",
        headingLevel: "h2",
        paragraphs: [
          "During peak summer demand, the national grid relies more heavily on expensive thermal (furnace oil, LNG, coal) generation to meet the load that hydro and other cheaper sources cannot cover. This pushes up the average fuel cost per unit, which shows up as a higher FPA surcharge on your bill. Read our detailed guide on what is FPA in electricity bill if you want the full breakdown of this charge.",
        ],
      },
      {
        heading: "4. Fridge, Freezer, and Water Pump Also Work Harder",
        headingLevel: "h2",
        paragraphs: [
          "It is not just ACs. Refrigerators and freezers cycle more often in high ambient heat to maintain internal temperature, water pumps may run longer due to higher household water usage, and geysers (in some regions) still see use in the evenings. Each of these adds incremental units that compound with AC usage.",
        ],
      },
      {
        heading: "How Much Can You Realistically Save?",
        headingLevel: "h2",
        paragraphs: ["A few adjustments can meaningfully soften the summer spike without giving up cooling comfort:"],
        listItems: [
          "Set AC temperature to 26°C instead of 18–20°C — saves roughly 20–30% of AC power draw",
          "Use AC timers so it switches off a few hours after you fall asleep",
          "Service and clean AC filters/coils every month — a dirty unit uses up to 25% more power",
          "Close curtains during peak daylight hours to reduce heat gain before turning on the AC",
          "Stagger usage of heavy appliances (washing machine, iron) instead of running them alongside the AC",
        ],
      },
      {
        heading: "Check Your Bill Before You Panic",
        headingLevel: "h2",
        paragraphs: [
          "Before assuming a meter fault, check your exact units consumed and compare them month over month using your reference number on CheckBills.net. A genuine jump in units, multiplied by a higher slab rate and a higher FPA, fully explains most 'sudden' summer bill increases. If your units are similar to last month but the amount is drastically different, contact your DISCO's helpline and request a meter reading verification.",
        ],
      },
    ],
  },
  {
    slug: "how-to-read-electricity-meter-pakistan",
    title: "Reading Your Meter: Digital vs Analog",
    date: "2026-06-15",
    description:
      "Learn how to read analog and digital electricity meters in Pakistan, understand kWh units, and verify your bill matches your actual meter reading.",
    keywords: [
      "how to read electricity meter Pakistan",
      "digital meter reading Pakistan",
      "analog meter reading",
      "kWh unit calculation Pakistan",
      "electricity meter number",
    ],
    ctaText: "Compare your meter reading with your latest bill",
    heroImage: {
      src: "/images/blog/electricity-meter-types-hero.svg",
      alt: "Side-by-side illustration comparing an analog dial electricity meter and a digital LCD electricity meter",
    },
    sections: [
      {
        paragraphs: [
          "Most Pakistani households never look closely at their actual electricity meter — they simply rely on the bill that arrives every month. But knowing how to read your meter is one of the most useful skills for catching billing errors, tracking real-time usage, and understanding exactly where your units go. Meters in Pakistan come in two main types: analog (electromechanical) meters and digital (electronic) meters, and each is read differently.",
        ],
      },
      {
        heading: "Types of Electricity Meters Used in Pakistan",
        headingLevel: "h2",
        paragraphs: [
          "Older connections, especially in rural areas and older urban buildings, still use analog meters with a spinning aluminum disc and mechanical dial pointers. Most DISCOs have been rolling out digital meters with LCD/LED displays over the past several years, and some newer installations include smart meters capable of remote reading and Time-of-Use (TOU) tracking.",
        ],
      },
      {
        heading: "How to Read an Analog (Dial) Meter",
        headingLevel: "h2",
        paragraphs: [
          "An analog meter has a row of small dials, each with a pointer that moves clockwise or counter-clockwise. To read it correctly:",
        ],
        listItems: [
          "Read the dials from left to right",
          "Note the number the pointer has most recently passed (not the number it is closest to)",
          "If a pointer sits between two numbers, always take the lower number",
          "Adjacent dials often rotate in opposite directions — this is normal for gear-driven analog meters",
          "Write down all digits in order to get your total units reading (in kWh)",
        ],
      },
      {
        heading: "How to Read a Digital Meter",
        headingLevel: "h2",
        paragraphs: [
          "Digital meters are far simpler to read — they display the cumulative units consumed directly on an LCD screen, usually labeled 'kWh' or 'Total'. Some digital and smart meters cycle through multiple screens automatically (showing voltage, current, and cumulative units in sequence), so wait a few seconds if the first screen you see does not show total kWh.",
        ],
        image: {
          src: "/images/blog/digital-meter-display.svg",
          alt: "Close-up illustration of a digital electricity meter LCD screen showing a kWh unit reading",
          caption: "Digital meters display the total cumulative kWh reading directly on the LCD screen",
        },
      },
      {
        heading: "Understanding What a 'Unit' (kWh) Actually Means",
        headingLevel: "h2",
        paragraphs: [
          "One unit equals one kilowatt-hour (kWh) — the energy used by a 1,000-watt appliance running continuously for one hour. So a 100-watt fan running for 10 hours uses exactly 1 unit. A 1.5-ton inverter AC (roughly 1,200–1,500 watts on average load) running for 8 hours can use close to 10–12 units in a single day, which explains why AC-heavy months push consumption so much higher.",
        ],
      },
      {
        heading: "How to Cross-Check Your Bill Against Your Meter",
        headingLevel: "h2",
        paragraphs: [
          "Take your current meter reading and subtract the 'previous reading' shown on your latest bill — the result should match the 'units consumed' figure on the bill (allowing for a few days' difference since the meter reading date and your bill generation date are not identical). If there is a large, unexplained mismatch, note down both readings with the date and contact your DISCO's complaint center to request a re-check. You can view your official bill anytime using your reference number on CheckBills.net.",
        ],
      },
      {
        heading: "Meter Number vs Reference Number — Don't Confuse Them",
        headingLevel: "h2",
        paragraphs: [
          "Your meter number (printed on the meter itself) is different from the 10–14 digit reference number printed on your bill, which is what you use to check or pay bills online. The meter number rarely changes unless the meter is physically replaced, while the reference number is tied to your consumer account.",
        ],
      },
    ],
  },
  {
    slug: "prepaid-vs-postpaid-electricity-meter-pakistan",
    title: "Prepaid vs Postpaid Electricity Meters",
    date: "2026-06-20",
    description:
      "Compare prepaid and postpaid electricity meters in Pakistan — how each works, pros and cons, costs, and which option suits your household better.",
    keywords: [
      "prepaid electricity meter Pakistan",
      "postpaid electricity meter Pakistan",
      "prepaid vs postpaid meter",
      "electricity token meter Pakistan",
      "smart prepaid meter Pakistan",
    ],
    ctaText: "Check your current postpaid bill online",
    heroImage: {
      src: "/images/blog/prepaid-postpaid-meter-hero.svg",
      alt: "Illustration comparing a prepaid electricity meter with a token card and a postpaid electricity meter with a monthly bill",
    },
    sections: [
      {
        paragraphs: [
          "As DISCOs across Pakistan gradually introduce prepaid (token-based) electricity meters alongside the traditional postpaid billing system, many consumers are unsure which option actually suits them. Both systems measure the same units of electricity — the difference is entirely in when and how you pay.",
        ],
      },
      {
        heading: "How Postpaid Metering Works",
        headingLevel: "h2",
        paragraphs: [
          "This is the system almost every household in Pakistan currently uses. You consume electricity throughout the month, a DISCO staff member (or automated system) records your meter reading, and a bill is generated based on that consumption plus applicable taxes, FPA, and surcharges. You then have until the due date to pay — through JazzCash, Easypaisa, bank apps, or in person.",
        ],
      },
      {
        heading: "How Prepaid (Token) Metering Works",
        headingLevel: "h2",
        paragraphs: [
          "With a prepaid meter, you purchase electricity credit in advance — either through a physical token/card that you insert into the meter, or via a mobile-linked smart prepaid meter. As you consume electricity, your balance decreases in real time. When the balance reaches zero, supply is automatically disconnected until you recharge again.",
        ],
      },
      {
        heading: "Prepaid vs Postpaid — Side by Side",
        headingLevel: "h2",
        paragraphs: ["Here is how the two systems compare on the factors that matter most to households:"],
        listItems: [
          "Budgeting: Prepaid forces you to spend only what you top up, which helps control overspending; postpaid can result in a larger, less predictable bill at month-end",
          "Convenience: Postpaid requires no constant top-ups; prepaid requires regular recharging or risk of sudden disconnection",
          "Bill shocks: Prepaid avoids end-of-month bill shocks since you pay incrementally; postpaid bills can spike due to slab jumps or FPA",
          "Disconnection risk: Prepaid disconnects automatically at zero balance; postpaid only disconnects after missed payments and notices",
          "Transparency: Both show real-time or near-real-time consumption, but prepaid gives instant balance feedback on every use",
        ],
        image: {
          src: "/images/blog/prepaid-postpaid-comparison.svg",
          alt: "Comparison chart of prepaid versus postpaid electricity meter features with checkmarks and crosses",
        },
      },
      {
        heading: "Which One Should You Choose?",
        headingLevel: "h2",
        paragraphs: [
          "If you struggle with budgeting or want to avoid an unexpectedly large bill during summer, a prepaid meter can help you stay in control by limiting usage to what you have already paid for. If you prefer the flexibility of a monthly billing cycle and do not want to worry about running out of balance unexpectedly (especially at night or during travel), postpaid remains the more convenient default for most households.",
          "Not all areas or DISCOs currently offer prepaid smart meters — availability varies by region and feeder. Contact your local DISCO office to check if a prepaid meter option exists for your connection.",
        ],
      },
      {
        heading: "Switching Between Prepaid and Postpaid",
        headingLevel: "h2",
        paragraphs: [
          "Switching typically requires a formal application to your DISCO along with your existing consumer/reference number, and may involve a meter replacement visit. There can be a nominal fee for the new meter and installation. Whichever system you use, you can always check your consumption history and current dues using your reference number on CheckBills.net.",
        ],
      },
    ],
  },
  {
    slug: "duplicate-electricity-bill-copy-online-pakistan",
    title: "Get a Duplicate Electricity Bill Copy Online",
    date: "2026-06-25",
    description:
      "Lost your electricity bill or forgot your reference number? Here is exactly how to get a duplicate copy online for MEPCO, LESCO, FESCO, and all DISCOs.",
    keywords: [
      "duplicate electricity bill Pakistan",
      "lost electricity bill copy",
      "duplicate bill kaise nikalen",
      "electricity bill reprint online",
      "find reference number lost bill",
    ],
    ctaText: "Get your duplicate bill copy now",
    heroImage: {
      src: "/images/blog/duplicate-bill-copy-hero.svg",
      alt: "Illustration of a torn paper electricity bill being replaced by a clean digital duplicate bill downloaded from a laptop",
    },
    sections: [
      {
        paragraphs: [
          "A lost paper bill doesn't cost you anything except the reference number printed on it — the actual bill record lives on PITC's servers, not in your drawer. So the entire recovery process comes down to one task: finding those 10-14 digits again, from an SMS, an old receipt, or your DISCO office.",
        ],
      },
      {
        heading: "Step 1: Try to Recover Your Reference Number",
        headingLevel: "h2",
        paragraphs: [
          "Your reference number (10–14 digits) is the key to retrieving any duplicate bill. If your current physical bill is lost, check these sources first:",
        ],
        listItems: [
          "SMS alerts from your DISCO — most send a text with the reference number and amount when a new bill is generated",
          "Old bank or mobile wallet payment receipts from previous months — the reference number is usually printed on the receipt",
          "Screenshots or PDFs saved from a previous online bill check",
          "Your DISCO's customer helpline — they can confirm your reference number after verifying your CNIC and address",
          "Neighbors' or your own record of the meter/consumer number, which your local DISCO office can cross-reference",
        ],
      },
      {
        heading: "Step 2: Get the Duplicate Copy Online",
        headingLevel: "h2",
        paragraphs: [
          "Once you have your reference number, getting a fresh duplicate copy takes less than a minute:",
        ],
        listItems: [
          "Go to CheckBills.net from your phone or computer",
          "Enter your 10–14 digit reference number in the search box",
          "Select your DISCO if prompted",
          "View your duplicate bill instantly — it pulls live from the official PITC billing system",
          "Use your browser's print/download option to save it as a PDF or print a hard copy",
        ],
        image: {
          src: "/images/blog/duplicate-bill-steps.svg",
          alt: "Three-step flow diagram showing how to open CheckBills.net, enter a reference number, and download a duplicate bill",
        },
      },
      {
        heading: "What If You Cannot Find Your Reference Number at All?",
        headingLevel: "h2",
        paragraphs: [
          "If none of the above methods work, visit your nearest DISCO customer service center or SDO office in person with a copy of your CNIC and any previous bill or connection paperwork you may have. Staff can look up your account using your name, address, or meter number and issue you a fresh reference number or duplicate bill on the spot.",
        ],
      },
      {
        heading: "Duplicate Bill vs Checking a Bill — What's the Difference?",
        headingLevel: "h2",
        paragraphs: [
          "A 'duplicate bill' specifically refers to re-generating an exact copy of a bill you have already received but lost, whereas 'checking a bill' can also mean viewing your current outstanding bill for the first time. Both use the exact same reference-number lookup process — if you are new to checking bills online in general, see our complete guide on how to check your electricity bill online in Pakistan.",
        ],
      },
      {
        heading: "Avoid This Happening Again",
        headingLevel: "h2",
        paragraphs: [
          "Once you retrieve your duplicate bill, save a digital copy (PDF or photo) somewhere easy to find, such as a phone gallery folder or cloud storage. Bookmark CheckBills.net on your phone's home screen so you can pull up your bill anytime without needing the physical paper copy at all.",
        ],
      },
    ],
  },
  {
    slug: "electricity-bill-installment-plan-pakistan",
    title: "Electricity Bill Instalment Plans in Pakistan",
    date: "2026-06-28",
    description:
      "Can't pay your full electricity bill at once? Learn how DISCO installment plans work in Pakistan, who qualifies, and how to apply to avoid disconnection.",
    keywords: [
      "electricity bill installment plan Pakistan",
      "bill ki qiston mein payment",
      "DISCO installment scheme",
      "pay electricity bill in parts",
      "avoid electricity disconnection Pakistan",
    ],
    ctaText: "Check your current outstanding bill amount",
    heroImage: {
      src: "/images/blog/bill-installment-plan-hero.svg",
      alt: "Illustration of one large electricity bill splitting into three smaller monthly installment payments",
    },
    sections: [
      {
        paragraphs: [
          "A single large electricity bill — especially after a summer of heavy AC usage, or after months of accumulated arrears — can be difficult for many households and small businesses to pay in one go. What many consumers do not realize is that most DISCOs in Pakistan offer an installment plan option that lets you spread a large or overdue bill across several months instead of paying it all at once.",
        ],
      },
      {
        heading: "What Is an Electricity Bill Installment Plan?",
        headingLevel: "h2",
        paragraphs: [
          "An installment plan allows a consumer with a large outstanding balance (often arrears from unpaid previous bills) to sign an agreement with their DISCO to pay the amount in fixed monthly parts, alongside their regular current-month bill. This prevents disconnection while giving the consumer breathing room to settle the debt gradually.",
        ],
      },
      {
        heading: "Who Typically Qualifies?",
        headingLevel: "h2",
        paragraphs: [
          "Eligibility and terms vary by DISCO and by case, but installment plans are generally considered for:",
        ],
        listItems: [
          "Domestic consumers with a large one-time bill spike (e.g., after a long absence, meter correction, or backdated adjustment)",
          "Consumers with accumulated arrears who have approached the DISCO before disconnection notices are issued",
          "Small commercial or industrial consumers facing temporary cash-flow difficulty",
          "Cases where a genuine billing dispute is under review and a partial payment arrangement is agreed while it is resolved",
        ],
      },
      {
        heading: "How to Apply for an Installment Plan",
        headingLevel: "h2",
        paragraphs: [
          "The process is largely manual and requires visiting your DISCO in person, since it involves a signed agreement:",
        ],
        listItems: [
          "Visit your local DISCO customer service center or SDO/XEN office before the disconnection deadline on your notice",
          "Bring your CNIC, latest bill copy, and reference/consumer number",
          "Request an installment plan and explain your situation to the customer relations officer",
          "Agree on the number of installments and monthly amount — this is usually at the DISCO's discretion",
          "Sign the installment agreement, which is typically added on top of your regular monthly bill going forward",
          "Make every installment payment on time — missing one payment can void the agreement and trigger disconnection",
        ],
        image: {
          src: "/images/blog/bill-installment-timeline.svg",
          alt: "Four-step timeline showing how to apply for and complete an electricity bill installment plan with a DISCO",
        },
      },
      {
        heading: "Important Things to Know Before You Apply",
        headingLevel: "h2",
        paragraphs: [
          "An installment plan does not reduce the total amount owed — it only spreads the payment over time. You will still need to pay your normal current-month bill in full each cycle, on top of the agreed installment amount. Late payment surcharges may still apply to any missed installment, and a broken agreement can result in immediate disconnection with the full remaining balance due at once.",
        ],
      },
      {
        heading: "Avoiding the Need for an Installment Plan",
        headingLevel: "h2",
        paragraphs: [
          "The best way to avoid ever needing an installment arrangement is to check your bill every month using CheckBills.net and pay on time, even in small amounts if your DISCO allows partial payments through banking apps. Catching a high bill early — before it accumulates into unaffordable arrears — is far easier to manage than negotiating a payment plan after a disconnection notice has already been issued.",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-electricity-complaint-pakistan",
    title: "How to File an Electricity Complaint in Pakistan",
    date: "2026-07-05",
    description:
      "Step-by-step guide to filing an electricity complaint in Pakistan — DISCO helplines, NEPRA consumer portal, Citizens Portal, and what to do when your complaint stalls.",
    keywords: [
      "electricity complaint Pakistan",
      "bijli complaint kaise karein",
      "NEPRA complaint",
      "DISCO complaint portal",
      "Citizens Portal electricity",
      "electricity bill dispute Pakistan",
    ],
    ctaText: "Check your bill details before filing a complaint",
    sections: [
      {
        paragraphs: [
          "Electricity complaints in Pakistan — wrong meter readings, overbilling, unexplained arrears, prolonged outages, or faulty connections — have a formal resolution pathway that most consumers never use. The reason is simple: few people know the steps, the correct contact points, or the escalation route when a DISCO does not respond. This guide walks through the entire process, from the first call to your distribution company all the way to the national regulator.",
          "The good news is that the complaints system has improved significantly. Multiple channels now exist — phone helplines, online portals, and third-party escalation through NEPRA and the Pakistan Citizens Portal — and documented complaints with reference numbers are handled far more seriously than verbal requests at a local office.",
        ],
      },
      {
        heading: "What Can You Complain About?",
        headingLevel: "h2",
        paragraphs: [
          "Not every electricity-related issue is a formal complaint — some are service requests. Knowing the difference helps you approach the right channel:",
        ],
        listItems: [
          "Wrong meter reading on your bill — a formal billing complaint",
          "Inflated or unexplained arrears that you did not incur — billing dispute",
          "Prolonged or repeated load-shedding beyond the scheduled hours — supply quality complaint",
          "Faulty meter (spinning too fast, not spinning, display errors) — technical complaint",
          "New connection delay beyond committed timelines — service complaint",
          "Unsafe electrical infrastructure (loose wires, dangerous poles) — safety complaint",
          "Non-posting of a payment you made — payment reconciliation complaint",
        ],
      },
      {
        heading: "Step 1 — Contact Your DISCO Helpline First",
        headingLevel: "h2",
        paragraphs: [
          "Every distribution company in Pakistan maintains a 24-hour consumer helpline for urgent and routine complaints. This should always be your first step — it is the fastest path to a resolution for most billing and outage issues, and the DISCO staff can generate a complaint reference number that you will need for any escalation later.",
          "When you call, be ready with your 10–14 digit reference number, the specific issue, and any amounts or dates in dispute. Ask for a complaint reference or tracking number before you hang up. Without this number, follow-up calls and escalations are much harder. Note the date, time, and the name or ID of the agent you spoke with.",
          "If the helpline does not resolve the issue within the committed timeframe (typically 3–7 working days for billing complaints, and faster for supply faults), move to the next step.",
        ],
      },
      {
        heading: "Step 2 — Visit Your Local DISCO Office (SDO / XEN)",
        headingLevel: "h2",
        paragraphs: [
          "If a phone complaint does not produce results, visit the Subdivision Officer (SDO) or Executive Engineer (XEN) office that covers your area. This is the primary on-the-ground complaint center for your DISCO. Bring:",
        ],
        listItems: [
          "A copy of your most recent electricity bill (you can print a duplicate from CheckBills.net if you lost the original)",
          "Your CNIC (national ID card)",
          "Any previous payment receipts relevant to the dispute",
          "The complaint reference number from your helpline call",
          "A short written description of the problem and the outcome you expect",
        ],
      },
      {
        heading: "Step 3 — DISCO Online Complaint Portal",
        headingLevel: "h2",
        paragraphs: [
          "Most major DISCOs now offer an online complaint portal on their official websites where you can log a complaint without visiting an office. These portals let you attach supporting documents, track the status of your complaint, and receive updates by SMS or email.",
          "Each DISCO manages its own online portal separately — look for a 'Consumer Complaints' or 'Customer Service' section on your DISCO's official website. You will typically need your reference number and CNIC to register. Always save the portal's complaint reference number; it is your record of the digital submission.",
        ],
      },
      {
        heading: "Step 4 — Escalate to NEPRA (National Electric Power Regulatory Authority)",
        headingLevel: "h2",
        paragraphs: [
          "If your DISCO does not resolve the complaint within a reasonable timeframe (30 days is a common benchmark for billing disputes), you have the right to escalate directly to the sector regulator: NEPRA. NEPRA's Consumer Services wing investigates complaints against DISCOs and can direct the DISCO to take corrective action.",
          "NEPRA maintains a consumer complaints portal at its official website (nepra.org.pk). You will need to provide the full history of your complaint — your DISCO complaint reference number, dates, and any written correspondence. NEPRA takes formally submitted, documented complaints more seriously than walk-in visits, so having your paperwork in order before escalating saves time.",
          "NEPRA's jurisdiction covers billing accuracy, service quality, and regulatory compliance. For disputes about whether a tariff was applied correctly, NEPRA is the definitive authority — DISCOs cannot override a NEPRA finding.",
        ],
      },
      {
        heading: "Step 5 — Pakistan Citizens Portal (PMDU)",
        headingLevel: "h2",
        paragraphs: [
          "The Pakistan Citizens Portal (accessible via the Citizens Portal app or the PMDU website) is a government-wide complaint and feedback platform that covers all federal government agencies, including WAPDA-linked entities and, in practice, the DISCOs. Complaints filed here are tracked centrally and often trigger faster responses than departmental channels alone, because DISCOs must respond to Central Monitoring Units with their resolution status.",
          "Citizens Portal is particularly effective for issues that have already been escalated within the DISCO and NEPRA channels without resolution, or for safety and infrastructure complaints that require a coordinated government response. The app is available on both Android and iOS and requires your CNIC for registration.",
        ],
      },
      {
        heading: "Documenting Your Complaint — What to Keep",
        headingLevel: "h2",
        paragraphs: [
          "Good documentation dramatically improves your odds of a successful resolution at any stage. From your very first contact, keep a file that includes:",
        ],
        listItems: [
          "Your electricity bill (or printed duplicate) for the billing period in dispute",
          "All payment receipts relevant to the dispute — bank slips, JazzCash/Easypaisa transaction IDs, ATM receipts",
          "A dated log of every phone call — date, time, name/ID of the agent, what was said",
          "All complaint reference numbers from every channel you used",
          "Photographs of your meter reading if you suspect the reading was recorded incorrectly",
          "Any written responses or notices you received from the DISCO",
          "Meter number (on the physical meter) vs. the reference number on your bill",
        ],
      },
      {
        heading: "Realistic Timelines",
        headingLevel: "h2",
        paragraphs: [
          "Outage and supply faults are typically addressed within hours to a few days. Billing disputes — especially those involving meter checks or corrections to arrears — usually take longer: 2–4 weeks from DISCO acknowledgment is common for straightforward cases, and longer for disputes that require an inspector's visit or manual meter reading verification.",
          "NEPRA-escalated complaints add another layer of process but also add official accountability. If a DISCO is required to respond to NEPRA, the timeline for a decision is typically 4–8 weeks depending on complexity.",
          "While waiting for resolution, pay the undisputed portion of your bill on time to avoid late payment surcharges and the risk of disconnection. Most DISCOs allow payment of the admitted portion (the part you agree is correct) while the dispute is under review — ask explicitly for this option when you submit your complaint.",
        ],
      },
      {
        heading: "After Your Complaint Is Resolved",
        headingLevel: "h2",
        paragraphs: [
          "Once the DISCO confirms a correction — a revised bill, an adjustment in arrears, or a corrected meter reading — verify the change on your next bill using CheckBills.net. Compare the correction amount against what was originally disputed to make sure it was applied in full.",
          "If the correction appears only partially or not at all, reference your complaint number and escalate again immediately rather than waiting another full billing cycle. Keep all documentation until at least two billing cycles after the resolution is confirmed on paper.",
        ],
      },
    ],
  },
  {
    slug: "electricity-tariff-slabs-pakistan",
    title: "Electricity Tariff Slabs in Pakistan: A Complete Guide",
    date: "2026-07-10",
    description:
      "A complete guide to Pakistan's electricity tariff slabs — how NEPRA sets them, what domestic, commercial, industrial, and agricultural consumers pay, and how to reduce your slab.",
    keywords: [
      "electricity tariff slabs Pakistan",
      "NEPRA tariff 2026",
      "domestic electricity tariff Pakistan",
      "commercial electricity tariff Pakistan",
      "electricity slab rates Pakistan",
      "bijli bill tariff",
    ],
    ctaText: "Check which slab your latest bill is in",
    sections: [
      {
        paragraphs: [
          "Pakistan's electricity pricing is not a single flat rate per kilowatt-hour. It is a layered system where the rate you pay depends on how many units you consume in a month, what type of connection you have, and what protection category NEPRA assigns to you. Understanding the tariff structure is the single most useful thing a consumer can do to predict their bill, avoid surprises, and make smart conservation decisions.",
          "This guide covers every major consumer category — domestic, commercial, industrial, and agricultural — and explains how NEPRA determines rates, how slabs interact, and what you can do to stay in a lower tier.",
        ],
      },
      {
        heading: "How Pakistan's Slab-Based Tariff Works",
        headingLevel: "h2",
        paragraphs: [
          "A slab-based tariff divides monthly consumption into bands (slabs), each charged at a different per-unit rate. The more you consume, the higher the rate applied to the additional units — and in some cases, to all units for that month. This is a progressive pricing model designed to keep costs low for small consumers while recovering higher costs from heavy users.",
          "For example, a residential consumer using fewer than 100 units in a month pays a significantly lower per-unit rate than one using 400 units. The difference between slabs can be several rupees per unit, which is why a 50-unit increase in consumption during summer can add several hundred rupees to a bill that the raw unit increase alone would not explain.",
        ],
      },
      {
        heading: "The Domestic Tariff (A-1 Category)",
        headingLevel: "h2",
        paragraphs: [
          "The A-1 tariff applies to residential single-phase consumers connected to a 230V supply. It is the tariff that affects the overwhelming majority of Pakistani households. NEPRA divides A-1 into sub-categories based on usage levels and protection status:",
          "A-1(01) — Protected consumers: Residential users who have kept consumption at or below 200 units in every one of the previous six months. Protected consumers receive lower rates at each slab and are generally exempt from FPA (Fuel Price Adjustment) for the first 50 units. This category was created to protect low-income households from fuel-cost volatility.",
          "A-1(02) — Unprotected consumers: All other A-1 consumers. If your consumption has exceeded 200 units in any month in the last six cycles, you are unprotected and billed at higher slab rates. The transition back to protected status requires six consecutive months at or below 200 units.",
        ],
      },
      {
        heading: "Slab Benefit: The Critical Threshold",
        headingLevel: "h2",
        paragraphs: [
          "For unprotected domestic consumers, crossing 100 units in a billing month triggers what is called 'slab benefit removal' — the entire consumption for the month is rebilled from the lowest slab upward, not just the units above 100. This is why a bill for 101 units can be dramatically more expensive than a bill for 99 units, even though only two additional units were consumed.",
          "For protected consumers, the benefit is retained across more slabs and provides a softer cost progression. Knowing where your typical monthly usage sits relative to key slab thresholds — 100, 200, 300, 400, 500, 700 units — helps you make conservation decisions with real financial impact.",
        ],
      },
      {
        heading: "Commercial Tariff (B Categories)",
        headingLevel: "h2",
        paragraphs: [
          "Commercial consumers — shops, offices, restaurants, hotels, healthcare facilities, and similar businesses — are billed under the B category of NEPRA tariffs. Unlike the domestic A-1, commercial tariffs typically do not have the same slab structure; instead, they apply a fixed per-unit energy charge plus a fixed charge component (for sanctioned load), and often include a demand charge for larger connections.",
          "Commercial consumers on three-phase connections (B-2, B-3) may be eligible for Time-of-Use (TOU) metering, where peak-hour units (typically evening hours) are billed at a higher rate and off-peak units at a lower rate. TOU tariffs reward businesses that can shift heavy loads outside peak hours — refrigeration cycling, water pumping, batch processes — to the cheaper off-peak window.",
        ],
      },
      {
        heading: "Industrial Tariff (C and D Categories)",
        headingLevel: "h2",
        paragraphs: [
          "Large industrial consumers (factories, processing plants, heavy equipment) operate under the C and D tariff categories, which include demand-based billing alongside per-unit charges. In demand billing, the peak demand (in kW or kVA) recorded during the billing period is a separate charge from the energy (kWh) consumed.",
          "Industrial consumers with poor power factors pay more because low power factor increases apparent demand without delivering useful work. Many industrial units install capacitor banks specifically to improve power factor and reduce demand charges. The industrial tariff also interacts with a TOU structure for consumers on the national grid's 66kV or 132kV supply.",
        ],
      },
      {
        heading: "Agricultural Tariff (D and Special Categories)",
        headingLevel: "h2",
        paragraphs: [
          "Agricultural connections — tube wells, irrigation pumps, cold storage for crops — receive subsidized rates under NEPRA policy because the agricultural sector is treated as a priority in Pakistan's food security framework. Agricultural tariffs are typically flat per-unit rates without slab structures, and may include seasonal concessions during crop cycles.",
          "However, unauthorized use of agricultural connections for non-agricultural purposes (running factories or commercial operations on a farm supply) is a common compliance issue that DISCOs investigate and that can result in tariff reclassification and back-billing at the correct category rate.",
        ],
      },
      {
        heading: "How NEPRA Sets and Revises Tariffs",
        headingLevel: "h2",
        paragraphs: [
          "NEPRA (National Electric Power Regulatory Authority) is the independent regulator responsible for setting, reviewing, and revising electricity tariffs in Pakistan. Tariff revisions happen through a formal public process: the DISCO or CPPA-G files a petition requesting a change; NEPRA holds hearings (public notices are issued); and a determination is issued that sets the new rates.",
          "Fuel Price Adjustments (FPA) are a separate monthly adjustment approved by NEPRA based on CPPA-G's reported fuel cost data. This is why the actual per-unit amount on your bill can differ from the base tariff rate — the FPA adds or subtracts from the base depending on that month's fuel cost versus the reference cost built into the tariff.",
          "To find the most current tariff rates for your category, visit NEPRA's official website (nepra.org.pk) and look for the latest tariff determination or consumer tariff notification. Your DISCO's website also typically publishes the current applicable rates.",
        ],
      },
      {
        heading: "Taxes and Surcharges on Top of the Tariff",
        headingLevel: "h2",
        paragraphs: [
          "The tariff rate you see in a NEPRA determination is not the total amount on your bill. Several taxes and surcharges are added on top:",
        ],
        listItems: [
          "GST (General Sales Tax) — a percentage added on the total energy charges",
          "Electricity Duty — a provincial levy, typically a percentage of energy charges",
          "TV Fee (PTV license) — a flat per-month fee applied to all domestic consumers",
          "Financing Cost (FC) Surcharge — a per-unit charge to service national power-sector debt",
          "Tariff Rationalization (TR) Surcharge — equalizes tariff across DISCOs with different cost structures",
          "Meter Rent — a small monthly charge for the meter equipment",
          "Late Payment Surcharge (LPS) — applied if you miss the due date",
        ],
      },
      {
        heading: "How to Reduce Your Slab — Practical Steps",
        headingLevel: "h2",
        paragraphs: [
          "The most effective way to lower your electricity bill is to reduce monthly unit consumption enough to stay within a lower slab bracket. This is particularly powerful for unprotected domestic consumers near a threshold. If you are consistently consuming 210–230 units, dropping to 195–200 units keeps you in a lower slab for the entire month — not just the marginal units.",
          "Track your consumption daily or weekly by reading your meter directly. Most digital meters display the cumulative kWh reading; subtract last month's reading from today's to estimate where you will land by billing month end. Adjust AC temperature, defer heavy appliance cycles, or pre-cool rooms before evening peak hours to stay within your target slab.",
          "For commercial and industrial consumers, reviewing your maximum demand (MD) reading can yield significant savings if your sanctioned load is much higher than your actual peak demand. In some cases, applying to your DISCO for a lower sanctioned load reduces the fixed demand component of your bill without any impact on the units you consume.",
        ],
      },
    ],
  },
  {
    slug: "new-electricity-connection-pakistan",
    title: "How to Get a New Electricity Connection in Pakistan",
    date: "2026-07-15",
    description:
      "Complete step-by-step guide to applying for a new electricity connection in Pakistan — documents, fees, timelines, ENC online portal, and what to expect from your DISCO.",
    keywords: [
      "new electricity connection Pakistan",
      "bijli connection apply",
      "DISCO new connection application",
      "electricity connection documents Pakistan",
      "ENC new connection portal",
      "how to get electricity connection Pakistan",
    ],
    ctaText: "Track your connection application status",
    sections: [
      {
        paragraphs: [
          "Getting a new electricity connection in Pakistan is a formal process that every distribution company (DISCO) follows under NEPRA's Service Quality Standards. The process is now partly digitized through the ENC (Electricity Now Connect) portal for many DISCOs, but physical documentation and a site visit are still part of every new connection. Knowing what to expect — and what to bring — prevents the weeks of delay that catch most first-time applicants off guard.",
          "This guide covers the complete application process: what documents you need, how the form is submitted, what the DISCO surveys and approves, what connection costs are involved, and how long the whole process typically takes.",
        ],
      },
      {
        heading: "Types of New Connections Available",
        headingLevel: "h2",
        paragraphs: [
          "Before applying, identify which type of connection your premises needs — this determines the tariff category, meter type, and sanctioned load:",
        ],
        listItems: [
          "Domestic (A-1) — single-phase, 230V, for homes and apartments. Most common type.",
          "Domestic (A-2) — three-phase, for larger homes requiring more than 5 kW sanctioned load.",
          "Commercial (B category) — for shops, offices, restaurants, hotels. Single or three-phase depending on load.",
          "Industrial (C/D category) — for factories, heavy manufacturing, or large facilities requiring high-voltage connections.",
          "Agricultural — for tube wells, irrigation pumps, and farm equipment.",
          "Prepaid meter — available in select areas from DISCOs piloting the token/smart prepaid system.",
        ],
      },
      {
        heading: "Documents Required for a New Connection",
        headingLevel: "h2",
        paragraphs: [
          "The exact document list varies slightly by DISCO but the following are required by all of them. Prepare copies and bring originals for verification:",
        ],
        listItems: [
          "CNIC (Computerized National Identity Card) of the applicant — the primary owner or tenant submitting the application",
          "Proof of property ownership: registered title deed, allotment letter, or property tax receipt in the applicant's name",
          "If renting: tenancy agreement (lease contract) plus the property owner's CNIC copy and NOC letter",
          "Site plan or sketch showing the location of the proposed meter on the premises",
          "Details of the electrical wiring completed inside the property (wiring completion certificate from a licensed electrical contractor, in some DISCOs)",
          "Load schedule: list of major appliances and their wattage to estimate sanctioned load",
          "In some areas: no-objection certificate (NOC) from the local development authority or housing society",
        ],
      },
      {
        heading: "The Application Process — Step by Step",
        headingLevel: "h2",
        paragraphs: [
          "Follow these steps to submit a new connection application. The process is similar across all DISCOs; ENC-enabled DISCOs may allow online submission for step 1:",
        ],
        listItems: [
          "Visit your local DISCO Subdivision Office (SDO) or submit the application through the ENC online portal if your DISCO offers it",
          "Collect and fill the new connection application form (Form SC-1 for domestic, or equivalent for commercial/industrial)",
          "Submit the completed form with all required documents and pay the application processing fee",
          "Receive an acknowledgment slip or application reference number — keep this for tracking",
          "A DISCO site survey team visits the premises to assess the technical feasibility (distance from nearest feeder, transformer capacity, wiring status)",
          "The DISCO issues a demand notice specifying the connection fee, transformer contribution (if required), and any other charges",
          "Pay the demand notice within the validity period (typically 30–60 days)",
          "The DISCO installs the meter and connection hardware; you receive your consumer reference number on your first bill",
        ],
      },
      {
        heading: "ENC Online Portal — Apply Without Visiting an Office",
        headingLevel: "h2",
        paragraphs: [
          "Several major DISCOs including MEPCO, LESCO, FESCO, IESCO, and GEPCO have implemented the ENC (Electricity Now Connect) portal, which allows you to submit a new connection application online without an initial office visit. The portal is accessible through the DISCO's official website under the 'New Connection' or 'ENC Services' section.",
          "Through ENC, you fill the online application form, upload scanned copies of your documents, and submit your load schedule. The system assigns a tracking number and you can monitor your application status online. The DISCO will still conduct a physical site survey before approving the connection — the portal simply eliminates the initial paperwork trip to the SDO office.",
          "CheckBills.net also provides links to the ENC tracking facility for several DISCOs so you can monitor your application progress from one place.",
        ],
      },
      {
        heading: "Connection Fees and What They Cover",
        headingLevel: "h2",
        paragraphs: [
          "New electricity connection fees are set by NEPRA under its Service Quality Standards and include several components. The exact amounts depend on your DISCO, distance from the nearest distribution transformer, and your sanctioned load:",
        ],
        listItems: [
          "Service line charges: cost of the cable from the distribution pole to your meter, based on distance and conductor size",
          "Meter and equipment cost: the price of the meter itself (may be included in service charges or billed separately)",
          "Application processing fee: a flat administrative fee paid when submitting the form",
          "Transformer contribution: if a new or upgraded transformer is needed for your area, you may contribute to its cost",
          "Security deposit: a refundable deposit equivalent to two to three months of estimated bill, held by the DISCO",
          "Additional civil works: trenching, conduit, or indoor wiring upgrades if required by the site survey",
        ],
      },
      {
        heading: "How Long Does It Take?",
        headingLevel: "h2",
        paragraphs: [
          "Under NEPRA's Service Quality Standards, DISCOs are required to complete new connections within specific timeframes after you pay the demand notice. For domestic low-tension connections in areas with existing infrastructure, this is typically 7–14 working days. For connections requiring new transformer installation, feeder extension, or three-phase supply, timelines extend to 30–60 days.",
          "In practice, timelines vary significantly by DISCO, area, and workload. Urban areas with existing dense infrastructure are usually faster. New housing schemes and areas at the edge of the distribution network take longer because infrastructure investment is needed.",
          "If your connection is delayed beyond the NEPRA-mandated timeframe after you have paid, you have the right to file a complaint with your DISCO and, if unresolved, with NEPRA. Keep your payment receipt and demand notice as proof of the payment date.",
        ],
      },
      {
        heading: "Common Reasons for Delays or Rejection",
        headingLevel: "h2",
        paragraphs: [
          "Most new connection delays are avoidable if you prepare correctly. The most common issues are:",
        ],
        listItems: [
          "Incomplete or mismatched documents — CNIC name not matching the property ownership documents",
          "Property ownership proof is in a different name — requires an NOC or ownership transfer documentation",
          "Unapproved construction — property built without local authority approval may not qualify for a regular DISCO connection",
          "Overloaded local transformer — your area's existing transformer has no capacity for additional load; requires transformer upgrade",
          "Inside wiring not completed or not certified — some DISCOs require an electrical completion certificate before they install the meter",
          "Incorrect load schedule — underestimating your load may lead to a meter that trips frequently; overestimating increases fees",
          "Outstanding dues on a previous connection at the same address — must be cleared first",
        ],
      },
      {
        heading: "After Connection: Your First Bill and Reference Number",
        headingLevel: "h2",
        paragraphs: [
          "After the meter is installed and energized, your first electricity bill will be generated at the end of the first billing cycle — typically within 30 days. The bill will show your consumer name, the address, your meter number, and your reference number (10–14 digits), which is the identifier you will use to check bills online, make payments, and file complaints for the life of the connection.",
          "Save your reference number somewhere accessible — your phone contacts, a notes app, or a photograph of the first bill. It remains the same unless you formally transfer the connection or a meter replacement changes it. From the moment your meter is installed, you can use CheckBills.net to view and print duplicate bills using this reference number.",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
