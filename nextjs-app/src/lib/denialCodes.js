import codes from "@/data/denial_codes.json";

export const allCodes = codes.filter((entry) => entry.type === "CARC" && ["4", "5"].includes(entry.code));

export const GROUP_ORDER = [
  "Claim Adjustment",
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

export function isKnownCodeSlug(slug) {
  return codes.some((entry) => toSlug(entry.code) === slug);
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
