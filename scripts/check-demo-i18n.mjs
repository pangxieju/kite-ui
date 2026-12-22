#!/usr/bin/env node
// Validates the demo-app i18n dictionary and usage:
//  - zh-CN / en-US key sets match, no empty English values, no CJK in English copy
//    (the intentional `locale.zh` language name excepted)
//  - every t('key') / title-key / desc-key / note-key used by a demo page exists in en-US
//  - demo pages contain no hardcoded CJK copy outside comments (all copy goes through t())
import fs from "node:fs";
import path from "node:path";

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const repo = path.resolve(here, "..");
const dictFile = path.join(repo, "packages/demo/common/demo-i18n.ts");
const pagesRoot = path.join(repo, "packages/demo/pages");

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
  else if (en[k].trim() === "") errors.push(`empty en-US value: ${k}`);
}
for (const k of enKeys) {
  if (CJK.test(en[k]) && k !== "locale.zh") errors.push(`en-US value contains CJK: ${k}`);
}

const pages = fs
  .readdirSync(pagesRoot)
  .filter((d) => fs.statSync(path.join(pagesRoot, d)).isDirectory());
let usedKeys = 0;
for (const page of pages) {
  const file = path.join(pagesRoot, page, "index.uvue");
  if (!fs.existsSync(file)) continue;
  const body = fs.readFileSync(file, "utf8");
  const keys = new Set();
  for (const m of body.matchAll(/(?<![\w.])t\('([^']+)'\)/g)) keys.add(m[1]);
  for (const m of body.matchAll(/(?:title-key|desc-key|note-key)="([^"]+)"/g)) keys.add(m[1]);
  usedKeys += keys.size;
  for (const k of keys) {
    if (!(k in en)) errors.push(`${page}: key "${k}" is not in the dictionary`);
    else if (CJK.test(en[k])) errors.push(`${page}: en-US copy for "${k}" contains CJK`);
  }
  const template = (body.match(/<template>([\s\S]*)<\/template>/) || [])[1] || "";
  const script = (body.match(/<script[^>]*>([\s\S]*)<\/script>/) || [])[1] || "";
  for (const line of template.split("\n")) {
    if (CJK.test(line) && !line.trim().startsWith("<!--")) {
      errors.push(`${page}: hardcoded CJK in template: ${line.trim().slice(0, 60)}`);
    }
  }
  for (const line of script.split("\n")) {
    const t = line.trim();
    if (CJK.test(t) && !t.startsWith("//") && !t.startsWith("*")) {
      errors.push(`${page}: hardcoded CJK in script: ${t.slice(0, 60)}`);
    }
  }
}

if (errors.length) {
  console.error(`[check:demo:i18n] ${errors.length} error(s):`);
  for (const e of errors.slice(0, 100)) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `[check:demo:i18n] OK — ${zhKeys.length} keys in zh-CN/en-US, ${usedKeys} key references, en-US copy has no CJK, no hardcoded demo copy`,
);
