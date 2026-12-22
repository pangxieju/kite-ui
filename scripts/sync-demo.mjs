#!/usr/bin/env node
/**
 * 把真源 uni_modules 组件包同步到 HBuilderX demo 工程：
 *   packages/components/uni_modules/kite-ui
 *     -> packages/demo/uni_modules/kite-ui
 *
 * 行为：
 * - 幂等：内容相同的文件不重写；多余文件会被清理。
 * - 源目录不存在时友好跳过（exit 0），不创建占位目录。
 * - 传入 --check 时只检测是否同步，不同步则 exit 1（供未来 CI 使用）。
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

const sourceDir = path.join(root, "packages/components/uni_modules/kite-ui");
const targetDir = path.join(root, "packages/demo/uni_modules/kite-ui");

if (!fs.existsSync(sourceDir)) {
  console.log(`[sync:demo] 跳过：未找到组件真源目录 ${path.relative(root, sourceDir)}`);
  console.log(
    "[sync:demo] 待高级开发落地 packages/components/uni_modules/kite-ui 后重新执行 pnpm sync:demo。",
  );
  process.exit(0);
}

const stats = mirrorDir(sourceDir, targetDir, {
  check,
  ignore: (rel) =>
    rel === ".DS_Store" ||
    rel.startsWith(".DS_Store/") ||
    rel === "node_modules" ||
    rel.startsWith("node_modules/"),
});

if (check) {
  if (stats.changed > 0) {
    console.error(
      `[sync:demo] 未同步：${stats.changed} 个文件有差异（新增 ${stats.copied} / 更新 ${stats.updated} / 删除 ${stats.deleted}）。`,
    );
    process.exit(1);
  }
  console.log(`[sync:demo] 已是最新：${stats.unchanged} 个文件与真源一致。`);
} else if (stats.changed === 0) {
  console.log(`[sync:demo] 已是最新：${stats.unchanged} 个文件无需同步。`);
} else {
  console.log(
    `[sync:demo] 同步完成：新增 ${stats.copied} / 更新 ${stats.updated} / 删除 ${stats.deleted}，未变 ${stats.unchanged}。`,
  );
  console.log(`[sync:demo] 目标目录：${path.relative(root, targetDir)}`);
}
