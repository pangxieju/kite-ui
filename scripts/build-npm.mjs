#!/usr/bin/env node
/**
 * 从 uni_modules 真源生成 npm 包产物（实验性分发）：
 *   真源：packages/components/uni_modules/kite-ui/**
 *   产物：packages/components/dist-npm/**
 *
 * 约定：
 * - dist-npm 的内容与 uni_modules/kite-ui 同构（把 uni_modules/kite-ui 作为 npm 包根）。
 * - 包名固定为 @kite-ui/uni；版本/描述/入口/依赖等取自 packages/components/package.json
 *   （若该文件缺失，则回退到 uni_modules/kite-ui/package.json，再回退到最小默认值）。
 * - 产物 package.json 会去掉 private/scripts/devDependencies/files，并补 publishConfig.access=public。
 * - 若 uni_modules/kite-ui 内有 README.md / LICENSE 则保留；否则使用仓库根 README.md / LICENSE。
 * - packages/components 或 uni_modules/kite-ui 尚不存在时打印 TODO 并优雅跳过（exit 0）。
 * - 传入 --check 时只检测 dist-npm 是否为最新，不是则 exit 1。
 * - 可通过环境变量 KITE_UI_ROOT 指定仓库根目录（默认是脚本上一级），便于隔离测试。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mirrorDir } from "./lib/mirror-dir.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = process.env.KITE_UI_ROOT
  ? path.resolve(process.env.KITE_UI_ROOT)
  : path.resolve(__dirname, "..");
const check = process.argv.includes("--check");

const PACKAGE_NAME = "@kite-ui/uni";
const componentDir = path.join(root, "packages/components");
const sourceDir = path.join(componentDir, "uni_modules/kite-ui");
const outDir = path.join(componentDir, "dist-npm");

function skip(reason) {
  console.log(`[build:npm] 跳过：${reason}`);
  console.log(
    "[build:npm] TODO：等待高级开发落地 packages/components/package.json 与 uni_modules/kite-ui 后再执行 pnpm build:npm。",
  );
  process.exit(0);
}

if (!fs.existsSync(componentDir)) skip("未找到 packages/components 目录。");
if (!fs.existsSync(sourceDir)) skip("未找到 packages/components/uni_modules/kite-ui 真源目录。");

function readJsonIfExists(filePath) {
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    console.error(`[build:npm] 错误：无法解析 ${path.relative(root, filePath)}：${error.message}`);
    process.exit(1);
  }
}

const compPkg = readJsonIfExists(path.join(componentDir, "package.json")) ?? {};
const sourcePkg = readJsonIfExists(path.join(sourceDir, "package.json")) ?? {};

if (compPkg.name && compPkg.name !== PACKAGE_NAME) {
  console.error(
    `[build:npm] 错误：packages/components/package.json 的 name 必须是 "${PACKAGE_NAME}"，实际为 "${compPkg.name}"。`,
  );
  process.exit(1);
}

const publishFields = [
  "description",
  "keywords",
  "homepage",
  "bugs",
  "repository",
  "author",
  "contributors",
  "main",
  "module",
  "types",
  "typings",
  "exports",
  "dependencies",
  "peerDependencies",
  "peerDependenciesMeta",
  "engines",
  "sideEffects",
];

const outPkg = {
  name: PACKAGE_NAME,
  version: compPkg.version ?? sourcePkg.version ?? "0.0.0",
};

for (const field of publishFields) {
  const value = compPkg[field] ?? sourcePkg[field];
  if (value !== undefined) outPkg[field] = value;
}
outPkg.license = compPkg.license ?? sourcePkg.license ?? "MIT";
outPkg.publishConfig = {
  access: "public",
  ...(compPkg.publishConfig ?? {}),
};

const extras = new Map();
extras.set("package.json", `${JSON.stringify(outPkg, null, 2)}\n`);
if (!fs.existsSync(path.join(sourceDir, "README.md"))) {
  const rootReadme = path.join(root, "README.md");
  if (fs.existsSync(rootReadme)) extras.set("README.md", fs.readFileSync(rootReadme, "utf8"));
}
if (!fs.existsSync(path.join(sourceDir, "LICENSE"))) {
  const rootLicense = path.join(root, "LICENSE");
  if (fs.existsSync(rootLicense)) extras.set("LICENSE", fs.readFileSync(rootLicense, "utf8"));
}

// 这些文件由本脚本生成或回退生成，镜像阶段不复制源 package.json，也不清理目标中的生成文件。
const generatedFiles = new Set(["package.json", ...extras.keys()]);

const mirrorStats = mirrorDir(sourceDir, outDir, {
  check,
  ignore: (rel) =>
    rel === "package.json" ||
    rel === ".DS_Store" ||
    rel.startsWith(".DS_Store/") ||
    rel === "node_modules" ||
    rel.startsWith("node_modules/"),
  keep: (rel) => generatedFiles.has(rel),
});

let extrasWritten = 0;
let extrasUnchanged = 0;
let extrasChanged = 0;

for (const [rel, content] of extras) {
  // 源目录自带的 package.json 在镜像阶段已复制，这里以生成的清单覆盖。
  const destFile = path.join(outDir, rel);
  const current =
    fs.existsSync(destFile) && fs.statSync(destFile).isFile()
      ? fs.readFileSync(destFile, "utf8")
      : null;
  if (current === content) {
    extrasUnchanged += 1;
    continue;
  }
  extrasChanged += 1;
  if (!check) {
    fs.mkdirSync(path.dirname(destFile), { recursive: true });
    fs.writeFileSync(destFile, content, "utf8");
  }
  extrasWritten += 1;
}

const totalChanged = mirrorStats.changed + extrasChanged;

if (check) {
  if (totalChanged > 0) {
    console.error(
      `[build:npm] dist-npm 不是最新：${totalChanged} 处差异（镜像 ${mirrorStats.changed} / 附加 ${extrasChanged}）。`,
    );
    process.exit(1);
  }
  console.log(`[build:npm] dist-npm 已是最新：${mirrorStats.unchanged + extrasUnchanged} 个文件。`);
} else if (totalChanged === 0) {
  console.log(`[build:npm] 已是最新：${mirrorStats.unchanged + extrasUnchanged} 个文件无需重写。`);
} else {
  console.log(
    `[build:npm] 生成完成：镜像新增 ${mirrorStats.copied} / 更新 ${mirrorStats.updated} / 删除 ${mirrorStats.deleted}，附加写入 ${extrasWritten}。`,
  );
  console.log(
    `[build:npm] 产物目录：${path.relative(root, outDir)}（包名 ${outPkg.name}@${outPkg.version}）`,
  );
  console.log("[build:npm] 校验提示：可在产物目录执行 npm pack --dry-run 检查包内容。");
}
