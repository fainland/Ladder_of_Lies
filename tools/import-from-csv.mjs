import fs from "node:fs/promises";
import path from "node:path";
import { parse } from "csv-parse/sync";

// --- config
const DATA_DIR = path.resolve(process.cwd(), "tools", "data"); // put CSVs here
const OUT_FILE = path.resolve(process.cwd(), "client", "src", "data", "seed.json");

// --- helpers
function readCsv(file) {
  const text = fs.readFile(file, "utf-8");
  return text.then(t => parse(t, { columns: true, skip_empty_lines: true }));
}
function parseJSONField(val, label) {
  if (!val) return [];
  try { return JSON.parse(val); }
  catch (e) { throw new Error(`Invalid JSON in "${label}": ${val.slice(0,120)}…`); }
}
function splitTags(val) {
  return (val || "").split(";").map(s => s.trim()).filter(Boolean);
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }
function slugify(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""); }
function isFutureDate(iso) { return new Date(iso).getTime() > Date.now(); }

const claimsCsv   = path.join(DATA_DIR, "claims.csv");
const figuresCsv  = path.join(DATA_DIR, "figures.csv");
const laddersCsv  = path.join(DATA_DIR, "ladders.csv");

// --- read
const [claimsRows, figuresRows, laddersRows] = await Promise.all([
  readCsv(claimsCsv),
  readCsv(figuresCsv),
  readCsv(laddersCsv)
]);

// --- normalize & validate
const seenIds = new Set();
const TIER_OK = new Set(["false","misleading","unfounded"]);

const claims = claimsRows.map((r, i) => {
  const row = i + 2; // csv header = row 1
  const obj = {
    id: r.id?.trim(),
    slug: (r.slug || slugify(r.id)).trim(),
    dateISO: r.dateISO?.trim(),
    person: r.person?.trim(),
    roleAtTime: r.roleAtTime?.trim() || "",
    location: r.location?.trim() || "",
    claimText: r.claimText?.trim(),
    topicTags: splitTags(r["topicTags|semicolon_separated"]),
    tier: r.tier?.trim(),
    rebuttalSummary: r.rebuttalSummary?.trim(),
    rebuttalSources: parseJSONField(r["rebuttalSources|json_array"], `rebuttalSources row ${row}`),
    contextSummary: r.contextSummary?.trim() || "",
    relatedActions: parseJSONField(r["relatedActions|json_array"], `relatedActions row ${row}`),
    media: parseJSONField(r["media|json_array"], `media row ${row}`),
  };
  assert(obj.id, `claims.csv row ${row}: id required`);
  assert(!seenIds.has(obj.id), `claims.csv row ${row}: duplicate id ${obj.id}`);
  seenIds.add(obj.id);
  assert(/^\d{4}-\d{2}-\d{2}$/.test(obj.dateISO), `claims.csv row ${row}: invalid dateISO ${obj.dateISO}`);
  assert(!isFutureDate(obj.dateISO), `claims.csv row ${row}: dateISO is in the future`);
  assert(obj.person, `claims.csv row ${row}: person required`);
  assert(obj.claimText, `claims.csv row ${row}: claimText required`);
  assert(TIER_OK.has(obj.tier), `claims.csv row ${row}: tier must be one of ${[...TIER_OK].join(", ")}`);
  return obj;
});

const figures = figuresRows.map((r, i) => ({
  id: r.id?.trim(),
  slug: (r.slug || slugify(r.id)).trim(),
  name: r.name?.trim(),
  summary: (r.summary || "").trim(),
  roles: splitTags(r["roles|semicolon_separated"]),
  imageUrl: (r.imageUrl || "").trim()
}));

const ladders = laddersRows.map((r, i) => ({
  id: r.id?.trim(),
  slug: (r.slug || slugify(r.id)).trim(),
  title: r.title?.trim(),
  summary: (r.summary || "").trim(),
  steps: parseJSONField(r["steps|json_array"], `steps row ${i+2}`),
  topics: splitTags(r["topics|semicolon_separated"]),
}));

// cross-ref: ladder steps that reference claims must exist
const claimIdSet = new Set(claims.map(c => c.id));
for (const [i, lad] of ladders.entries()) {
  for (const s of lad.steps) {
    if (s?.type === "claim") {
      assert(claimIdSet.has(s.refId), `ladders.csv row ${i+2}: step refId "${s.refId}" not found in claims`);
    }
  }
}

// sort newest first for stable diffs
claims.sort((a,b) => (a.dateISO < b.dateISO ? 1 : a.dateISO > b.dateISO ? -1 : 0));

await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
await fs.writeFile(OUT_FILE, JSON.stringify({ claims, figures, ladders }, null, 2), "utf-8");
console.log(`Wrote ${OUT_FILE} with ${claims.length} claims, ${figures.length} figures, ${ladders.length} ladders.`);
