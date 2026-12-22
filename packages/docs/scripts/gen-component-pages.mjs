#!/usr/bin/env node
// Generates the 20 component documentation pages under packages/docs/components/<id>.md
// from packages/docs/.vitepress/component-data.mjs + the component source types (props tables).
// Run: node packages/docs/scripts/gen-component-pages.mjs (or pnpm --filter @kite-ui/docs gen:components)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  KITE_COMPONENTS,
  KITE_CATEGORIES,
  KITE_PLATFORMS,
  KITE_STATUS,
  KITE_DIFFS,
} from "../.vitepress/component-data.mjs";
import { KITE_DEMOS } from "../.vitepress/demo-data.mjs";
import { PROP_ZH } from "../.vitepress/i18n-api.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const docsRoot = path.resolve(__dirname, "..");
const repoRoot = path.resolve(docsRoot, "..", "..");
const compRoot = path.join(repoRoot, "packages/components/uni_modules/kite-ui/components");
const outDir = path.join(docsRoot, "components");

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

function escapeCell(text) {
  return String(text)
    .replace(/\|/g, "\\|")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, " ");
}

function table(headers, rows) {
  if (!rows || rows.length === 0) return "_无_";
  const head = `| ${headers.join(" | ")} |`;
  const sep = `| ${headers.map(() => "---").join(" | ")} |`;
  const body = rows.map((r) => `| ${r.map(escapeCell).join(" | ")} |`).join("\n");
  return `${head}\n${sep}\n${body}`;
}

function buildPage(comp) {
  const category = KITE_CATEGORIES.find((c) => c.key === comp.category);
  const props = [];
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
        default: defaults[p.name] != null ? defaults[p.name] : "—",
      });
    }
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
  lines.push(`# ${comp.name} ${comp.zh}`);
  lines.push("");
  lines.push(comp.summary);
  lines.push("");
  lines.push(
    `标签：${comp.tags.map((t) => "`" + t + "`").join(" · ")} · 分组：${category ? category.title : comp.category}`,
  );
  lines.push("");
  lines.push(`> 五端：${KITE_STATUS}。[查看验收口径](/compatibility)`);
  lines.push("");
  lines.push("## 代码演示");
  lines.push("");
  const demoSet = KITE_DEMOS[comp.id];
  const demos =
    demoSet && demoSet.demos && demoSet.demos.length > 0
      ? demoSet.demos.map((item) => ({ ...item, route: demoSet.route }))
      : [{ title: "基础用法", desc: "", block: "", route: "", code: comp.example }];
  for (const demo of demos) {
    const attrs = [`title="${escapeCell(demo.title).replace(/"/g, "&quot;")}"`];
    if (demo.route) attrs.push(`route="${demo.route}"`);
    if (demo.block) attrs.push(`block="${demo.block}"`);
    if (demo.desc) attrs.push(`desc="${escapeCell(demo.desc).replace(/"/g, "&quot;")}"`);
    lines.push(`<KtDemo ${attrs.join(" ")}>`);
    lines.push("");
    const fenceLang =
      comp.id === "toast" || (comp.id === "dialog" && demo.block !== "component")
        ? "ts"
        : demo.lang || "vue";
    lines.push("```" + fenceLang);
    lines.push(demo.code);
    lines.push("```");
    lines.push("");
    lines.push("</KtDemo>");
    lines.push("");
  }
  lines.push(
    "非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。",
  );
  lines.push("");
  lines.push("## API");
  lines.push("");
  lines.push("### Props");
  lines.push("");
  lines.push(
    table(
      ["参数", "说明", "类型", "默认值"],
      propsDeduped.map((p) => [`\`${p.name}\``, p.desc, `\`${p.type}\``, `\`${p.default}\``]),
    ),
  );
  lines.push("");
  lines.push(
    "所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。",
  );
  lines.push("");
  lines.push("### Events");
  lines.push("");
  lines.push(table(["事件", "回调参数", "说明"], comp.events || []));
  lines.push("");
  lines.push("### Slots");
  lines.push("");
  lines.push(table(["名称", "说明"], comp.slots || []));
  lines.push("");
  lines.push("### 方法");
  lines.push("");
  lines.push(table(["方法", "说明"], comp.methods || []));
  lines.push("");
  lines.push("### CSS 变量");
  lines.push("");
  lines.push(
    comp.cssVars && comp.cssVars.length > 0
      ? table(["变量", "默认值", "说明"], comp.cssVars)
      : "本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。",
  );
  lines.push("");
  lines.push("## 五端兼容性");
  lines.push("");
  const notes = comp.compatNotes || {};
  const allNote = notes["全部"] || "";
  const rows = KITE_PLATFORMS.map((platform) => {
    const note = notes[platform] || allNote;
    return [platform, "代码已实现，待真机验收", note || "—"];
  });
  lines.push(table(["平台", "状态", "差异 / 说明"], rows));
  lines.push("");
  lines.push(
    "级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。",
  );
  lines.push("");
  lines.push("## 与 Vant 4 的 API 差异");
  lines.push("");
  const diffItems = KITE_DIFFS[comp.id];
  if (diffItems && diffItems.length > 0) {
    for (const item of diffItems) {
      lines.push(
        `- [\`#${item.no}\`](https://github.com/pangxieju/kite-ui/blob/main/packages/components/README.md#与-vant-4-的-api-差异首期)：${item.text}`,
      );
    }
  } else {
    lines.push("本组件与 Vant 4 的 API 无首期差异。");
  }
  lines.push("");
  lines.push(
    "完整清单（含原因与后续计划）见仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」，本页只列本组件相关条目。",
  );
  lines.push("");
  lines.push("## 相关");
  lines.push("");
  lines.push(`- [兼容性表格](/compatibility)`);
  lines.push(`- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)`);
  lines.push(`- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)`);
  lines.push("");
  return lines.join("\n");
}

fs.mkdirSync(outDir, { recursive: true });
let count = 0;
for (const comp of KITE_COMPONENTS) {
  const file = path.join(outDir, `${comp.id}.md`);
  const content = buildPage(comp);
  fs.writeFileSync(file, content, "utf8");
  count += 1;
}
console.log(
  `[docs:components] generated ${count} component pages in ${path.relative(repoRoot, outDir)}`,
);
