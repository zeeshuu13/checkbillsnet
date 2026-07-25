/**
 * Per-DISCO "how to read your bill" step-by-step infographic images, keyed by disco id.
 * Only companies with a real bill screenshot on file get an entry — never substitute one
 * company's bill layout for another's.
 */
export const DISCO_HOW_TO_READ_INFOGRAPHIC: Record<string, string> = {
  mepco: "/how-to-understand-mepco-bill.png",
};

/** Per-DISCO "how to find your reference number" infographic images, same rule as above. */
export const DISCO_REFERENCE_NUMBER_INFOGRAPHIC: Record<string, string> = {
  mepco: "/How-to-find-reference-number.png",
  lesco: "/How-to-find-reference-number-lesco.png",
  fesco: "/How-to-find-reference-number-fesco.png",
  gepco: "/How-to-find-reference-number-gepco.png",
  hesco: "/How-to-find-reference-number-hesco.png",
  iesco: "/How-to-find-reference-number-iesco.png",
  pesco: "/How-to-find-reference-number-pesco.png",
  qesco: "/How-to-find-reference-number-qesco.png",
};
