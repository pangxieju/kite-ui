#!/usr/bin/env node
// Post-build link / html-lang / version checks (architect §4.3).
// Run after `pnpm docs:build`. Scans packages/docs/.vitepress/dist/**/*.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const docsRoot = path.resolve(here, "..");
const repo = path.resolve(docsRoot, "..", "..");
const dist = path.join(docsRoot, ".vitepress", "dist");
const base = (process.env.DOCS_BASE ?? "/kite-ui/").replace(/\/?$/, "/");

if (!fs.existsSync(dist)) {
  console.error("[check:docs:link] dist not found; run `pnpm docs:build` first.");
  process.exit(2);
}

const pkg = JSON.parse(
  fs.readFileSync(path.join(repo, "packages/components/package.json"), "utf8"),
);
const version = "v" + pkg.version;

const errors = [];
const fail = (m) => errors.push(m);

function walk(dir, out) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (p.endsWith(".html")) out.push(p);
  }
  return out;
}

const htmlFiles = walk(dist, []);
const htmlSet = new Set(htmlFiles);
const allFiles = new Set();
(function walkAll(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walkAll(p);
    else allFiles.add(p);
  }
})(dist);

function resolveTarget(urlPath) {
  // urlPath: absolute site path (no base, no hash, no query)
  let p = urlPath;
  if (p === "" || p === "/") p = "/index.html";
  const filePath = path.join(dist, p.replace(/^\//, ""));
  if (/\.[a-z0-9]+$/i.test(p)) {
    return allFiles.has(filePath) ? filePath : null;
  }
  const candidates = [];
  if (p.endsWith("/")) candidates.push(p + "index.html");
  else {
    candidates.push(p + ".html");
    candidates.push(p + "/index.html");
  }
  for (const c of candidates) {
    const file = path.join(dist, c.replace(/^\//, ""));
    if (htmlSet.has(file)) return file;
  }
  return null;
}

function anchorsOf(file) {
  if (anchorsCache.has(file)) return anchorsCache.get(file);
  const src = fs.readFileSync(file, "utf8");
  const ids = new Set();
  const re = /id="([^"]+)"/g;
  let m;
  while ((m = re.exec(src)) !== null) ids.add(m[1]);
  anchorsCache.set(file, ids);
  return ids;
}
const anchorsCache = new Map();

const HREF = /href="([^"]+)"/g;
const LANG = /<html[^>]*\blang="([^"]+)"/;

for (const file of htmlFiles) {
  const rel = path.relative(dist, file).replace(/\\/g, "/");
  const src = fs.readFileSync(file, "utf8");

  // html lang
  const langMatch = LANG.exec(src);
  const expectedLang = rel.startsWith("en/") ? "en-US" : "zh-CN";
  if (langMatch == null) {
    if (!rel.includes("404")) fail(`${rel}: missing <html lang>`);
  } else if (langMatch[1] !== expectedLang) {
    fail(`${rel}: <html lang="${langMatch[1]}"> expected "${expectedLang}"`);
  }

  // version on the home page nav
  if (rel === "index.html" || rel === "en/index.html") {
    if (!src.includes(version)) fail(`${rel}: nav version ${version} not found`);
  }

  // links
  HREF.lastIndex = 0;
  let m;
  while ((m = HREF.exec(src)) !== null) {
    let href = m[1];
    if (/^(https?:|mailto:|tel:|javascript:|data:)/.test(href)) continue;
    if (href.includes("playground/")) continue;
    if (href.startsWith("#")) {
      const id = decodeURIComponent(href.slice(1));
      if (id && !anchorsOf(file).has(id)) fail(`${rel}: dead same-page anchor ${href}`);
      continue;
    }
    let target = href.split("#")[0].split("?")[0];
    let frag = href.includes("#") ? decodeURIComponent(href.split("#")[1]) : "";
    if (target === "") continue;
    // strip base
    if (target.startsWith(base)) target = target.slice(base.length - 1);
    else if (target.startsWith("/")) {
      // absolute outside base -> external assumption, skip
      continue;
    } else {
      // relative to current file
      target = "/" + path.normalize(path.join(path.dirname(rel), target)).replace(/\\/g, "/");
    }
    if (target.endsWith("/playground") || target.includes("/playground")) continue;
    const resolved = resolveTarget(target);
    if (resolved == null) {
      fail(`${rel}: dead link ${href}`);
      continue;
    }
    if (frag && !anchorsOf(resolved).has(frag)) {
      fail(`${rel}: dead anchor ${href}`);
    }
  }
}

if (errors.length) {
  console.error(`[check:docs:link] ${errors.length} error(s):`);
  for (const e of errors.slice(0, 200)) console.error(`  - ${e}`);
  if (errors.length > 200) console.error(`  ... and ${errors.length - 200} more`);
  process.exit(1);
}
console.log(
  `[check:docs:link] OK — ${htmlFiles.length} HTML pages: links, anchors, html lang, version ${version}`,
);
