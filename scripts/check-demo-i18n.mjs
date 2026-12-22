#!/usr/bin/env node
// Validates the demo-app i18n dictionary and usage:
//  - zh-CN / en-US key sets match, no empty values, no CJK in English copy
//    (the intentional `locale.zh` language name excepted)
//  - every t('key') / title-key / desc-key / note-key used by a demo page or a
//    shared demo component exists in both languages and has non-empty copy
//  - demo pages and shared demo components contain no hardcoded CJK copy
//    outside comments (all copy goes through t())
import fs from "node:fs";
import path from "node:path";

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const repo = path.resolve(here, "..");
const dictFile = path.join(repo, "packages/demo/common/demo-i18n.ts");
const pagesRoot = path.join(repo, "packages/demo/pages");
const componentsRoot = path.join(repo, "packages/demo/components");
const commonRoot = path.join(repo, "packages/demo/common");

const src = fs.readFileSync(dictFile, "utf8");
function parseLang(name) {
  const start = src.indexOf(`"${name}": {`);
  if (start === -1) throw new Error(`dictionary block "${name}" not found`);
  const end = src.indexOf("\n  },", start);
  const body = src.slice(start, end);
  const out = {};
  for (const line of body.split("\n")) {
    const m = /^\s{4}"([^"]+)": "(.*)",?$/.exec(line);
    if (m) out[m[1]] = m[2].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
  }
  return out;
}

const CJK = /[\u4e00-\u9fff]/;
const errors = [];
const zh = parseLang("zh-CN");
const en = parseLang("en-US");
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

// Pages + shared demo components + the demo settings module are all copy sources.
const sources = [
  ...fs
    .readdirSync(pagesRoot)
    .filter((d) => fs.statSync(path.join(pagesRoot, d)).isDirectory())
    .map((d) => path.join(pagesRoot, d, "index.uvue"))
    .filter((f) => fs.existsSync(f)),
  ...listUvue(componentsRoot),
];
if (fs.existsSync(commonRoot)) {
  for (const f of fs.readdirSync(commonRoot)) {
    if (f.endsWith(".ts")) sources.push(path.join(commonRoot, f));
  }
}

let usedKeys = 0;
for (const file of sources) {
  const label = path.relative(path.join(repo, "packages/demo"), file).replace(/\\/g, "/");
  const body = fs.readFileSync(file, "utf8");
  const keys = new Set();
  for (const m of body.matchAll(/(?<![\w.])t\((['"])([^'"]+)\1\)/g)) keys.add(m[2]);
  for (const m of body.matchAll(/(?:title-key|desc-key|note-key)="([^"]+)"/g)) keys.add(m[1]);
  usedKeys += keys.size;
  for (const k of keys) {
    if (!(k in en)) errors.push(`${label}: key "${k}" is not in the dictionary`);
    else if (CJK.test(en[k])) errors.push(`${label}: en-US copy for "${k}" contains CJK`);
    if (k in zh && zh[k].trim() === "") errors.push(`${label}: zh-CN copy for "${k}" is empty`);
  }
  if (!file.endsWith(".uvue")) continue;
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

// Compatibility rows are referenced through a key list, not a literal t('...').
const settingsFile = path.join(commonRoot, "demo-settings.ts");
if (fs.existsSync(settingsFile)) {
  const block =
    (fs
      .readFileSync(settingsFile, "utf8")
      .match(/DEMO_PLATFORM_KEYS: string\[\] = \[([\s\S]*?)\]/) || [])[1] || "";
  for (const m of block.matchAll(/"([^"]+)"/g)) {
    if (!(m[1] in en)) errors.push(`DEMO_PLATFORM_KEYS: key "${m[1]}" is not in the dictionary`);
  }
}

if (errors.length) {
  console.error(`[check:demo:i18n] ${errors.length} error(s):`);
  for (const e of errors.slice(0, 100)) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `[check:demo:i18n] OK — ${zhKeys.length} keys in zh-CN/en-US, ${usedKeys} key references, no CJK in en-US copy, no hardcoded demo copy`,
);
