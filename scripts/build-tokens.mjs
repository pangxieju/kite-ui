#!/usr/bin/env node
/**
 * 从设计 token 真源生成样式与类型产物：
 *   真源：packages/components/uni_modules/kite-ui/theme/tokens.json
 *       结构：{ "$comment"?: string, "version"?: string, "light": { "--kt-...": "值" }, "dark": { ... } }
 *       - light 为完整变量组；dark 为对 light 的覆盖组（合并后输出完整暗色组）
 *
 * 产物：
 *   - packages/components/uni_modules/kite-ui/theme/vars.scss
 *       page, .kt-theme-light 为亮色变量组，.kt-theme-dark 为暗色变量组，
 *       并保留 @media (prefers-color-scheme: dark) 的 page 兜底（与组件团队已提交形状一致）
 *   - packages/components/uni_modules/kite-ui/theme/tokens.ts
 *       导出 KT_TOKENS_LIGHT / KT_TOKENS_DARK / ktThemeStyle(theme, overrides)
 *   - packages/docs/.vitepress/theme/kt-tokens.css
 *       :root 亮色 + .dark / [data-theme="dark"] 暗色（对齐 VitePress 约定）
 *
 * 行为：
 * - 真源不存在时打印跳过提示并以 0 退出，不创建 tokens.json 或半成品。
 * - 幂等：生成内容未变化时不重写文件；已有文件为 CRLF 时保持 CRLF，避免无意义整文件 diff。
 * - 可通过环境变量 KITE_UI_ROOT 指定仓库根目录（默认是脚本上一级），便于隔离测试。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = process.env.KITE_UI_ROOT
  ? path.resolve(process.env.KITE_UI_ROOT)
  : path.resolve(__dirname, "..");

const sourcePath = path.join(root, "packages/components/uni_modules/kite-ui/theme/tokens.json");
const scssPath = path.join(root, "packages/components/uni_modules/kite-ui/theme/vars.scss");
const tokensTsPath = path.join(root, "packages/components/uni_modules/kite-ui/theme/tokens.ts");
const docsCssPath = path.join(root, "packages/docs/.vitepress/theme/kt-tokens.css");

function fail(message) {
  console.error(`[tokens:build] 错误：${message}`);
  process.exit(1);
}

if (!fs.existsSync(sourcePath)) {
  console.log(`[tokens:build] 跳过：未找到 token 真源 ${path.relative(root, sourcePath)}`);
  console.log(
    "[tokens:build] 待高级开发按 UI 设计规范写入 tokens.json 后重新执行 pnpm tokens:build。",
  );
  process.exit(0);
}

let tokens;
try {
  tokens = JSON.parse(fs.readFileSync(sourcePath, "utf8"));
} catch (error) {
  fail(`无法解析 ${path.relative(root, sourcePath)}：${error.message}`);
}

if (!tokens || typeof tokens !== "object" || Array.isArray(tokens)) {
  fail('tokens.json 顶层必须是对象，形如 { "light": { ... }, "dark": { ... } }。');
}

const tokenKeyPattern = /^--kt-[a-z0-9-]+$/;
const groups = {};

for (const themeName of ["light", "dark"]) {
  const group = tokens[themeName];
  if (!group || typeof group !== "object" || Array.isArray(group)) {
    fail(`tokens.json 缺少 "${themeName}" 对象分组。`);
  }
  const entries = [];
  for (const [key, rawValue] of Object.entries(group)) {
    if (!tokenKeyPattern.test(key)) {
      fail(`"${themeName}" 中的变量名 "${key}" 不符合 --kt-<kebab-case> 约定。`);
    }
    if (typeof rawValue !== "string" && typeof rawValue !== "number") {
      fail(`"${themeName}.${key}" 的值必须是字符串或数字。`);
    }
    const value = String(rawValue).trim();
    if (value.length === 0) {
      fail(`"${themeName}.${key}" 的值不能为空。`);
    }
    entries.push([key, value]);
  }
  if (entries.length === 0) {
    fail(`"${themeName}" 至少需要一个 --kt-* 变量。`);
  }
  groups[themeName] = entries;
}

const lightEntries = groups.light;
const darkOverrideEntries = groups.dark;
const darkMap = new Map(lightEntries);
for (const [key, value] of darkOverrideEntries) {
  darkMap.set(key, value);
}
const darkEntries = Array.from(darkMap.entries());

function cssBlock(selector, entries, indent) {
  const body = entries.map(([key, value]) => `${indent}${key}: ${value};`).join("\n");
  return `${selector} {\n${body}\n}\n`;
}

function scssBlock(selector, entries) {
  return cssBlock(selector, entries, "  ");
}

function tsString(value) {
  return `'${String(value).replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}

function tsTokenMap(name, entries) {
  const lines = entries.map(([key, value]) => `  ${tsString(key)}: ${tsString(value)}`).join(",\n");
  return `export const ${name}: KtTokenMap = {\n${lines}\n}\n`;
}

const scss = [
  "/* Kite UI theme variables (--kt-*). Generated from tokens.json - do not edit by hand. */",
  "/* Light: default (page selector) + ConfigProvider wrapper. Dark: .kt-theme-dark + system media fallback. */",
  scssBlock("page,\n.kt-theme-light", lightEntries).trimEnd(),
  "",
  scssBlock(".kt-theme-dark", darkEntries).trimEnd(),
  "",
  "/* Fallback when no ConfigProvider is present: follow host system dark mode. */",
  "@media (prefers-color-scheme: dark) {",
  "  page {",
  darkEntries.map(([key, value]) => `    ${key}: ${value};`).join("\n"),
  "  }",
  "}",
  "",
].join("\n");

const tokensTs = [
  "// Generated from tokens.json by scripts/build-tokens.mjs - do not edit by hand.",
  "export type KtTokenMap = Record<string, string>",
  "",
  tsTokenMap("KT_TOKENS_LIGHT", lightEntries).trimEnd(),
  "",
  tsTokenMap("KT_TOKENS_DARK", darkEntries).trimEnd(),
  "",
  "/** Build an inline style string declaring every --kt-* variable for a theme, then applying overrides. */",
  "export function ktThemeStyle(theme: string, overrides?: Record<string, string> | null): string {",
  "  const base = theme == 'dark' ? KT_TOKENS_DARK : KT_TOKENS_LIGHT",
  "  let style = ''",
  "  for (const key in base) {",
  "    style += key + ': ' + base[key] + ';'",
  "  }",
  "  if (overrides != null) {",
  "    for (const key in overrides) {",
  "      const value = overrides[key]",
  "      if (value != null && value != '') {",
  "        const name = key.startsWith('--') ? key : '--kt-' + key",
  "        style += name + ': ' + value + ';'",
  "      }",
  "    }",
  "  }",
  "  return style",
  "}",
  "",
].join("\n");

const docsCss = [
  "/* Kite UI theme variables (--kt-*) for the docs site. Generated from tokens.json by scripts/build-tokens.mjs - do not edit by hand. */",
  '/* Light tokens: default (:root). Dark tokens: VitePress html.dark / [data-theme="dark"] (light and dark share the same token set). */',
  cssBlock(":root", lightEntries, "  ").trimEnd(),
  "",
  cssBlock('.dark,\n[data-theme="dark"]', darkEntries, "  ").trimEnd(),
  "",
].join("\n");

let written = 0;
let unchanged = 0;

function writeIfChanged(filePath, lfContent) {
  const existing = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null;
  const eol = existing !== null && existing.includes("\r\n") ? "\r\n" : "\n";
  const content = lfContent.replace(/\n/g, eol);
  if (existing === content) {
    unchanged += 1;
    return;
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
  written += 1;
}

writeIfChanged(scssPath, scss);
writeIfChanged(tokensTsPath, tokensTs);
writeIfChanged(docsCssPath, docsCss);

const summary = `${lightEntries.length} 个亮色 token / ${darkOverrideEntries.length} 个暗色覆盖（合并后 ${darkEntries.length} 个）`;

if (written === 0) {
  console.log(`[tokens:build] 已是最新：${summary}，${unchanged} 个产物无需重写。`);
} else {
  console.log(
    `[tokens:build] 生成完成：${summary}，写入 ${written} 个产物，未变 ${unchanged} 个。`,
  );
  for (const filePath of [scssPath, tokensTsPath, docsCssPath]) {
    console.log(`[tokens:build] - ${path.relative(root, filePath)}`);
  }
}
