/** Problem → solution Q&A for /help page (visible copy + FAQPage JSON-LD). */
export const ELECTRICITY_PROBLEMS_FAQ = [
  {
    question: "My electricity bill is too high this month — what should I check first?",
    answer:
      "Compare ‘units consumed’ with last month, then scan FPA (fuel adjustment) and whether you crossed a higher slab. Seasonal AC or heater use often explains spikes. If the meter reading looks wrong, contact your DISCO with your reference number.",
  },
  {
    question: "I lost my printed bill — how can I get my reference number?",
    answer:
      "Check SMS alerts from your DISCO, past bank or wallet payment receipts, email from your landlord, or older PDFs. The reference is usually 10–14 digits and stays the same unless your meter or account changed.",
  },
  {
    question: "The duplicate bill will not load on CheckBills.net — what can I try?",
    answer:
      "Confirm every digit of the reference matches your bill, remove spaces, retry after a minute, and try another network. PITC can be slow at peak times. If it still fails, try again later or contact your DISCO if the issue persists for days.",
  },
  {
    question: "Can I pay my bill through CheckBills.net?",
    answer:
      "No — we only help you view the official duplicate. Pay via JazzCash, Easypaisa, bank apps, or authorized counters using the reference and amount from your bill.",
  },
  {
    question: "What is FPA and why does it change every month?",
    answer:
      "FPA (Fuel Price Adjustment) reflects changes in power-generation fuel costs approved by regulators. It can increase or decrease your bill even when usage is similar.",
  },
  {
    question: "What are peak hours and how do they affect my bill?",
    answer:
      "If you have a Time-of-Use (TOU) meter, peak hours are expensive windows (often evening). Heavy loads during peak cost more per kWh than off-peak. Shift flexible usage where possible.",
  },
  {
    question: "My area has a long outage — who do I call?",
    answer:
      "Outages and feeder faults are handled by your local DISCO, not by bill lookup sites. Use the helpline or complaint channels printed on your bill or the DISCO’s official website.",
  },
  {
    question: "The bill shows the wrong meter reading — what should I do?",
    answer:
      "Note previous and current readings, photograph the meter if safe, and open a complaint with your DISCO subdivision (SDO) office. Do not rely on third-party sites to change official readings.",
  },
  {
    question: "I need a duplicate bill for the bank or landlord — is the online PDF valid?",
    answer:
      "Many banks and landlords accept an official duplicate from the PITC portal. Requirements vary — confirm with them. Printing or saving as PDF from your browser is usually fine.",
  },
  {
    question: "How do slab rates work on domestic bills?",
    answer:
      "Higher monthly consumption can push part of your units into a higher price tier. That is why small increases in kWh sometimes cause a larger jump in rupees.",
  },
  {
    question: "Is CheckBills.net an official government or DISCO website?",
    answer:
      "No. We are an independent tool that connects your reference number to the official PITC bill portal. For policy, outages, and account disputes, use your DISCO’s official channels.",
  },
  {
    question: "Can I check bills for commercial or industrial connections?",
    answer:
      "Yes, if your connection uses the same PITC DISCO bill path and you have the correct reference number. Tariff category and taxes differ from residential accounts.",
  },
  {
    question: "What is the difference between WAPDA and my DISCO?",
    answer:
      "People still say ‘WAPDA bill’ for routine electricity bills. In practice your DISCO distributes power and issues the bill; national policy and NEPRA shape tariffs and surcharges that appear on it.",
  },
  {
    question: "How do I reduce my electricity bill in Pakistan?",
    answer:
      "Improve efficiency (LED, inverter AC), avoid unnecessary load during peak if you have TOU, seal rooms, service AC filters, and track slab tiers. See our guides for detailed steps.",
  },
  {
    question: "Does Karachi (K-Electric) work on CheckBills.net?",
    answer:
      "No. K-Electric serves Karachi and nearby areas and is not in the same PITC DISCO list as the 11 companies we support here.",
  },
  {
    question: "Where is my consumer or reference number on the bill?",
    answer:
      "Usually in the top section near your name and address, labeled Reference No., Consumer Reference, or similar. It is numeric and typically 10–14 digits.",
  },
  {
    question: "I paid but the next bill still shows arrears — what next?",
    answer:
      "Keep your payment receipt or transaction ID, allow a few days for posting, then contact your DISCO billing office with your reference number if arrears look incorrect.",
  },
  {
    question: "Can I use the bill calculator instead of my real bill?",
    answer:
      "The calculator gives a rough educational estimate only. Always use your official duplicate bill from PITC for the exact amount, taxes, and due date before paying.",
  },
] as const;
