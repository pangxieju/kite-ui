#!/usr/bin/env node
// Docs i18n checks (architect §4.2):
//  - zh pages (docs/**/*.md) and en pages (docs/en/**/*.md) must pair 1:1
//  - every H2/H3 must carry an explicit {#id}; ids unique per page; id sets equal per pair
//  - English pages must not contain leftover Chinese paragraphs or placeholder text
//  - writes .vitepress/i18n-manifest.json for the language switch fallback
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const docsRoot = path.resolve(here, "..");
const enRoot = path.join(docsRoot, "en");
const manifestPath = path.join(docsRoot, ".vitepress", "i18n-manifest.json");

const errors = [];
const fail = (m) => errors.push(m);

function walk(dir, out) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    if (name === "node_modules" || name === ".vitepress" || name === "public") continue;
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (p.endsWith(".md")) out.push(p);
  }
  return out;
}

const zhFiles = walk(docsRoot, []).filter((f) => !f.startsWith(enRoot));
const enFiles = walk(enRoot, []);

const rel = (f, base) => path.relative(base, f).replace(/\\/g, "/");

// 1) pairing
const zhSet = new Set(zhFiles.map((f) => rel(f, docsRoot)));
const enSet = new Set(enFiles.map((f) => rel(f, enRoot)));
const manifest = {};
for (const r of zhSet) {
  if (!enSet.has(r)) fail(`missing English page for: ${r}`);
  else manifest[r] = "/en/" + r.replace(/\.md$/, "").replace(/(^|\/)index$/, "$1");
}
for (const r of enSet) {
  if (!zhSet.has(r)) fail(`English page has no Chinese counterpart: en/${r}`);
}

// 2) anchors + CJK per pair
function headingIds(src) {
  const ids = [];
  const re = /^(#{2,3})\s+(.*?)\s*\{#([^}]+)\}\s*$/gm;
  let m;
  while ((m = re.exec(src)) !== null) ids.push(m[3]);
  return ids;
}

function stripCode(src) {
  return src
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/[^\n]/g, " "))
    .replace(/`[^`]*`/g, " ")
    .replace(/\]\([^)]*\)/g, "](#)");
}

const PLACEHOLDER =
  /(待翻译|待补充|待完善|占位|部分英文|English \(partial\)|简体中文快速开始|TBD|TODO|FIXME)/i;
const CJK = /[\u4e00-\u9fff]/;

for (const r of zhSet) {
  const zhPath = path.join(docsRoot, r);
  const enPath = path.join(enRoot, r);
  if (!fs.existsSync(enPath)) continue;
  const zhSrc = fs.readFileSync(zhPath, "utf8");
  const enSrc = fs.readFileSync(enPath, "utf8");

  for (const [label, src] of [
    [r, zhSrc],
    ["en/" + r, enSrc],
  ]) {
    const ids = headingIds(src);
    const seen = new Set();
    for (const id of ids) {
      if (seen.has(id)) fail(`${label}: duplicate anchor #${id}`);
      seen.add(id);
    }
    const h2h3 = (src.match(/^#{2,3}\s+/gm) || []).length;
    if (ids.length < h2h3) {
      // Some H2/H3 lack an explicit {#id}
      fail(`${label}: ${h2h3 - ids.length} H2/H3 heading(s) missing an explicit {#id}`);
    }
  }

  const zhIds = [...new Set(headingIds(zhSrc))].sort();
  const enIds = [...new Set(headingIds(enSrc))].sort();
  const onlyZh = zhIds.filter((i) => !enIds.includes(i));
  const onlyEn = enIds.filter((i) => !zhIds.includes(i));
  if (onlyZh.length || onlyEn.length) {
    fail(
      `anchor mismatch for ${r}: zh-only [${onlyZh.join(", ")}], en-only [${onlyEn.join(", ")}]`,
    );
  }

  // 3) English leftovers (skip code, skip table rows, skip pure-anchor headings)
  const enBody = stripCode(enSrc)
    .split("\n")
    .filter((line) => !line.trim().startsWith("|"))
    .join("\n");
  const lines = enBody.split("\n");
  for (const line of lines) {
    if (CJK.test(line) && line.trim().length > 8) {
      fail(`en/${r}: leftover Chinese text: "${line.trim().slice(0, 60)}"`);
    }
  }
  const ph = stripCode(enSrc)
    .split("\n")
    .filter((line) => !line.trim().startsWith("|"))
    .join("\n");
  const phMatch = PLACEHOLDER.exec(ph);
  if (phMatch) fail(`en/${r}: placeholder text "${phMatch[1]}"`);
}

// 4) English component pages: no CJK left in demo code or prose/description.
//    The generic leftover scan above strips fenced code and skips table rows,
//    so Chinese in a demo snippet or a props-default cell (e.g. `'下拉即可刷新...'`)
//    slips through. Scan en/components/*.md directly; only whitelisted CJK is
//    allowed — URL targets (Chinese anchors), language names, and the
//    language-switch label — so code identifiers / brand names do not trip it.
const enComponentsRoot = path.join(enRoot, "components");
const ALLOW_CJK = ["简体中文", "繁體中文（香港）", "繁體中文（台灣）", "繁體中文", "日本語"];
for (const f of enFiles) {
  if (!f.startsWith(enComponentsRoot + path.sep)) continue;
  const label = "en/" + rel(f, enRoot);
  const lines = fs.readFileSync(f, "utf8").split("\n");
  for (let i = 0; i < lines.length; i++) {
    let scrubbed = lines[i]
      .replace(/\]\([^)]*\)/g, "](#)")
      .replace(/https?:\/\/[^\s)"]+/g, "")
      .replace(/\b(?:href|src|to)="[^"]*"/g, "");
    for (const phrase of ALLOW_CJK) scrubbed = scrubbed.split(phrase).join("");
    scrubbed = scrubbed.replace(/中\s*\/\s*EN/g, "");
    if (CJK.test(scrubbed)) {
      fail(`${label}:${i + 1}: CJK in demo/description: "${lines[i].trim().slice(0, 60)}"`);
    }
  }
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");

if (errors.length) {
  console.error(`[check:docs:i18n] ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `[check:docs:i18n] OK — ${zhSet.size} zh / ${enSet.size} en pages paired, anchors consistent, no English leftovers, no CJK in en component demos/descriptions`,
);
