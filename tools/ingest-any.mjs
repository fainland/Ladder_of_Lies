import fs from "node:fs/promises";
import path from "node:path";

// ----- config -----
const IN_FILE  = path.resolve(process.cwd(), "tools", "in", "claims.any"); // paste ANY format here
const OUT_DIR  = path.resolve(process.cwd(), "tools", "data");
await fs.mkdir(OUT_DIR, { recursive: true });

// ----- helpers -----
function normalizeSmartQuotes(s) {
  return s
    .replace(/\u201C|\u201D/g, '"')   // “ ”
    .replace(/\u2018|\u2019/g, "'");  // ‘ ’
}
function slugify(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
}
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
function isFutureDate(iso) { return new Date(iso).getTime() > Date.now(); }

// Split into JSON objects robustly via brace-depth parsing with quote awareness.
function splitJsonObjects(raw) {
  const s = normalizeSmartQuotes(raw).trim();
  // If it's a JSON array already, parse and return
  if (s.startsWith("[") && s.endsWith("]")) {
    try {
      const arr = JSON.parse(s);
      if (Array.isArray(arr)) return arr.map(x => JSON.stringify(x));
    } catch { /* fallthrough */ }
  }
  // If it looks like JSONL (one object per line), try that fast path
  if (s.includes("\n") && !s.includes("}{")) {
    const lines = s.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    let ok = true;
    for (const l of lines) { try { JSON.parse(l); } catch { ok = false; break; } }
    if (ok) return lines;
  }
  // Otherwise: brace-depth splitter
  const out = [];
  let depth = 0, inStr = false, esc = false;
  let buf = "";
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    buf += ch;
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (ch === "\\") { esc = true; continue; }
      if (ch === '"') inStr = false;
      continue;
    } else {
      if (ch === '"') { inStr = true; continue; }
      if (ch === "{") depth++;
      else if (ch === "}") depth--;
      if (depth === 0 && buf.trim()) {
        const trimmed = buf.trim();
        if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
          out.push(trimmed);
          buf = "";
        }
      }
    }
  }
  if (out.length === 0) throw new Error("Could not split any JSON objects. Check input format.");
  return out;
}

function parseJsonSafe(str, label) {
  try { return JSON.parse(str); }
  catch (e) {
    // try removing raw newlines inside strings (rare edge case)
    const fixed = str.replace(/"(?:[^"\\]|\\.)*"/g, (m) => m.replace(/\n+/g, "\\n"));
    return JSON.parse(fixed);
  }
}

function splitTags(val) {
  return (val || "").split(";").map(s => s.trim()).filter(Boolean);
}

function ensureArray(a) { return Array.isArray(a) ? a : (a ? [a] : []); }

// ----- main -----
async function main() {
  const raw = await fs.readFile(IN_FILE, "utf8");
  const chunks = splitJsonObjects(raw);
  const objs = chunks.map((c, i) => parseJsonSafe(c, `obj#${i+1}`));

  const TIER_OK = new Set(["false","misleading","unfounded"]);
  const seen = new Set();
  const claimsRows = [];
  const figureMap = new Map();

  for (const c of objs) {
    // Normalize fields
    let id = c.id;
    if (typeof id !== "string") id = String(id ?? "").trim();
    if (!id) throw new Error("Claim missing id");
    if (seen.has(id)) throw new Error(`Duplicate id: ${id}`);
    seen.add(id);

    let slug = (c.slug || slugify(id)).trim();
    let dateISO = String(c.dateISO || "").trim();
    // fix accidental patterns like 2020-09-2020 -> try to derive a valid date
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) {
      const m = dateISO.match(/(\d{4})[-/](\d{2})[-/](\d{2})/);
      if (m) dateISO = `${m[1]}-${m[2]}-${m[3]}`;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) throw new Error(`Invalid dateISO for ${id}: ${dateISO}`);
    if (isFutureDate(dateISO)) throw new Error(`dateISO is in the future for ${id}: ${dateISO}`);

    const person = (c.person || "").trim();
    const roleAtTime = (c.roleAtTime || "").trim();
    const location = (c.location || "").trim();
    const claimText = (c.claimText || "").trim();
    const tier = String(c.tier || "").trim().toLowerCase();
    if (!TIER_OK.has(tier)) throw new Error(`Invalid tier for ${id}: ${tier}`);

    const topicTags = Array.isArray(c.topicTags) ? c.topicTags : splitTags(c.topicTags);
    const rebuttalSummary = (c.rebuttalSummary || "").trim();
    const rebuttalSources = ensureArray(c.rebuttalSources);
    const contextSummary = (c.contextSummary || "").trim();
    const relatedActions = ensureArray(c.relatedActions);
    const media = ensureArray(c.media);

    claimsRows.push({
      id, slug, dateISO, person, roleAtTime, location, claimText,
      "topicTags|semicolon_separated": (topicTags || []).join(";"),
      tier, rebuttalSummary,
      "rebuttalSources|json_array": JSON.stringify(rebuttalSources || []),
      contextSummary,
      "relatedActions|json_array": JSON.stringify(relatedActions || []),
      "media|json_array": JSON.stringify(media || [])
    });

    if (person) {
      const figId = slugify(person);
      if (!figureMap.has(figId)) {
        figureMap.set(figId, {
          id: figId,
          slug: figId,
          name: person,
          summary: roleAtTime || "",
          "roles|semicolon_separated": roleAtTime || "",
          imageUrl: ""
        });
      }
    }
  }

  // Write CSVs
  const claimsHeaders = [
    "id","slug","dateISO","person","roleAtTime","location","claimText",
    "topicTags|semicolon_separated","tier","rebuttalSummary",
    "rebuttalSources|json_array","contextSummary","relatedActions|json_array","media|json_array"
  ];
  await fs.writeFile(path.join(OUT_DIR, "claims.csv"), toCSV(claimsHeaders, claimsRows), "utf8");

  const figuresHeaders = ["id","slug","name","summary","roles|semicolon_separated","imageUrl"];
  await fs.writeFile(path.join(OUT_DIR, "figures.csv"), toCSV(figuresHeaders, [...figureMap.values()]), "utf8");

  // Create an empty ladders.csv with headers if not present
  const laddersPath = path.join(OUT_DIR, "ladders.csv");
  await fs.stat(laddersPath).catch(async () => {
    const laddersHeaders = ["id","slug","title","summary","steps|json_array","topics|semicolon_separated"];
    await fs.writeFile(laddersPath, toCSV(laddersHeaders, []), "utf8");
  });

  console.log(`Ingested ${objs.length} claims → wrote CSVs to ${OUT_DIR}`);
}
main().catch(e => { console.error(e); process.exit(1); });
