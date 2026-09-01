export const BILL_DECODER_FAQ = [
  {
    question: "Do all 11 DISCOs print the same fields on their bills?",
    answer:
      "The core fields are the same everywhere because every DISCO bills through PITC's shared platform — reference number, meter readings, tariff code, FPA, GST, arrears and the payable amount appear in a consistent layout across MEPCO, LESCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO and HAZECO bills. Minor label wording (\"Amount Payable\" vs \"Payable Amount\") and the exact position of a field can differ slightly by DISCO.",
  },
  {
    question: "Why does my bill show a charge that isn't explained here?",
    answer:
      "This decoder covers the fields that appear on the large majority of domestic bills. Commercial, industrial and agricultural tariffs carry extra fields — maximum demand, power factor penalties, time-of-use peak/off-peak splits — that don't apply to standard residential A-1 bills. If a line genuinely isn't listed here, your subdivision office's commercial desk can identify it from the tariff code.",
  },
  {
    question: "Is a number on my duplicate bill from CheckBills.net different from my printed bill?",
    answer:
      "No — the duplicate is retrieved directly from PITC's system and shows the same figures as your original printed bill. If a number looks different, compare the billing month on both first; a common cause is comparing two different months' bills rather than an actual discrepancy.",
  },
  {
    question: "Can this decoder tell me if my bill is wrong?",
    answer:
      "It can help you identify which field looks off and why — for example, spotting that arrears match last month's unpaid balance, or that an adjustment lines up with a recent estimated reading. It can't access your account or confirm whether a specific charge is correct; that always needs your DISCO's billing office.",
  },
];
