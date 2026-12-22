#!/usr/bin/env node
/**
 * release.yml 的发布入口：仅在 NPM_TOKEN / NODE_AUTH_TOKEN 存在时调用 changeset publish。
 * secret 缺失时打印提示并 exit 0，保证 Version PR 流程与 CI 不会因为缺少 secret 变红。
 */
import { spawnSync } from "node:child_process";

const token = (process.env.NPM_TOKEN ?? process.env.NODE_AUTH_TOKEN ?? "").trim();

if (token.length === 0) {
  console.log("[release] 未配置 NPM_TOKEN secret，跳过 npm publish（Version PR 流程不受影响）。");
  console.log(
    "[release] 配置位置：仓库 Settings → Secrets and variables → Actions → NPM_TOKEN（npm granular/automation token，需有 @kite-ui scope 发布权限）。",
  );
  process.exit(0);
}

const result = spawnSync("pnpm", ["changeset:publish"], {
  stdio: "inherit",
  env: process.env,
  shell: process.platform === "win32",
});

if (result.error) {
  console.error(`[release] 执行 changeset publish 失败：${result.error.message}`);
  process.exit(1);
}

process.exit(result.status ?? 1);
