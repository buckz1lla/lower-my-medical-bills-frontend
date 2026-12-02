import rates from "@/data/cms_rates.json";
import source from "@/data/cms_rates_source.json";

// Rebuilt from the official CMS file with scripts/build-medicare-rates.mjs.
export const medicareRates = rates;

export const ratesSource = {
  ...source,
  name: "Medicare Physician Fee Schedule Relative Value File",
  url: "https://www.cms.gov/medicare/payment/fee-schedules/physician/pfs-relative-value-files",
};

const tokenize = (text) => (text.toLowerCase().match(/[a-z0-9]+/g) || []);

export function findRate(cpt) {
  return rates.find((row) => row.cpt === String(cpt || "").trim()) || null;
}

// Ranks procedures by how many words of the query appear in the description, category or code.
export function searchRates(query, limit = 8) {
  const words = tokenize(query || "");
  if (!words.length) return [];

  return rates
    .map((row) => {
      const haystack = tokenize(`${row.description} ${row.category}`);
      const score = words.reduce((total, word) => {
        if (row.cpt.startsWith(word)) return total + 3;
        if (haystack.includes(word)) return total + 2;
        return haystack.some((h) => h.startsWith(word)) ? total + 1 : total;
      }, 0);
      return { row, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.row);
}

export const formatUsd = (amount) =>
  Number(amount).toLocaleString("en-US", { style: "currency", currency: "USD" });
