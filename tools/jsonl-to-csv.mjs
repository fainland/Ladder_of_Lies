import fs from "node:fs/promises";
import path from "node:path";

const IN_DIR   = path.resolve(process.cwd(), "tools", "in");
const OUT_DIR  = path.resolve(process.cwd(), "tools", "data");
await fs.mkdir(OUT_DIR, { recursive: true });

function escCSV(s) {
  if (s == null) return "";
  const str = String(s);
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}
function toCSV(headers, rows) {
  const head = headers.join(",");
  const body = rows.map(r => headers.map(h => escCSV(r[h] ?? "")).join(",")).join("\n");
  return head + "\n" + body + "\n";
}
function slugify(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""); }

function splitUnique(arr) {
  return [...new Set(arr.filter(Boolean))];
}

function parseJSONL(text) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  return lines.map((l, i) => {
    try { return JSON.parse(l); }
    catch (e) { throw new Error(`Invalid JSON on line ${i+1}: ${e.message}\n${l.slice(0,200)}`); }
  });
}

async function main() {
  // Required: claims.jsonl
  const claimsPath  = path.join(IN_DIR, "claims.jsonl");
  const laddersPath = path.join(IN_DIR, "ladders.jsonl"); // optional
  const hasClaims   = await fs.stat(claimsPath).then(()=>true).catch(()=>false);
  if (!hasClaims) throw new Error(`Expected ${claimsPath} with one JSON object per line.`);

  const claimsRaw = await fs.readFile(claimsPath, "utf8");
  const claims = parseJSONL(claimsRaw);

  // Normalize & validate claims
  const seen = new Set();
  const tiers = new Set(["false","misleading","unfounded"]);
  const claimsRows = [];
  const figureMap = new Map(); // id -> figure

  for (const c of claims) {
    const id = c.id?.trim();
    if (!id) throw new Error("Claim missing id");
    if (seen.has(id)) throw new Error(`Duplicate claim id: ${id}`);
    seen.add(id);

    const slug = (c.slug || slugify(id)).trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(c.dateISO || "")) {
      throw new Error(`Claim ${id} has invalid dateISO: ${c.dateISO}`);
    }
    if (!tiers.has(c.tier)) {
      throw new Error(`Claim ${id} has invalid tier: ${c.tier}`);
    }

    // Collect figures from claims if you don't provide a separate figures JSONL
    const figId = slugify(c.person || "");
    if (c.person) {
      if (!figureMap.has(figId)) {
        figureMap.set(figId, {
          id: figId,
          slug: figId,
          name: c.person,
          summary: c.roleAtTime || "",
          "roles|semicolon_separated": c.roleAtTime ? c.roleAtTime : "",
          imageUrl: ""
        });
      }
    }

    claimsRows.push({
      id,
      slug,
      dateISO: c.dateISO,
      person: c.person || "",
      roleAtTime: c.roleAtTime || "",
      location: c.location || "",
      claimText: c.claimText || "",
      "topicTags|semicolon_separated": (c.topicTags || []).join(";"),
      tier: c.tier,
      rebuttalSummary: c.rebuttalSummary || "",
      "rebuttalSources|json_array": JSON.stringify(c.rebuttalSources || []),
      contextSummary: c.contextSummary || "",
      "relatedActions|json_array": JSON.stringify(c.relatedActions || []),
      "media|json_array": JSON.stringify(c.media || []),
    });
  }

  // Write claims.csv
  const claimsHeaders = [
    "id","slug","dateISO","person","roleAtTime","location","claimText",
    "topicTags|semicolon_separated","tier","rebuttalSummary",
    "rebuttalSources|json_array","contextSummary","relatedActions|json_array","media|json_array"
  ];
  await fs.writeFile(path.join(OUT_DIR, "claims.csv"), toCSV(claimsHeaders, claimsRows), "utf8");

  // Write figures.csv (derived from claims unless user provides a figures.jsonl)
  const figuresRows = [...figureMap.values()];
  const figuresHeaders = ["id","slug","name","summary","roles|semicolon_separated","imageUrl"];
  await fs.writeFile(path.join(OUT_DIR, "figures.csv"), toCSV(figuresHeaders, figuresRows), "utf8");

  // Optional ladders.jsonl
  const hasLadders = await fs.stat(laddersPath).then(()=>true).catch(()=>false);
  if (hasLadders) {
    const laddersRaw = await fs.readFile(laddersPath, "utf8");
    const ladders = parseJSONL(laddersRaw);
    const laddersRows = ladders.map(l => ({
      id: l.id,
      slug: (l.slug || slugify(l.id)).trim(),
      title: l.title,
      summary: l.summary || "",
      "steps|json_array": JSON.stringify(l.steps || []),
      "topics|semicolon_separated": splitUnique(l.topics || []).join(";")
    }));
    const laddersHeaders = ["id","slug","title","summary","steps|json_array","topics|semicolon_separated"];
    await fs.writeFile(path.join(OUT_DIR, "ladders.csv"), toCSV(laddersHeaders, laddersRows), "utf8");
  } else {
    // Create an empty ladders.csv with just headers so the downstream importer is happy
    const laddersHeaders = ["id","slug","title","summary","steps|json_array","topics|semicolon_separated"];
    await fs.writeFile(path.join(OUT_DIR, "ladders.csv"), toCSV(laddersHeaders, []), "utf8");
  }

  console.log(`Wrote CSVs to ${OUT_DIR}`);
}
main().catch(e => { console.error(e); process.exit(1); });
