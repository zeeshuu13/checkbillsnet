/**
 * Geographic and topical copy for DISCO-specific SEO (service area + LSI context).
 * Used on bill-check landing pages and JSON-LD WebPage descriptions.
 */
export type DiscoServiceArea = {
  /** One sentence: who this DISCO serves and where. */
  headline: string;
  /** Dense paragraph for semantic depth (regions, load centers, consumer types). */
  paragraph: string;
  /** Short phrase naming the dominant seasonal/geographic driver behind bill swings in this territory. Used to differentiate FAQ and body copy across DISCOs instead of repeating identical text. */
  seasonalNote: string;
};

const AREAS: Record<string, DiscoServiceArea> = {
  lesco: {
    headline:
      "LESCO distributes electricity across Lahore, Kasur, Sheikhupura, Okara, and Nankana Sahib—Punjab’s most populous load center.",
    paragraph:
      "From urban Lahore feeders and Ring Road corridors to Kasur’s industrial pockets and Okara’s agricultural belts, LESCO balances dense city demand with tube-well and seasonal crop loads. Consumers here navigate NEPRA-notified slab rates, peak-hour TOU where smart meters apply, FPA swings tied to national fuel mix, and routine meter-reading cycles printed as billing month and issue date on every duplicate PDF. Sub-division offices, SDO contacts, and customer service channels remain the formal route for outages, new connections, and billing disputes—while online payment via bank apps, JazzCash, Easypaisa, and branch banking stays the everyday norm.",
    seasonalNote:
      "Lahore's hot May–August stretch pushes AC-driven demand across the metro, while Kasur and Okara see tube-well irrigation loads peak in the same window.",
  },
  gepco: {
    headline:
      "GEPCO powers Gujranwala, Sialkot, Narowal, Hafizabad, Gujrat, and Mandi Bahauddin—key export and manufacturing hubs.",
    paragraph:
      "The Gujranwala Electric Power Company ties together textile and cutlery clusters, Sialkot’s sports-goods industry, and mixed urban–rural feeders across the Chenab belt. Your GEPCO duplicate bill reflects unit price changes after NEPRA quarterly determinations, FCA/FPA pass-through, GST and TV fee lines, and any arrears from prior cycles. Whether you verify charges for a commercial plaza or a residential single-phase meter, the same reference number routes through PITC to the official WAPDA-side duplicate bill consumers expect for bank submission, tenancy proofs, and income-tax documentation.",
    seasonalNote:
      "Gujranwala and Sialkot's export-manufacturing shifts add a commercial/industrial load on top of the usual humid Punjab summer, so plaza and factory meters often move differently from residential ones.",
  },
  fesco: {
    headline:
      "FESCO serves Faisalabad, Jhang, Sargodha, Mianwali, Khushab, Bhakkar, Toba Tek Singh, and Chiniot across central Punjab.",
    paragraph:
      "Faisalabad’s textile spinning and weaving loads sit alongside citrus belts and canal-irrigated farms—so FESCO bills mix industrial MDI considerations with agricultural tube-wells and domestic slab consumption. Understanding meter rent, fixed charges where applicable, protected vs unprotected domestic categories, and the quarterly tariff rationalization context helps explain month-to-month shifts beyond simple unit counts. Duplicate PDF output, online payment readiness, and clear due dates support consumers who pay through mobile wallets or over-the-counter bank channels without waiting for paper courier delivery.",
    seasonalNote:
      "Faisalabad's mill-town summer load stacks on top of Jhang and Sargodha's irrigation season, so industrial MDI charges and agricultural tube-well spikes can both show up in the same billing month.",
  },
  iesco: {
    headline:
      "IESCO covers Islamabad, Rawalpindi, Attock, Jhelum, and Chakwal—the capital region and surrounding Potohar districts.",
    paragraph:
      "IESCO straddles federal capital feeders, Rawalpindi’s dense housing schemes, and Attock–Chakwal’s mix of industry and agriculture. Peak hours, air-conditioning seasonal spikes, and winter heating loads all move the kWh total and therefore the slab ladder. Bills show previous vs current reading, units consumed, taxes including GST, TV fee, financing surcharge, and variable FPA—mirroring what NEPRA allows DISCOs to recover. Consumers often need a clean duplicate bill for embassy submissions, housing society compliance, or loan documentation; the PITC-sourced web bill matches the official record.",
    seasonalNote:
      "Islamabad-Rawalpindi's summer AC load is followed by a real winter heating bump in the Potohar plateau, so IESCO consumers often see two separate seasonal peaks rather than one.",
  },
  mepco: {
    headline:
      "MEPCO serves Multan, Bahawalpur, Dera Ghazi Khan, Rahim Yar Khan, Muzaffargarh, Layyah, Khanewal, Vehari, Lodhran, and Bahawalnagar across southern Punjab.",
    paragraph:
      "Southern Punjab combines cotton ginning, sugar mills, date and mango belts, and growing urban corridors—so MEPCO sees heavy seasonal demand, irrigation loads, and urban AC peaks. Slab rate progression, government subsidies where policy applies, and FPA volatility can change bills even when habits stay steady. Sub-division and circle names on the bill help locate feeders; consumer number and reference number remain the primary online lookup keys through PITC. Duplicate PDFs support Easypaisa and JazzCash bill payments, bank app transfers, and printed copies for landlords or auditors.",
    seasonalNote:
      "South Punjab's April–September heat runs hotter and longer than the rest of the province, and it overlaps with the cotton-picking and tube-well irrigation season across Multan, Bahawalpur, and Muzaffargarh.",
  },
  pesco: {
    headline:
      "PESCO distributes power in Peshawar, Mardan, Swat, Abbottabad, Kohat, and across much of Khyber Pakhtunkhwa.",
    paragraph:
      "From Peshawar’s commercial cores to Swat’s tourism and horticulture valleys, PESCO balances mountainous feeders, industrial estates, and rural domestic demand. Consumers watch for load-shedding schedules, transformer maintenance notices, and billing-cycle alignment when comparing units consumed. FPA, surcharges, and NEPRA-mandated line items appear alongside meter readings on the duplicate bill; online payment via mobile wallets and bank apps is widely used, with reference numbers sufficient for most rails.",
    seasonalNote:
      "Peshawar's valley summers drive city AC demand while Swat and Dir see a tourist-season load spike in hotels and guesthouses—two different peaks feeding into the same PESCO tariff.",
  },
  hazeco: {
    headline:
      "HAZECO serves the Hazara division—Abbottabad, Mansehra, Haripur, Battagram, and surrounding hill communities.",
    paragraph:
      "Mountainous terrain, tourism traffic, and urban growth around Abbottabad and Mansehra shape feeder planning and outage response. Domestic consumers, small businesses, and educational institutions all rely on the same tariff building blocks: unit charges, time-of-use where meters support it, taxes, and periodic FPA adjustments. A clear duplicate electricity bill helps resolve billing questions with the sub-division, supports bank or wallet payment, and documents consumption for rental or expense claims.",
    seasonalNote:
      "Hazara's hill climate runs cooler in summer than the Punjab plains, so HAZECO's bill swings tend to track winter heating and tourist-season guesthouse load in Abbottabad and Mansehra more than AC demand.",
  },
  hesco: {
    headline:
      "HESCO covers Hyderabad, Mirpurkhas, Nawabshah (Shaheed Benazirabad), Sanghar, Thatta, and large parts of interior Sindh.",
    paragraph:
      "Interior Sindh pairs Karachi-hinterland industry with rice, sugar, and livestock economies—so HESCO bills reflect irrigation pumps, commercial loads, and urban housing estates. Sea breeze vs inland heat drives seasonal AC use; slab rates and FPA still dominate explanations for ‘why did my bill jump?’ Duplicate bills retrieved by reference number align with PITC records for GST lines, TV fee, arrears, and due dates—supporting online payment flows and printed copies where counters require paper.",
    seasonalNote:
      "Hyderabad and interior Sindh run hot and humid for a longer stretch of the year than upcountry Punjab, and Nawabshah/Mirpurkhas add rice and sugar-belt irrigation pumping on top of that heat.",
  },
  sepco: {
    headline:
      "SEPCO serves Sukkur, Larkana, Shikarpur, Jacobabad, Dadu, Khairpur, and northern/interior Sindh load centers.",
    paragraph:
      "The Sukkur–Larkana belt mixes canal agriculture, growing towns, and commercial corridors along the Indus. SEPCO consumers track meter readings, billing month labels, and distribution loss context that shows up indirectly through tariff and FPA. Whether paying through a bank app, over-the-counter, or digital wallet, the reference number on the duplicate PDF is the anchor; protected category eligibility and slab transitions matter for households trying to stay within lower unit tiers.",
    seasonalNote:
      "The Sukkur-Larkana belt along the Indus sees canal-irrigation pumping season stack on top of upper-Sindh's hot, dry summer, pushing agricultural and domestic meters up together.",
  },
  qesco: {
    headline:
      "QESCO distributes electricity in Quetta, Gwadar, Sibi, Kalat, Chaman, and much of Balochistan.",
    paragraph:
      "Long feeders, industrial and mining pockets, and dispersed settlements make reliability and billing clarity equally important. QESCO bills still follow national NEPRA building blocks—unit charges, taxes, FPA, TV fee—with consumer-specific meter details printed for each cycle. Travelers, businesses, and residents use duplicate bills for reimbursements, rent compliance, and payment at banks or mobile wallets; keeping a saved PDF avoids courier delays for paper bills.",
    seasonalNote:
      "Balochistan's wide day-night temperature swing and Quetta's cold winters mean QESCO bills often move with heating loads as much as cooling, alongside mining and industrial demand around Chaman and Khuzdar.",
  },
  tesco: {
    headline:
      "TESCO serves consumers in merged tribal districts and former FATA areas under a specialized distribution setup.",
    paragraph:
      "TESCO consumers often cross-check reference numbers against SMS alerts and sub-division records while navigating security and infrastructure transitions. Bills include the same statutory surcharges and fuel adjustments as other DISCOs, with slab and category lines dictating unit price. Online duplicate retrieval through PITC-backed flows supports JazzCash, Easypaisa, and banking channels where mobile coverage allows—reducing dependence on slow paper delivery in remote valleys.",
    seasonalNote:
      "The merged tribal districts' grid is still being extended and metered in stages, so billing cycles and reference-number continuity can be less predictable here than in longer-established DISCO territories.",
  },
};

export function getDiscoServiceArea(id: string): DiscoServiceArea | undefined {
  return AREAS[id.toLowerCase()];
}
