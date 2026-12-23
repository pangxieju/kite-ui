#!/usr/bin/env node
// Validates the demo-app i18n dictionary and usage:
//  - zh-CN / en-US key sets match, no empty values, no CJK in English copy
//    (the intentional `locale.zh` language name excepted)
//  - each dictionary has no duplicate keys (object literals silently overwrite)
//  - every key referenced by a demo page, a shared demo component, the demo
//    settings module, the demo platform list or App.uvue exists in both
//    languages and has non-empty copy. Both `t("key")` and `demoT("key")` count
//    (the header strings in demo-settings / demo-page use demoT directly), and
//    a renamed/removed key is therefore caught here instead of at runtime as a
//    raw key being rendered.
//  - no dictionary key is left unused (dead keys must be deleted from both packs)
//  - demo sources (pages, shared components, App.uvue) and pages.json contain no
//    hardcoded CJK copy outside comments (nav titles are neutral English on
//    purpose: the runtime title is translated by demo-page after mount)
import fs from "node:fs";
import path from "node:path";

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const repo = path.resolve(here, "..");
const demoRoot = path.join(repo, "packages/demo");
const dictFile = path.join(demoRoot, "common/demo-i18n.ts");
const settingsFile = path.join(demoRoot, "common/demo-settings.ts");
const pagesRoot = path.join(demoRoot, "pages");
const componentsRoot = path.join(demoRoot, "components");
const commonRoot = path.join(demoRoot, "common");
const pagesJsonFile = path.join(demoRoot, "pages.json");
const appFile = path.join(demoRoot, "App.uvue");

const src = fs.readFileSync(dictFile, "utf8");
const duplicateKeys = [];
function parseLang(name) {
  const start = src.indexOf(`"${name}": {`);
  if (start === -1) throw new Error(`dictionary block "${name}" not found`);
  const end = src.indexOf("\n  },", start);
  const body = src.slice(start, end);
  const out = {};
  const seen = new Set();
  for (const line of body.split("\n")) {
    const m = /^\s{4}"([^"]+)": "(.*)",?$/.exec(line);
    if (!m) continue;
    if (seen.has(m[1])) duplicateKeys.push(`${name}:${m[1]}`);
    seen.add(m[1]);
    out[m[1]] = m[2].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
  }
  return out;
}

const CJK = /[\u4e00-\u9fff]/;
const errors = [];
const zh = parseLang("zh-CN");
const en = parseLang("en-US");
for (const duplicateKey of duplicateKeys) {
  const colon = duplicateKey.indexOf(":");
  errors.push(
    `duplicate key in ${duplicateKey.slice(0, colon)} dictionary: ${duplicateKey.slice(colon + 1)}`,
  );
}
const zhKeys = Object.keys(zh).sort();
const enKeys = Object.keys(en).sort();

if (zhKeys.length !== enKeys.length)
  errors.push(`key count mismatch: zh=${zhKeys.length} en=${enKeys.length}`);
for (const k of zhKeys) {
  if (!(k in en)) errors.push(`missing en-US key: ${k}`);
  else {
    if (en[k].trim() === "") errors.push(`empty en-US value: ${k}`);
    else if (CJK.test(en[k]) && k !== "locale.zh") errors.push(`en-US value contains CJK: ${k}`);
    if (zh[k].trim() === "") errors.push(`empty zh-CN value: ${k}`);
  }
}
for (const k of enKeys) if (!(k in zh)) errors.push(`missing zh-CN key: ${k}`);

function listUvue(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => path.join(dir, e.name, `${e.name}.uvue`))
    .filter((f) => fs.existsSync(f));
}

// Every file that may reference demo copy: pages, shared components, the demo
// settings module (header/theme/locale labels), and App.uvue.
const sources = [
  ...fs
    .readdirSync(pagesRoot)
    .filter((d) => fs.statSync(path.join(pagesRoot, d)).isDirectory())
    .map((d) => path.join(pagesRoot, d, "index.uvue"))
    .filter((f) => fs.existsSync(f)),
  ...listUvue(componentsRoot),
];
for (const dir of [commonRoot]) {
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith(".ts") && path.join(dir, f) !== dictFile) sources.push(path.join(dir, f));
  }
}
if (fs.existsSync(appFile)) sources.push(appFile);

// `t("key")` / `t('key')` / `demoT("key")` / `demoT('key')`, plus the
// kebab-case copy props of demo-page / demo-block.
const literalCallRe = /(?<![\w$.])(?:demoT|t)\(\s*(['"])([^'"]+)\1\s*\)/g;
const copyAttrRe = /(?:title-key|desc-key|note-key)="([^"]+)"/g;

const referenced = new Set();
const refsByFile = new Map();
for (const file of sources) {
  const label = path.relative(demoRoot, file).replace(/\\/g, "/");
  const body = fs.readFileSync(file, "utf8");
  const keys = new Set();
  for (const m of body.matchAll(literalCallRe)) keys.add(m[2]);
  for (const m of body.matchAll(copyAttrRe)) keys.add(m[1]);
  refsByFile.set(label, keys);
  for (const k of keys) {
    referenced.add(k);
    if (!(k in en) || !(k in zh)) {
      errors.push(`${label}: key "${k}" is not in the dictionary`);
    } else {
      // locale.zh is intentionally the language name in Chinese inside the en pack.
      if (CJK.test(en[k]) && k !== "locale.zh")
        errors.push(`${label}: en-US copy for "${k}" contains CJK`);
      if (en[k].trim() === "") errors.push(`${label}: en-US copy for "${k}" is empty`);
      if (zh[k].trim() === "") errors.push(`${label}: zh-CN copy for "${k}" is empty`);
    }
  }
}

// Compatibility rows are referenced through a key list, not a literal t('...').
if (fs.existsSync(settingsFile)) {
  const block =
    (fs
      .readFileSync(settingsFile, "utf8")
      .match(/DEMO_PLATFORM_KEYS: string\[\] = \[([\s\S]*?)\]/) || [])[1] || "";
  const platformKeys = new Set();
  for (const m of block.matchAll(/"([^"]+)"/g)) {
    platformKeys.add(m[1]);
    referenced.add(m[1]);
    if (!(m[1] in en)) errors.push(`DEMO_PLATFORM_KEYS: key "${m[1]}" is not in the dictionary`);
  }
  if (platformKeys.size === 0) errors.push("DEMO_PLATFORM_KEYS: no keys found");
}

// Dead keys: every dictionary entry must be rendered somewhere.
const unused = [...new Set([...zhKeys, ...enKeys])].filter((k) => !referenced.has(k)).sort();
for (const k of unused) errors.push(`unused dictionary key (delete from both packs): ${k}`);

// Hardcoded CJK outside comments in .uvue sources (dictionary file excepted).
for (const file of sources) {
  if (!file.endsWith(".uvue")) continue;
  const label = path.relative(demoRoot, file).replace(/\\/g, "/");
  const body = fs.readFileSync(file, "utf8");
  const template = (body.match(/<template>([\s\S]*)<\/template>/) || [])[1] || "";
  const script = (body.match(/<script[^>]*>([\s\S]*)<\/script>/) || [])[1] || "";
  for (const line of template.split("\n")) {
    if (CJK.test(line) && !line.trim().startsWith("<!--")) {
      errors.push(`${label}: hardcoded CJK in template: ${line.trim().slice(0, 60)}`);
    }
  }
  for (const line of script.split("\n")) {
    const t = line.trim();
    if (CJK.test(t) && !t.startsWith("//") && !t.startsWith("*") && !t.startsWith("/*")) {
      errors.push(`${label}: hardcoded CJK in script: ${t.slice(0, 60)}`);
    }
  }
}

// Nav bar titles are static English fallbacks; the demo page translates the
// runtime title, so a Chinese literal here would flash on cold start.
if (fs.existsSync(pagesJsonFile)) {
  const pagesJson = JSON.parse(fs.readFileSync(pagesJsonFile, "utf8"));
  for (const page of pagesJson.pages || []) {
    const title = page?.style?.navigationBarTitleText;
    if (typeof title === "string" && CJK.test(title)) {
      errors.push(`pages.json: "${page.path}" navigationBarTitleText has CJK: ${title}`);
    }
  }
  const globalTitle = pagesJson?.globalStyle?.navigationBarTitleText;
  if (typeof globalTitle === "string" && CJK.test(globalTitle)) {
    errors.push(`pages.json: globalStyle navigationBarTitleText has CJK: ${globalTitle}`);
  }
}

const usedKeys = referenced.size;
if (errors.length) {
  console.error(`[check:demo:i18n] ${errors.length} error(s):`);
  for (const e of errors.slice(0, 100)) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `[check:demo:i18n] OK — ${zhKeys.length} keys in zh-CN/en-US, ${usedKeys} key references from ${sources.length} files, no dead keys, no CJK in en-US copy, no hardcoded demo copy`,
);
