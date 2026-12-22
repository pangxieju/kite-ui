#!/usr/bin/env node
// Validates the Kite UI locale language packs:
//  - locale/lang/ has exactly the 39 Vant-aligned language files
//  - every file exports a flat object of non-empty strings with the same key set as zh-CN
//  - no duplicate keys
//  - locale/index.ts only statically imports zh-CN
//  - packages/components/package.json exports ./locale and ./locale/lang/*
//  - every ktTranslate('literal') used in component sources exists in zh-CN
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "..");
const localeDir = path.join(repo, "packages/components/uni_modules/kite-ui/locale");
const langDir = path.join(localeDir, "lang");
const compRoot = path.join(repo, "packages/components/uni_modules/kite-ui");

const EXPECTED_LANGS = [
  "ar-SA",
  "bg-BG",
  "bn-BD",
  "da-DK",
  "de-DE",
  "de-DE-formal",
  "el-GR",
  "en-US",
  "eo-EO",
  "es-ES",
  "fa-IR",
  "fr-FR",
  "he-IL",
  "hi-IN",
  "id-ID",
  "is-IS",
  "it-IT",
  "ja-JP",
  "kk-KZ",
  "km-KH",
  "ko-KR",
  "la-LA",
  "mm-MN",
  "nb-NO",
  "nl-NL",
  "nn-NO",
  "pl-PL",
  "pt-BR",
  "ro-RO",
  "ru-RU",
  "sr-RS",
  "sv-SE",
  "th-TH",
  "tr-TR",
  "uk-UA",
  "vi-VN",
  "zh-CN",
  "zh-HK",
  "zh-TW",
];
const SHARED_VANT_KEYS = ["confirm", "cancel", "loading", "delete"];
const KITE_KEYS = ["ktEmpty", "ktClose"];
const REQUIRED_KEYS = [...SHARED_VANT_KEYS, ...KITE_KEYS];

const errors = [];
const fail = (msg) => errors.push(msg);

/** Parse `export default { key: "value", ... } as Record<string, string>` into entries (detects duplicate keys). */
function parseLangFile(file) {
  const src = fs.readFileSync(file, "utf8");
  const start = src.indexOf("export default {");
  if (start === -1) throw new Error("missing `export default {`");
  const body = src.slice(start);
  const entries = [];
  const seen = new Set();
  const re = /^\s{2}([A-Za-z_]\w*):\s*("(?:[^"\\]|\\.)*")\s*,?\s*$/gm;
  let m;
  while ((m = re.exec(body)) !== null) {
    if (seen.has(m[1])) fail(`${path.basename(file)}: duplicate key "${m[1]}"`);
    seen.add(m[1]);
    let value;
    try {
      value = JSON.parse(m[2]);
    } catch {
      value = null;
    }
    if (typeof value !== "string" || value.trim() === "") {
      fail(`${path.basename(file)}: key "${m[1]}" has an empty or invalid value`);
    }
    entries.push([m[1], value]);
  }
  // Any line that looks like a key but was not matched (e.g. nested object / template literal) is an error.
  const keyLike = body.match(/^\s{2}[A-Za-z_]\w*:/gm) || [];
  if (keyLike.length !== entries.length) {
    fail(`${path.basename(file)}: contains non-flat or unparseable entries`);
  }
  return entries;
}

// 1) file set
const actualFiles = fs.existsSync(langDir)
  ? fs
      .readdirSync(langDir)
      .filter((f) => f.endsWith(".ts"))
      .map((f) => f.replace(/\.ts$/, ""))
      .sort()
  : [];
const expectedSorted = [...EXPECTED_LANGS].sort();
const missing = expectedSorted.filter((l) => !actualFiles.includes(l));
const extra = actualFiles.filter((l) => !expectedSorted.includes(l));
if (missing.length) fail(`missing language files: ${missing.join(", ")}`);
if (extra.length) fail(`unexpected language files: ${extra.join(", ")}`);
if (actualFiles.length !== EXPECTED_LANGS.length) {
  fail(`expected ${EXPECTED_LANGS.length} language files, found ${actualFiles.length}`);
}

// 2) key sets
let zhKeys = null;
const parsed = {};
for (const lang of actualFiles) {
  const file = path.join(langDir, `${lang}.ts`);
  let entries;
  try {
    entries = parseLangFile(file);
  } catch (e) {
    fail(`${lang}.ts: ${e.message}`);
    continue;
  }
  parsed[lang] = Object.fromEntries(entries);
  const keys = entries.map(([k]) => k).sort();
  if (lang === "zh-CN") {
    zhKeys = keys;
    for (const k of REQUIRED_KEYS) {
      if (!keys.includes(k)) fail(`zh-CN.ts: missing required key "${k}"`);
    }
  }
}
if (zhKeys != null) {
  for (const lang of Object.keys(parsed)) {
    const keys = Object.keys(parsed[lang]).sort();
    const miss = zhKeys.filter((k) => !keys.includes(k));
    const more = keys.filter((k) => !zhKeys.includes(k));
    if (miss.length) fail(`${lang}.ts: missing keys vs zh-CN: ${miss.join(", ")}`);
    if (more.length) fail(`${lang}.ts: extra keys vs zh-CN: ${more.join(", ")}`);
  }
}

// 3) locale/index.ts static imports only zh-CN
const indexSrc = fs.readFileSync(path.join(localeDir, "index.ts"), "utf8");
const langImports = [...indexSrc.matchAll(/from\s+["']\.\/lang\/([^"']+)["']/g)].map((m) => m[1]);
for (const imp of langImports) {
  if (imp !== "zh-CN")
    fail(`locale/index.ts: must only statically import zh-CN (found ./lang/${imp})`);
}
if (!langImports.includes("zh-CN")) fail("locale/index.ts: must statically import ./lang/zh-CN");
const supportedMatch = /KT_SUPPORTED_LOCALES[^=]*=\s*\[([\s\S]*?)\]/.exec(indexSrc);
if (!supportedMatch) {
  fail("locale/index.ts: KT_SUPPORTED_LOCALES not found");
} else {
  const listed = [...supportedMatch[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]).sort();
  const diff = EXPECTED_LANGS.filter((l) => !listed.includes(l));
  if (diff.length) fail(`locale/index.ts: KT_SUPPORTED_LOCALES missing ${diff.join(", ")}`);
}

// 4) package.json exports
const pkg = JSON.parse(
  fs.readFileSync(path.join(repo, "packages/components/package.json"), "utf8"),
);
const exp = pkg.exports || {};
if (!exp["./locale"]) fail('packages/components/package.json: exports["./locale"] missing');
if (!exp["./locale/lang/*"])
  fail('packages/components/package.json: exports["./locale/lang/*"] missing');

// 5) ktTranslate('literal') keys used by component sources exist in zh-CN
function walk(dir, out) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    if (name === "node_modules" || name === "unpackage") continue;
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (p.endsWith(".uvue") || p.endsWith(".ts")) out.push(p);
  }
  return out;
}
const sourceFiles = walk(compRoot, []).filter((f) => !f.includes(`${path.sep}locale${path.sep}`));
for (const file of sourceFiles) {
  const src = fs.readFileSync(file, "utf8");
  for (const m of src.matchAll(/ktTranslate\(\s*['"]([A-Za-z_]\w*)['"]\s*\)/g)) {
    if (zhKeys != null && !zhKeys.includes(m[1])) {
      fail(`${path.relative(repo, file)}: ktTranslate('${m[1]}') key not present in zh-CN.ts`);
    }
  }
}

if (errors.length) {
  console.error(`[check:locales] ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `[check:locales] OK — ${actualFiles.length} language files, keys: ${zhKeys.join(", ")}`,
);
