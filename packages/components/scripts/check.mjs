#!/usr/bin/env node
// Static pre-commit checks for Kite UI packages (no HBuilderX required).
// - Parses every .uvue with @vue/compiler-sfc and compiles its template
// - Transpiles every <script> block and .ts file with esbuild (TypeScript syntax)
// - Validates JSON files and regenerates theme artifacts in-memory to confirm tokens.json matches vars.scss/tokens.ts
//
// Dependencies are taken from a local HBuilderX install (uniapp-cli-vite plugin ships @vue/compiler-sfc + esbuild).
// Override the install location with HBUILDERX_HOME if needed.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, "..", "..", "..");
const roots = [
  join(repo, "packages", "components"),
  join(repo, "packages", "icons"),
  join(repo, "packages", "demo"),
];

const hb = process.env.HBUILDERX_HOME || "C:/Program Files/HBuilderX";
const depDirs = [
  join(hb, "plugins", "uniapp-cli-vite", "node_modules"),
  join(repo, "node_modules"),
];
const require = createRequire(join(repo, "package.json"));
function loadDep(name) {
  for (const dir of depDirs) {
    const p = join(dir, name);
    if (existsSync(p)) return require(p);
  }
  return require(name);
}

let sfc, esbuild;
try {
  sfc = loadDep("@vue/compiler-sfc");
  esbuild = loadDep("esbuild");
} catch (e) {
  console.error(
    "[check] cannot load @vue/compiler-sfc or esbuild. Set HBUILDERX_HOME or install root devDependencies.",
  );
  console.error(String(e.message || e));
  process.exit(2);
}

function walk(dir, out) {
  if (!existsSync(dir)) return out;
  const rel = dir.replace(/\\/g, "/");
  // Skip the git-ignored copy mirrored into the demo project: only the source of truth is checked.
  if (
    rel.endsWith("packages/demo/uni_modules") ||
    rel.endsWith("packages/demo/uni_modules/kite-ui")
  )
    return out;
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".git" || name === "unpackage") continue;
    const p = join(dir, name);
    let st;
    try {
      st = statSync(p);
    } catch {
      continue;
    }
    if (st.isDirectory()) walk(p, out);
    else if (p.endsWith(".uvue") || (p.endsWith(".ts") && !p.endsWith(".d.ts"))) out.push(p);
  }
  return out;
}

const files = [];
for (const r of roots) walk(r, files);

let errors = 0;
const report = (label, file, msg) => {
  errors++;
  console.log(`${label} ${file}: ${msg}`);
};

// Relative imports must resolve to a real file: HBuilderX fails the uni-app x build
// with "Failed to resolve import source" otherwise (e.g. a component importing ./types
// that lives in another folder).
const IMPORT_RE = /(?:from|import)\s*\(?\s*["'](\.[^"']+)["']/g;
let skippedMirrorImports = 0;
function checkRelativeImports(file, source) {
  IMPORT_RE.lastIndex = 0;
  let m;
  while ((m = IMPORT_RE.exec(source)) !== null) {
    const spec = m[1];
    const base = resolve(dirname(file), spec);
    const candidates = [base, base + ".ts", base + ".uvue", join(base, "index.ts")];
    if (!candidates.some((c) => existsSync(c))) {
      // The demo project imports the git-ignored mirror `packages/demo/uni_modules/kite-ui`,
      // which only exists after `pnpm sync:demo`. Treat those as a note, not a failure, so CI
      // without the mirror stays green (the uni_modules source itself is still fully checked).
      const normalized = base.replace(/\\/g, "/");
      const isDemoMirror =
        normalized.includes("/packages/demo/uni_modules/kite-ui/") ||
        normalized.endsWith("/packages/demo/uni_modules/kite-ui");
      if (isDemoMirror) {
        skippedMirrorImports += 1;
        continue;
      }
      report("IMPORT", file, `cannot resolve "${spec}"`);
    }
  }
}

for (const file of files) {
  const src = readFileSync(file, "utf8");
  checkRelativeImports(file, src);
  if (file.endsWith(".ts")) {
    try {
      esbuild.transformSync(src, { loader: "ts", sourcefile: file });
    } catch (e) {
      report("TS", file, String(e.message).split("\n").slice(0, 3).join(" | "));
    }
    continue;
  }
  let parsed;
  try {
    parsed = sfc.parse(src, { filename: file });
  } catch (e) {
    report("SFC", file, String(e.message));
    continue;
  }
  if (parsed.errors.length > 0) {
    report("SFC", file, parsed.errors.map((e) => e.message || String(e)).join("; "));
    continue;
  }
  const d = parsed.descriptor;
  const code =
    (d.script ? d.script.content : "") + "\n" + (d.scriptSetup ? d.scriptSetup.content : "");
  if (code.trim() !== "") {
    try {
      esbuild.transformSync(code, { loader: "ts", sourcefile: file });
    } catch (e) {
      report("SCRIPT", file, String(e.message).split("\n").slice(0, 3).join(" | "));
    }
  }
  if (d.template) {
    try {
      const res = sfc.compileTemplate({
        source: d.template.content,
        filename: file,
        id: "kt-check",
      });
      if (res.errors && res.errors.length > 0) {
        report(
          "TEMPLATE",
          file,
          res.errors.map((e) => (typeof e === "string" ? e : e.message)).join("; "),
        );
      }
    } catch (e) {
      report("TEMPLATE", file, String(e.message));
    }
  }
}

// JSON validation
const jsonFiles = [
  join(repo, "packages/components/uni_modules/kite-ui/package.json"),
  join(repo, "packages/components/uni_modules/kite-ui/theme/tokens.json"),
  join(repo, "packages/icons/icons.json"),
  join(repo, "packages/icons/package.json"),
  join(repo, "packages/demo/manifest.json"),
  join(repo, "packages/demo/pages.json"),
  join(repo, "packages/demo/theme.json"),
];
for (const file of jsonFiles) {
  if (!existsSync(file)) {
    report("JSON", file, "missing");
    continue;
  }
  try {
    JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    report("JSON", file, String(e.message));
  }
}

// tokens.json consistency: every light token must exist in vars.scss and tokens.ts
const tokensPath = join(repo, "packages/components/uni_modules/kite-ui/theme/tokens.json");
if (existsSync(tokensPath)) {
  const tokens = JSON.parse(readFileSync(tokensPath, "utf8"));
  const vars = readFileSync(
    join(repo, "packages/components/uni_modules/kite-ui/theme/vars.scss"),
    "utf8",
  );
  const ts = readFileSync(
    join(repo, "packages/components/uni_modules/kite-ui/theme/tokens.ts"),
    "utf8",
  );
  for (const key of Object.keys(tokens.light)) {
    if (!vars.includes(key + ":") && !vars.includes(key + ";"))
      report("TOKENS", "vars.scss", `missing ${key}`);
    if (!ts.includes("'" + key + "'")) report("TOKENS", "tokens.ts", `missing ${key}`);
  }
  const darkKeys = Object.keys(tokens.light);
  for (const key of darkKeys) {
    const darkVal = tokens.dark[key] != null ? tokens.dark[key] : tokens.light[key];
    if (!ts.includes(darkVal.replace(/'/g, "\\'")))
      report("TOKENS", "tokens.ts", `dark value mismatch for ${key}`);
  }
}

if (skippedMirrorImports > 0) {
  console.log(
    `[check] note: ${skippedMirrorImports} demo imports point into packages/demo/uni_modules/kite-ui (git-ignored mirror) - run pnpm sync:demo to also verify them.`,
  );
}
console.log(
  `[check] ${files.length} source files, ${jsonFiles.length} json files, errors: ${errors}`,
);
process.exit(errors > 0 ? 1 : 0);
