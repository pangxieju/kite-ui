#!/usr/bin/env node
/**
 * 校验 @kite-ui/uni 的 npm 打包产物（不再生成 dist-npm 镜像目录）。
 *
 * npm 次要分发直接打包 packages/components：
 *   - package.json 的 files 为 ["uni_modules/kite-ui", "README.md"]
 *   - 必需文件：package.json、README.md、LICENSE、uni_modules/kite-ui/index.ts、
 *     theme/tokens.json、theme/tokens.ts、theme/vars.scss、theme/icon-font.ts
 *   - LICENSE / README 缺失时从仓库根目录回退复制（README 已由组件团队提供，不作为覆盖）
 *   - 可用时执行 `npm pack --dry-run --json` 并校验关键文件确实进入 tarball
 *
 * 注意：uni-app x 中 npm 依赖内的 .uvue 编译行为尚未实测，npm 为实验性次要分发；推荐 uni_modules。
 * 行为：
 * - packages/components 或 uni_modules/kite-ui 尚不存在时打印 TODO 并优雅跳过（exit 0）。
 * - npm 不可用时跳过 dry-run 校验并提示（不失败）。
 * - 可通过环境变量 KITE_UI_ROOT 指定仓库根目录（默认是脚本上一级），便于隔离测试。
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = process.env.KITE_UI_ROOT
  ? path.resolve(process.env.KITE_UI_ROOT)
  : path.resolve(__dirname, "..");

const PACKAGE_NAME = "@kite-ui/uni";
const pkgDir = path.join(root, "packages/components");
const pkgJsonPath = path.join(pkgDir, "package.json");
const sourceDir = path.join(pkgDir, "uni_modules/kite-ui");

function skip(reason) {
  console.log(`[build:npm] 跳过：${reason}`);
  console.log(
    "[build:npm] TODO：等待 packages/components/package.json 与 uni_modules/kite-ui 真源落地后再执行 pnpm build:npm。",
  );
  process.exit(0);
}

if (!fs.existsSync(pkgDir)) skip("未找到 packages/components 目录。");
if (!fs.existsSync(sourceDir)) skip("未找到 packages/components/uni_modules/kite-ui 真源目录。");
if (!fs.existsSync(pkgJsonPath)) skip("未找到 packages/components/package.json。");

const errors = [];
const warnings = [];

function readJson(filePath, label) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    errors.push(`无法解析 ${label}：${error.message}`);
    return null;
  }
}

function checkFile(relPath, label, minBytes = 1) {
  const fullPath = path.join(pkgDir, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`缺少必需文件 ${relPath}（${label}）`);
    return false;
  }
  const stat = fs.statSync(fullPath);
  if (!stat.isFile() || stat.size < minBytes) {
    errors.push(`${relPath}（${label}）为空或不是文件`);
    return false;
  }
  return true;
}

function copyFromRootIfMissing(relPath, rootFallback) {
  const target = path.join(pkgDir, relPath);
  if (fs.existsSync(target)) return;
  if (!fs.existsSync(rootFallback)) {
    errors.push(`${relPath} 缺失，且仓库根目录无可用回退文件 ${path.relative(root, rootFallback)}`);
    return;
  }
  fs.copyFileSync(rootFallback, target);
  console.log(
    `[build:npm] 已从仓库根目录复制 ${path.relative(root, rootFallback)} -> packages/components/${relPath}`,
  );
}

const pkg = readJson(pkgJsonPath, "packages/components/package.json");

if (pkg) {
  if (pkg.name !== PACKAGE_NAME) {
    errors.push(
      `packages/components/package.json 的 name 必须是 "${PACKAGE_NAME}"，实际为 "${pkg.name}"。`,
    );
  }
  if (typeof pkg.version !== "string" || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(pkg.version)) {
    errors.push(
      `packages/components/package.json 的 version 不是合法语义化版本："${pkg.version}"。`,
    );
  }
  if (pkg.private === true) {
    errors.push(
      "packages/components/package.json 不能设置 private: true（npm 次要分发需要发布）。",
    );
  }
  if (pkg.license !== "MIT") {
    errors.push(
      `packages/components/package.json 的 license 应为 "MIT"，实际为 "${pkg.license}"。`,
    );
  }
  if (
    !Array.isArray(pkg.files) ||
    !pkg.files.includes("uni_modules/kite-ui") ||
    !pkg.files.includes("README.md")
  ) {
    errors.push(
      'packages/components/package.json 的 files 必须包含 "uni_modules/kite-ui" 与 "README.md"。',
    );
  }
  if (!pkg.repository || pkg.repository.directory !== "packages/components") {
    errors.push(
      'packages/components/package.json 的 repository.directory 应为 "packages/components"。',
    );
  }
  for (const field of ["main", "types"]) {
    if (pkg[field]) {
      const target = path.join(pkgDir, pkg[field]);
      if (!fs.existsSync(target)) {
        errors.push(`package.json 的 ${field} 指向不存在的文件：${pkg[field]}`);
      }
    }
  }
}

// LICENSE / README 处理：缺失时从根目录回退；存在则校验非空。
if (pkg) {
  copyFromRootIfMissing("LICENSE", path.join(root, "LICENSE"));
  copyFromRootIfMissing("README.md", path.join(root, "README.md"));
}

const requiredFiles = [
  ["package.json", "npm 包清单"],
  ["README.md", "npm 包说明"],
  ["LICENSE", "MIT 许可"],
  ["uni_modules/kite-ui/package.json", "uni_modules 清单"],
  ["uni_modules/kite-ui/index.ts", "组件库入口与类型导出"],
  ["uni_modules/kite-ui/theme/tokens.json", "设计 token 真源"],
  ["uni_modules/kite-ui/theme/tokens.ts", "生成的主题类型与 ktThemeStyle"],
  ["uni_modules/kite-ui/theme/vars.scss", "生成的主题样式变量"],
  ["uni_modules/kite-ui/theme/icon-font.ts", "图标字体"],
];

const present = new Set();
for (const [rel, label] of requiredFiles) {
  if (checkFile(rel, label)) present.add(rel);
}

// 交叉校验 uni_modules/kite-ui/package.json（版本由 Changesets 管理，包不一致时仅告警）
if (pkg && present.has("uni_modules/kite-ui/package.json")) {
  const nestedPkg = readJson(
    path.join(sourceDir, "package.json"),
    "uni_modules/kite-ui/package.json",
  );
  if (nestedPkg) {
    if (nestedPkg.name && nestedPkg.name !== pkg.name) {
      warnings.push(
        `uni_modules/kite-ui/package.json 的 name（${nestedPkg.name}）与根包名不一致。`,
      );
    }
    if (nestedPkg.version && nestedPkg.version !== pkg.version) {
      warnings.push(
        `uni_modules/kite-ui/package.json 的 version（${nestedPkg.version}）与 packages/components/package.json（${pkg.version}）不一致（Changesets 只更新根清单，发布前可同步）。`,
      );
    }
  }
}

const requiredInTarball = [
  "package.json",
  "README.md",
  "LICENSE",
  "uni_modules/kite-ui/index.ts",
  "uni_modules/kite-ui/theme/tokens.json",
  "uni_modules/kite-ui/theme/vars.scss",
  "uni_modules/kite-ui/theme/tokens.ts",
];

if (errors.length === 0) {
  const npmProbe = spawnSync("npm", ["--version"], {
    encoding: "utf8",
    shell: process.platform === "win32",
  });

  if (npmProbe.error || npmProbe.status !== 0) {
    warnings.push("未检测到可用的 npm，跳过 npm pack --dry-run 校验。");
  } else {
    const packed = spawnSync("npm", ["pack", "--dry-run", "--json"], {
      cwd: pkgDir,
      encoding: "utf8",
      shell: process.platform === "win32",
      maxBuffer: 10 * 1024 * 1024,
    });
    if (packed.error || packed.status !== 0) {
      errors.push(
        `npm pack --dry-run 执行失败：${packed.error ? packed.error.message : (packed.stderr || packed.stdout || "").trim()}`,
      );
    } else {
      let report = null;
      try {
        const parsed = JSON.parse(packed.stdout);
        report = Array.isArray(parsed) ? parsed[0] : parsed;
      } catch (error) {
        errors.push(`无法解析 npm pack --dry-run --json 输出：${error.message}`);
      }
      if (report) {
        const tarballFiles = new Set(
          (report.files || []).map((file) => file.path.replace(/\\/g, "/")),
        );
        for (const rel of requiredInTarball) {
          if (!tarballFiles.has(rel)) {
            errors.push(`npm pack 产物缺少必需文件：${rel}（请检查 package.json 的 files 配置）`);
          }
        }
        if (errors.length === 0) {
          console.log(`[build:npm] 包校验通过：${report.name}@${report.version}`);
          console.log(
            `[build:npm] 入口：main=${pkg.main ?? "（未设置）"}，types=${pkg.types ?? "（未设置）"}`,
          );
          console.log(
            `[build:npm] npm pack --dry-run：${report.filename}，文件数 ${report.entryCount ?? tarballFiles.size}，解包大小 ${report.unpackedSize ?? "未知"} bytes`,
          );
          console.log(
            "[build:npm] 包含：package.json / README.md / LICENSE / uni_modules/kite-ui（含 index.ts、theme/* 与组件）",
          );
          console.log(
            "[build:npm] 提示：npm 为实验性次要分发（uni-app x 中 npm 内 .uvue 编译尚未实测），默认推荐 uni_modules 接入。",
          );
        }
      }
    }
  }
}

for (const warning of warnings) {
  console.warn(`[build:npm] 警告：${warning}`);
}

if (errors.length > 0) {
  for (const message of errors) {
    console.error(`[build:npm] 错误：${message}`);
  }
  process.exit(1);
}

if (warnings.some((w) => w.includes("npm pack --dry-run"))) {
  console.log(
    `[build:npm] 已完成静态必需文件校验：${pkg.name}@${pkg.version}（${present.size} 个关键文件存在）。`,
  );
}
