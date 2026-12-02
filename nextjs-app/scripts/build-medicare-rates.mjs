#!/usr/bin/env node
/**
 * Rebuilds the Medicare amounts in src/data/cms_rates.json from the official
 * CMS Physician Fee Schedule Relative Value File.
 *
 * CMS publishes a new file each quarter and new rates each January:
 * https://www.cms.gov/medicare/payment/fee-schedules/physician/pfs-relative-value-files
 *
 * Usage:
 *   node scripts/build-medicare-rates.mjs <path to PPRRVU....csv> "<release label>"
 *   e.g. node scripts/build-medicare-rates.mjs PPRRVU2026_Oct_nonQPP.csv "RVU26D, October 2026"
 *
 * Amounts are national payment amounts before geographic adjustment:
 * total relative value units x the conversion factor in the file. Codes that
 * Medicare does not pay under this fee schedule are dropped and reported.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [csvPath, release] = process.argv.slice(2);
if (!csvPath || !release) {
  console.error('Usage: node scripts/build-medicare-rates.mjs <PPRRVU csv> "<release label>"');
  process.exit(1);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ratesPath = resolve(root, "src/data/cms_rates.json");
const sourcePath = resolve(root, "src/data/cms_rates_source.json");

function parseLine(line) {
  const out = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

const lines = readFileSync(csvPath, "latin1").split(/\r?\n/);
const headerAt = lines.findIndex((l) => l.startsWith("HCPCS,MOD,"));
if (headerAt === -1) throw new Error("Could not find the HCPCS header row in the CMS file.");

// Column positions in the CMS layout (checked against the header rows above the data).
const COL = { code: 0, mod: 1, status: 3, nonFacNa: 7, facNa: 9, nonFacTotal: 11, facTotal: 12, convFactor: 25 };
const byCode = new Map();
for (const line of lines.slice(headerAt + 1)) {
  const row = parseLine(line);
  if (row[COL.code] && row[COL.mod] === "") byCode.set(row[COL.code], row);
}

const money = (rvu, cf) => Math.round(Number(rvu) * Number(cf) * 100) / 100;
const existing = JSON.parse(readFileSync(ratesPath, "utf8"));
const kept = [];
const dropped = [];
let convFactor = null;

for (const entry of existing) {
  const row = byCode.get(entry.cpt);
  if (!row || row[COL.status] !== "A") {
    dropped.push(`${entry.cpt} (${row ? `status ${row[COL.status]}` : "not in file"})`);
    continue;
  }
  convFactor = Number(row[COL.convFactor]);
  const nonFacility = row[COL.nonFacNa] === "NA" ? null : money(row[COL.nonFacTotal], convFactor);
  const facility = row[COL.facNa] === "NA" ? null : money(row[COL.facTotal], convFactor);
  kept.push({
    cpt: entry.cpt,
    description: entry.description,
    category: entry.category,
    // medicare_rate is the office-setting amount when CMS prices one, otherwise the facility amount.
    medicare_rate: nonFacility ?? facility,
    non_facility_rate: nonFacility,
    facility_rate: facility,
  });
}

writeFileSync(ratesPath, `${JSON.stringify(kept, null, 2)}\n`);
writeFileSync(
  sourcePath,
  `${JSON.stringify({ release, year: Number(/20\d\d/.exec(release)?.[0]) || null, conversion_factor: convFactor }, null, 2)}\n`,
);

console.log(`Wrote ${kept.length} codes from ${release} (conversion factor ${convFactor}).`);
if (dropped.length) console.log(`Dropped ${dropped.length} codes Medicare does not pay under this schedule: ${dropped.join(", ")}`);
