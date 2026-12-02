import codes from "@/data/denial_codes.json";

// Every entry in the data file has been checked against the official X12 lists.
export const allCodes = codes;

export const OFFICIAL_LISTS = {
  CARC: "https://x12.org/codes/claim-adjustment-reason-codes",
  RARC: "https://x12.org/codes/remittance-advice-remark-codes",
};

export const GROUP_ORDER = [
  "Your Share of the Cost",
  "Billing Errors and Missing Information",
  "Eligibility and Other Insurance",
  "Coverage Limits and Medical Necessity",
  "Authorization, Referrals and Network",
  "Payment Rules and Bundling",
  "Remark Codes",
];

export function toSlug(code) {
  return code.toLowerCase().replace(/[^a-z0-9]/g, "-");
}

export function getAllSlugs() {
  return allCodes.map((c) => ({ slug: toSlug(c.code) }));
}

export function getCodeBySlug(slug) {
  return allCodes.find((c) => toSlug(c.code) === slug) || null;
}

export function getCodesByGroup() {
  const map = {};
  for (const c of allCodes) {
    if (!map[c.group]) map[c.group] = [];
    map[c.group].push(c);
  }
  return map;
}

export function getRelatedCodes(code) {
  const entry = allCodes.find((c) => c.code === code);
  if (!entry || !entry.related_codes) return [];
  return entry.related_codes
    .map((rc) => allCodes.find((c) => c.code === rc))
    .filter(Boolean);
}
