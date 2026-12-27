#!/usr/bin/env node
// Generates the 30 component documentation pages (zh + en) under
// packages/docs/components/<id>.md and packages/docs/en/components/<id>.md
// from packages/docs/.vitepress/component-data.mjs + the component source types (props tables).
// Run: pnpm docs:gen
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as prettier from "prettier";
import {
  KITE_COMPONENTS,
  KITE_CATEGORIES,
  KITE_PLATFORMS,
  KITE_PLATFORMS_EN,
  KITE_STATUS,
  KITE_STATUS_EN,
} from "../.vitepress/component-data.mjs";
import { KITE_DEMOS } from "../.vitepress/demo-data.mjs";
import {
  PROP_ZH,
  TEMPLATE_ZH,
  FAQ_ZH,
  VANT_DIFF_ZH,
  VANT_DIFF_BY_COMPONENT,
} from "../.vitepress/i18n-api.mjs";
import { TEMPLATE_EN, DEMO_EN, COMPONENT_EN } from "../.vitepress/i18n-en.mjs";
import { localizeCode } from "../.vitepress/i18n-code.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const docsRoot = path.resolve(__dirname, "..");
const repoRoot = path.resolve(docsRoot, "..", "..");
const compRoot = path.join(repoRoot, "packages/components/uni_modules/kite-ui/components");
const outDirs = {
  zh: path.join(docsRoot, "components"),
  en: path.join(docsRoot, "en", "components"),
};

const PLATFORM_STATUS = {
  zh: "代码已实现，待真机验收",
  en: "Implemented, pending device acceptance",
};

// Web/H5 is the only platform accepted so far (build 87fcdb4, 2026-12-23).
// Other platforms remain "implemented, pending device acceptance".
const WEB_H5_STATUS = {
  zh: "已验收 A（87fcdb4）",
  en: "Accepted A (87fcdb4)",
};
const WEB_H5_STATUS_SPACE = {
  zh: "已验收 B（87fcdb4；P2 已知差异）",
  en: "Accepted B (87fcdb4; P2 known difference)",
};
const WEB_H5_P2_NOTE = {
  zh: "P2 已知差异：容器 computed=flex（源码 CSS 为 inline-flex，父 flex 块化，H5 视觉等价，历史遗留，待跟进）；",
  en: "P2 known difference: container computes to flex (source CSS is inline-flex; parent flex block-sifies it; visually equivalent on H5; historical, tracked); ",
};

/** Parse every `export interface Kt*Props { ... }` in a types file. */
function extractProps(typeFile) {
  const src = fs.readFileSync(typeFile, "utf8");
  const props = [];
  const ifaceRe = /export interface (\w+Props)\s*\{([\s\S]*?)\n\}/g;
  let m;
  while ((m = ifaceRe.exec(src)) !== null) {
    const lines = m[2].split("\n");
    let doc = [];
    let inDoc = false;
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (line.startsWith("/**")) {
        inDoc = true;
        doc = [line.replace(/^\/\*\*\s?/, "").replace(/\*\/\s*$/, "")];
        if (line.endsWith("*/")) inDoc = false;
        continue;
      }
      if (inDoc) {
        const cleaned = line.replace(/^\*\s?/, "").replace(/\*\/\s*$/, "");
        if (cleaned.length > 0) doc.push(cleaned);
        if (line.endsWith("*/")) inDoc = false;
        continue;
      }
      const fm = /^([A-Za-z_]\w*)\??\s*:\s*(.+?);?$/.exec(line);
      if (fm !== null) {
        const name = fm[1];
        const type = fm[2].trim().replace(/;$/, "");
        if (name !== "customClass" && name !== "customStyle") {
          props.push({ name: kebab(name), type, desc: doc.join(" ") });
        }
        doc = [];
      } else if (line.length === 0) {
        doc = [];
      }
    }
  }
  return props;
}

function kebab(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

function pascal(name) {
  return name
    .split("-")
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : part))
    .join("");
}

/** Extract default values from `withDefaults(defineProps<...>(), { ... })` in a component uvue file. */
function extractDefaults(uvueFile) {
  const src = fs.readFileSync(uvueFile, "utf8");
  const defaults = {};
  const m = /withDefaults\s*\(\s*defineProps<[^>]+>\(\)\s*,\s*\{([\s\S]*?)\n\}\s*\)/.exec(src);
  if (!m) return defaults;
  const body = m[1];
  const lineRe = /^\s*([A-Za-z_]\w*)\s*:\s*(.+?),?\s*$/gm;
  let f;
  while ((f = lineRe.exec(body)) !== null) {
    let value = f[2].trim().replace(/,$/, "");
    value = value.replace(/\s+as\s+\w+$/, "");
    defaults[kebab(f[1])] = value;
  }
  return defaults;
}

/** Exported type/interface names from a types file (for the "Type definitions" table). */
function extractTypeNames(typeFile) {
  const src = fs.readFileSync(typeFile, "utf8");
  const names = [];
  const re = /^export (?:type|interface) (\w+)/gm;
  let m;
  while ((m = re.exec(src)) !== null) names.push(m[1]);
  return names;
}

function escapeCell(text) {
  // Escape pipes (required in GFM tables, even inside code spans) and newlines.
  // Escape `<` / `>` only OUTSIDE inline-code backticks: cells wrapped in
  // backticks are rendered by markdown as code spans, which escape HTML once
  // themselves. Pre-escaping them here would double-escape `=>` into `&amp;gt;`
  // (P0-1). Plain text segments still need `&lt;` / `&gt;` so literal tags like
  // `<kt-dialog>` don't become real HTML elements.
  const s = String(text).replace(/\|/g, "\\|").replace(/\n/g, " ");
  return s
    .split("`")
    .map((seg, i) => (i % 2 === 1 ? seg : seg.replace(/</g, "&lt;").replace(/>/g, "&gt;")))
    .join("`");
}

function table(headers, rows, empty = "_None_") {
  if (!rows || rows.length === 0) return empty;
  const head = `| ${headers.join(" | ")} |`;
  const sep = `| ${headers.map(() => "---").join(" | ")} |`;
  const body = rows.map((r) => `| ${r.map(escapeCell).join(" | ")} |`).join("\n");
  return `${head}\n${sep}\n${body}`;
}

function apiRows(comp, rows, lang, kind) {
  const en = COMPONENT_EN[comp.id] || {};
  if (kind === "events") {
    const enRows = en.events || [];
    return (rows || []).map((r, i) => {
      const desc = lang === "zh" ? r[2] : enRows[i] != null ? enRows[i][2] : r[2];
      return [`\`${r[0]}\``, `\`${r[1]}\``, desc];
    });
  }
  if (kind === "slots") {
    const enRows = en.slots || [];
    // slots rows are 2-tuples [name, desc]; the table has a scope column that the
    // data source does not populate yet, so render `-` to keep columns aligned.
    return (rows || []).map((r, i) => [
      `\`${r[0]}\``,
      "-",
      lang === "zh" ? r[1] : enRows[i] != null ? enRows[i][1] : r[1],
    ]);
  }
  if (kind === "methods") {
    const enRows = en.methods || [];
    // methods rows are 2-tuples [signature, desc]; the signature already carries
    // params/return type, so the separate type column renders `-`.
    return (rows || []).map((r, i) => [
      `\`${lang === "zh" || enRows[i] == null ? r[0] : enRows[i][0]}\``,
      "-",
      lang === "zh" ? r[1] : enRows[i] != null ? enRows[i][1] : r[1],
    ]);
  }
  const enRows = en.cssVars || [];
  return (rows || []).map((r, i) => [
    `\`${r[0]}\``,
    `\`${r[1]}\``,
    lang === "zh" ? r[2] : enRows[i] != null ? enRows[i][2] : r[2],
  ]);
}

function buildPage(comp, lang) {
  const category = KITE_CATEGORIES.find((c) => c.key === comp.category);
  const T = lang === "zh" ? TEMPLATE_ZH : TEMPLATE_EN;
  const tbl = (headers, rows) => table(headers, rows, T.none);
  const status = lang === "zh" ? KITE_STATUS : KITE_STATUS_EN;
  const en = COMPONENT_EN[comp.id] || {};
  const props = [];
  const typeFiles = [];
  for (const rel of comp.apiTypes) {
    const typesFile = path.join(compRoot, rel);
    const dir = path.dirname(typesFile);
    const base = path.basename(dir);
    const uvueFile = path.join(dir, base + ".uvue");
    const defaults = fs.existsSync(uvueFile) ? extractDefaults(uvueFile) : {};
    let prefix = base.replace(/^kt-/, "");
    if (prefix === "row" || prefix === "col") prefix = "row-col";
    for (const p of extractProps(typesFile)) {
      const zh =
        PROP_ZH[prefix + "." + p.name] != null
          ? PROP_ZH[prefix + "." + p.name]
          : PROP_ZH[comp.id + "." + p.name];
      props.push({
        ...p,
        desc: zh != null ? zh : p.desc || "—",
        descEn: p.desc || "—",
        default: defaults[p.name] != null ? defaults[p.name] : "—",
      });
    }
    typeFiles.push({ rel, names: extractTypeNames(typesFile), base: pascal(base) });
  }

  // De-duplicate props (some types.ts files declare both the container and item props):
  // keep the entry whose description was localized (CJK) when both exist.
  const propMap = new Map();
  for (const item of props) {
    const prev = propMap.get(item.name);
    const hasCjk = /[\u4e00-\u9fff]/.test(item.desc);
    if (prev == null || (hasCjk && !/[\u4e00-\u9fff]/.test(prev.desc)))
      propMap.set(item.name, item);
  }
  const propsDeduped = Array.from(propMap.values());

  const lines = [];
  lines.push("---");
  lines.push(`demoRoute: ${comp.route}`);
  lines.push(`demoGroup: ${comp.group}`);
  lines.push("---");
  lines.push("");
  lines.push(lang === "zh" ? `# ${comp.name} ${comp.zh}` : `# ${comp.name}`);
  lines.push("");
  // The tag / group meta line stays in the page header (outside the first
  // section card) right under the H1, so the first .van-doc-card starts at the
  // intro description — matching Vant where the H1 sits outside the cards.
  if (lang === "zh") {
    lines.push(
      `标签：${comp.tags.map((t) => "`" + t + "`").join(" · ")} · 分组：${category ? category.title : comp.category}`,
    );
  } else {
    lines.push(
      `${T.tagsLabel}: ${comp.tags.map((t) => "`" + t + "`").join(" · ")} · ${T.groupLabel}: ${category ? category.titleEn : comp.category}`,
    );
  }
  lines.push("");
  lines.push(lang === "zh" ? comp.summary : en.summary || comp.summary);
  lines.push("");
  lines.push(`> ${T.statusCallout(status)}`);
  lines.push("");

  // Import section
  lines.push(`## ${T.importTitle}`);
  lines.push("");
  lines.push(T.importIntro);
  lines.push("");
  lines.push(`### ${T.importUni} {#import-uni}`);
  lines.push("");
  lines.push("```text");
  lines.push("your-uni-app-x-project/");
  lines.push("  uni_modules/");
  lines.push("    kite-ui/");
  lines.push("      components/  # easycom auto-registers <kt-*>");
  lines.push("      theme/       # tokens.json -> vars.scss / tokens.ts");
  lines.push("      locale/      # 39 language packs");
  lines.push("      index.ts");
  lines.push("```");
  lines.push("");
  lines.push("```vue");
  lines.push("<style>");
  lines.push('@import "./uni_modules/kite-ui/theme/vars.scss";');
  lines.push("</style>");
  lines.push("```");
  lines.push("");
  lines.push(`### ${T.importEasycom} {#import-easycom}`);
  lines.push("");
  lines.push("```json");
  lines.push('{ "easycom": { "autoscan": true } }');
  lines.push("```");
  lines.push("");
  lines.push(`### ${T.importNpm} {#import-npm}`);
  lines.push("");
  lines.push("```bash");
  lines.push("pnpm add @kite-ui/uni");
  lines.push("```");
  lines.push("");
  lines.push(`### ${lang === "zh" ? "使用" : "Usage"} {#import-usage}`);
  lines.push("");
  lines.push("```vue");
  lines.push(localizeCode(comp.example, lang));
  lines.push("```");
  lines.push("");

  // Demos
  lines.push(`## ${T.demosTitle}`);
  lines.push("");
  const demoSet = KITE_DEMOS[comp.id];
  const demos =
    demoSet && demoSet.demos && demoSet.demos.length > 0
      ? demoSet.demos.map((item) => ({ ...item, route: demoSet.route }))
      : [
          {
            title: lang === "zh" ? "基础用法" : "Basic usage",
            desc: "",
            block: "basic",
            route: comp.route,
            code: localizeCode(comp.example, lang),
          },
        ];
  for (const demo of demos) {
    const key = `${demo.route}.${demo.block}`;
    const enDemo =
      DEMO_EN[key] != null
        ? DEMO_EN[key]
        : DEMO_EN[`${comp.id}.${demo.block}`] != null
          ? DEMO_EN[`${comp.id}.${demo.block}`]
          : DEMO_EN[demo.block];
    const title = lang === "zh" ? demo.title : enDemo != null ? enDemo.title : demo.title;
    const desc = lang === "zh" ? demo.desc : enDemo != null ? enDemo.desc : demo.desc;
    const anchor = `demo-${demo.block}`;
    lines.push(`### ${title} {#${anchor}}`);
    lines.push("");
    if (desc) {
      lines.push(desc.replace(/^#/, "\\#"));
      lines.push("");
    }
    const attrs = [`title="${escapeCell(title).replace(/"/g, "&quot;")}"`];
    if (demo.route) attrs.push(`route="${demo.route}"`);
    if (comp.group) attrs.push(`group="${comp.group}"`);
    if (demo.block) attrs.push(`block="${demo.block}"`);
    lines.push(`<KtDemo ${attrs.join(" ")}>`);
    lines.push("");
    lines.push("```vue");
    lines.push(localizeCode(demo.code, lang));
    lines.push("```");
    lines.push("");
    lines.push("</KtDemo>");
    lines.push("");
  }
  lines.push(T.nonH5Note);
  lines.push("");

  // API
  lines.push(`## ${T.apiTitle}`);
  lines.push("");
  lines.push(`### ${T.propsTitle}`);
  lines.push("");
  lines.push(
    tbl(
      [T.param, T.description, T.type, T.default],
      propsDeduped.map((p) => [
        `\`${p.name}\``,
        lang === "zh" ? p.desc : p.descEn,
        `\`${p.type}\``,
        `\`${localizeCode(p.default, lang)}\``,
      ]),
    ),
  );
  lines.push("");
  lines.push(T.customClassNote);
  lines.push("");
  lines.push(`### ${T.eventsTitle}`);
  lines.push("");
  lines.push(tbl([T.event, T.callback, T.description], apiRows(comp, comp.events, lang, "events")));
  lines.push("");
  lines.push(`### ${T.slotsTitle}`);
  lines.push("");
  lines.push(tbl([T.slotName, T.scope, T.description], apiRows(comp, comp.slots, lang, "slots")));
  lines.push("");
  lines.push(`### ${T.methodsTitle}`);
  lines.push("");
  lines.push(tbl([T.method, T.type, T.description], apiRows(comp, comp.methods, lang, "methods")));
  lines.push("");
  lines.push(`### ${T.typesTitle}`);
  lines.push("");
  lines.push(
    tbl(
      [lang === "zh" ? "类型" : "Type", lang === "zh" ? "来源文件" : "Source file"],
      typeFiles.flatMap((t) => t.names.map((n) => [`\`${n}\``, `\`${t.rel}\``])),
    ),
  );
  lines.push("");

  // Theming
  lines.push(`## ${T.themingTitle}`);
  lines.push("");
  lines.push(T.themingIntro);
  lines.push("");
  lines.push(
    comp.cssVars && comp.cssVars.length > 0
      ? tbl(
          [lang === "zh" ? "名称" : "Name", T.default, T.description],
          apiRows(comp, comp.cssVars, lang, "cssVars"),
        )
      : T.noCssVars,
  );
  lines.push("");
  lines.push(T.themingLink);
  lines.push("");

  // Compatibility
  lines.push(`## ${T.compatTitle}`);
  lines.push("");
  lines.push(
    comp.webH5Accepted === false
      ? lang === "zh"
        ? "状态唯一来源为 `packages/components/COMPATIBILITY.md`。本组件为新增组件，五端均为「代码已实现，待真机验收」，真机验收前不得写“已通过”。"
        : 'The single source of truth for status is `packages/components/COMPATIBILITY.md`. This is a newly added component; all five platforms are "implemented, pending device acceptance" and must not be marked accepted before device testing.'
      : T.compatIntro,
  );
  lines.push("");
  const notes = lang === "zh" ? comp.compatNotes || {} : (COMPONENT_EN[comp.id] || {}).compat || {};
  const platforms = lang === "zh" ? KITE_PLATFORMS : KITE_PLATFORMS_EN;
  const allNote = notes["全部"] || notes.all || "";
  lines.push(
    tbl(
      [T.platform, T.status, T.notes],
      platforms.map((platform) => {
        const isWebH5 = platform === "Web / H5";
        const webAccepted = comp.webH5Accepted !== false;
        const status =
          isWebH5 && webAccepted
            ? comp.compatStatus != null
              ? comp.compatStatus[lang]
              : comp.id === "space"
                ? WEB_H5_STATUS_SPACE[lang]
                : WEB_H5_STATUS[lang]
            : PLATFORM_STATUS[lang];
        let note = notes[platform] || allNote || "—";
        if (isWebH5 && webAccepted && comp.id === "space" && note !== "—") {
          note = WEB_H5_P2_NOTE[lang] + note;
        }
        return [platform, status, note];
      }),
    ),
  );
  lines.push("");
  lines.push(T.compatLink);
  lines.push("");

  // Vant diff
  lines.push(`## ${T.diffTitle}`);
  lines.push("");
  lines.push(T.diffIntro);
  lines.push("");
  const diffNos = VANT_DIFF_BY_COMPONENT[comp.id] || [];
  const diffRows = diffNos.map((no) => {
    const enDiff = (en.diff || []).find((d) => d.no === no);
    const text = lang === "zh" ? VANT_DIFF_ZH[no] : enDiff != null ? enDiff.text : "";
    return [`#${no}`, text];
  });
  if (diffRows.length > 0) {
    lines.push(tbl(["#", T.description], diffRows));
  } else {
    lines.push(
      lang === "zh"
        ? "本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。"
        : "This component has no component-specific differences beyond the shared phase-1 list; see [API differences vs Vant 4](/en/guide/api-differences).",
    );
  }
  lines.push("");

  // FAQ
  const faq = lang === "zh" ? FAQ_ZH[comp.id] : en.faq;
  if (faq && faq.length > 0) {
    lines.push(`## ${T.faqTitle}`);
    lines.push("");
    faq.forEach(([q, a], i) => {
      lines.push(`### ${q} {#faq-${i + 1}}`);
      lines.push("");
      lines.push(a);
      lines.push("");
    });
  }

  lines.push(`## ${T.relatedTitle}`);
  lines.push("");
  for (const link of T.relatedLinks) lines.push(`- ${link}`);
  lines.push("");
  return lines.join("\n");
}

for (const lang of ["zh", "en"]) {
  fs.mkdirSync(outDirs[lang], { recursive: true });
  let count = 0;
  for (const comp of KITE_COMPONENTS) {
    const file = path.join(outDirs[lang], `${comp.id}.md`);
    const raw = buildPage(comp, lang);
    const cfg = (await prettier.resolveConfig(file)) || {};
    const formatted = await prettier.format(raw, { ...cfg, parser: "markdown" });
    fs.writeFileSync(file, formatted, "utf8");
    count += 1;
  }
  console.log(`[docs:components] generated ${count} ${lang} pages`);
}
