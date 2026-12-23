#!/usr/bin/env node
/**
 * Reproducible HBuilderX demo build helper.
 *
 * Builds the `packages/demo` uni-app X project for H5 or mp-weixin from a clean
 * checkout without editing any tracked file by hand. The only mutation is a
 * temporary change of the root-level `appid` in `packages/demo/manifest.json`
 * (because HBuilderX validates that appid against the logged-in DCloud account).
 * It is always restored in `finally`, and the restore is verified with
 * `git diff -- packages/demo/manifest.json`.
 *
 * Usage:
 *   KITE_DEMO_APPID=__UNI__4495495 node scripts/build-demo.mjs h5
 *   KITE_DEMO_APPID=__UNI__4495495 node scripts/build-demo.mjs mp-weixin
 *   node scripts/build-demo.mjs --platform h5|mp-weixin   (KITE_DEMO_APPID also required)
 *
 * Env:
 *   KITE_DEMO_APPID   Your own DCloud appid (e.g. __UNI__4495495). Required.
 *   HBUILDERX_CLI     Override the HBuilderX cli path. Optional.
 *
 * Notes:
 *   - `mp-weixin.appid` (touristappid) is intentionally left untouched: it does
 *     not affect compilation, only running/preview in WeChat DevTools (APPID_ERROR).
 *   - Pure Node (node:child_process / node:fs), no shell syntax, cross-platform.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, unlinkSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const projectDir = path.join(root, "packages", "demo");
const manifestPath = path.join(projectDir, "manifest.json");
const manifestRel = path.join("packages", "demo", "manifest.json");
const backupPath = manifestPath + ".kite-bak";

const PLATFORM_COMMANDS = { h5: "web", "mp-weixin": "mp-weixin" };
const OUTPUT_DIRS = {
  h5: path.join(projectDir, "unpackage", "dist", "build", "web"),
  "mp-weixin": path.join(projectDir, "unpackage", "dist", "build", "mp-weixin"),
};

function fail(message, code = 1) {
  console.error(`\n[demo-build] 错误: ${message}\n`);
  process.exit(code);
}

function parsePlatform(argv) {
  const norm = (v) => {
    if (v === "h5" || v === "web") return "h5";
    if (v === "mp-weixin" || v === "mp") return "mp-weixin";
    return null;
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--platform" || a === "-p") {
      const p = norm(argv[i + 1]);
      if (p) return p;
    } else if (!a.startsWith("-")) {
      const p = norm(a);
      if (p) return p;
    }
  }
  return null;
}

function resolveCli() {
  const fromEnv = process.env.HBUILDERX_CLI && process.env.HBUILDERX_CLI.trim();
  if (fromEnv) return fromEnv;
  if (process.platform === "win32") {
    return "C:\\Program Files\\HBuilderX\\cli.exe";
  }
  if (process.platform === "darwin") {
    const candidates = [
      "/Applications/HBuilderX.app/Contents/MacOS/cli",
      "/Applications/HBuilderX.app/Contents/MacOS/HBuilderX.app/Contents/MacOS/cli",
    ];
    return candidates.find((p) => existsSync(p)) || candidates[0];
  }
  return "cli";
}

/** Replace only the root-level appid, leaving nested platform appids untouched. */
function withRootAppid(rawJson, appid) {
  const manifest = JSON.parse(rawJson);
  manifest.appid = appid;
  return JSON.stringify(manifest, null, 2) + "\n";
}

// ---- argument / env validation (before touching any file) ----
const platform = parsePlatform(process.argv.slice(2));
if (!platform) {
  fail(
    "缺少平台参数。用法: node scripts/build-demo.mjs <h5|mp-weixin> [--platform h5|mp-weixin]",
    2,
  );
}

const appid = (process.env.KITE_DEMO_APPID || "").trim();
if (!appid) {
  fail(
    [
      "未设置 KITE_DEMO_APPID。",
      "",
      "HBuilderX 会按当前登录的 DCloud 账号校验项目的 appid，因此构建前需提供你本人的 DCloud appid。",
      "请先设置环境变量后再运行，例如：",
      "  Windows (PowerShell):  $env:KITE_DEMO_APPID='__UNI__4495495'; node scripts/build-demo.mjs h5",
      "  Windows (cmd):         set KITE_DEMO_APPID=__UNI__4495495 && node scripts/build-demo.mjs h5",
      "  macOS/Linux (bash):    KITE_DEMO_APPID=__UNI__4495495 node scripts/build-demo.mjs h5",
      "",
      "注意：请勿把个人 appid 硬编码或提交进仓库；本脚本只在内存与临时文件里使用它，构建后会自动还原 manifest。",
    ].join("\n"),
    2,
  );
}

const cliPath = resolveCli();
if (!existsSync(cliPath) && process.platform !== "linux") {
  fail(
    `找不到 HBuilderX CLI：${cliPath}\n可用环境变量 HBUILDERX_CLI 指定 cli 可执行文件路径（Windows 默认 C:\\Program Files\\HBuilderX\\cli.exe）。`,
  );
}

if (!existsSync(manifestPath)) {
  fail(`找不到 manifest.json：${manifestPath}`);
}

// Clean up a leftover backup from a previously interrupted run (must never pollute git status).
if (existsSync(backupPath)) {
  try {
    unlinkSync(backupPath);
  } catch {
    // best-effort: ignore if it cannot be removed
  }
}

// ---- backup + temporary appid ----
const originalRaw = readFileSync(manifestPath, "utf8");
writeFileSync(backupPath, originalRaw);

let restored = false;
function restoreManifest() {
  if (restored) return true;
  restored = true;
  try {
    writeFileSync(manifestPath, originalRaw);
  } catch (e) {
    console.error(`[demo-build] 还原 manifest 失败: ${e && e.message ? e.message : e}`);
    return false;
  }
  try {
    if (existsSync(backupPath)) unlinkSync(backupPath);
  } catch {
    /* ignore */
  }
  return true;
}

function verifyManifestClean() {
  const r = spawnSync("git", ["diff", "--quiet", "--", manifestRel], { cwd: root });
  if (r.error) {
    console.error(`[demo-build] 无法运行 git 校验 manifest: ${r.error.message}`);
    return false;
  }
  // `git diff --quiet` exits 0 when there is no diff, 1 when there is.
  if (r.status !== 0) {
    console.error(
      "[demo-build] 还原后 packages/demo/manifest.json 仍有 git diff！请检查并手动还原。",
    );
    return false;
  }
  return true;
}

function handleSignal(sig) {
  console.error(`\n[demo-build] 收到 ${sig}，正在还原 manifest ...`);
  const ok = restoreManifest();
  if (ok) verifyManifestClean();
  process.exit(sig === "SIGINT" ? 130 : 143);
}
process.once("SIGINT", () => handleSignal("SIGINT"));
process.once("SIGTERM", () => handleSignal("SIGTERM"));

let exitCode = 0;
try {
  writeFileSync(manifestPath, withRootAppid(originalRaw, appid));

  const subcommand = PLATFORM_COMMANDS[platform];
  const outDir = OUTPUT_DIRS[platform];
  const keyArtifact =
    platform === "h5" ? path.join(outDir, "index.html") : path.join(outDir, "app.json");

  // Clean the platform output dir so we can trust a freshly produced artifact as
  // the success signal. HBuilderX CLI exits 0 even when the internal compile fails
  // (it prints e.g. "项目 demo 编译失败"), so exit code alone is not enough.
  try {
    rmSync(outDir, { recursive: true, force: true });
  } catch {
    /* ignore */
  }

  const cliArgs = ["publish", subcommand, "--project", projectDir];
  console.log(`[demo-build] 平台: ${platform}`);
  console.log(`[demo-build] 临时 root appid: ${appid}（不修改 mp-weixin.appid）`);
  console.log(`[demo-build] 执行: "${cliPath}" ${cliArgs.join(" ")}`);
  console.log("[demo-build] 提示: 需 HBuilderX 已启动且与当前进程同权限级别运行。\n");

  const result = spawnSync(cliPath, cliArgs, { cwd: root, stdio: "inherit" });
  if (result.error) throw result.error;
  if (typeof result.status === "number" && result.status !== 0) {
    throw new Error(`HBuilderX CLI 退出码 ${result.status}`);
  }
  // Guard against HBuilderX returning 0 on an internal compile failure.
  if (!existsSync(keyArtifact)) {
    throw new Error(
      `HBuilderX CLI 退出码为 0，但未生成预期产物（${keyArtifact}），编译很可能失败，请查看上方日志。若提示 uni_modules/kite-ui 缺失，请先在仓库根执行 pnpm sync:demo。`,
    );
  }

  console.log(`\n[demo-build] 构建成功。产物路径: ${outDir}`);
  console.log(`[demo-build] 关键文件: ${keyArtifact}`);
} catch (e) {
  exitCode = 1;
  console.error(`\n[demo-build] 构建失败: ${e && e.message ? e.message : e}`);
} finally {
  const restoredOk = restoreManifest();
  const clean = restoredOk && verifyManifestClean();
  if (restoredOk) {
    console.log("[demo-build] manifest 已还原");
  }
  if (clean) {
    console.log("[demo-build] git diff -- packages/demo/manifest.json 为空，工作区干净");
  } else {
    exitCode = 1;
  }
}

process.exit(exitCode);
