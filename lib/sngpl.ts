export const SNGPL_PROVIDER = {
  name: "Sui Northern Gas Pipelines Limited",
  acronym: "SNGPL",
  consumerDigits: 11,
  historyKey: "cb_sngpl_history",
};

const SNGPL_VIEWBILL_BASE = "https://www.sngpl.com.pk/viewbill";

export function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export function formatSngplConsumer(value: string) {
  return digitsOnly(value).replace(/(\d{5})(?=\d)/g, "$1 ").trim();
}

export function isValidSngplConsumer(value: string) {
  return digitsOnly(value).length === SNGPL_PROVIDER.consumerDigits;
}

export function buildSngplBillUrl(consumer: string) {
  const normalized = digitsOnly(consumer);
  const params = new URLSearchParams({
    mdids: "85",
    pgname: "PAGES_NAME",
    proc: "viewbill",
    consumer: normalized,
    client: "ANDROID",
    contype: "NewCon",
    secs: "ss7xa852op845",
    cats: "ct456712337",
    artcl: "artuyh709123465",
  });

  return `${SNGPL_VIEWBILL_BASE}?${params.toString()}`;
}
