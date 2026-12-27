#!/usr/bin/env node
/**
 * 发布 H5 playground 产物到 docs-preview 分支（Docs workflow 会把其中的 playground/ 合入文档站）。
 *
 * 用法：
 *   node scripts/publish-playground.mjs                      # 自动探测 packages/demo/unpackage/dist/build/web
 *   node scripts/publish-playground.mjs --dir <H5 产物目录>
 *   node scripts/publish-playground.mjs --dry-run            # 只校验与打印，不写分支
 *   node scripts/publish-playground.mjs --no-push            # 只提交到本地 docs-preview 分支，不推送
 *
 * 选项：--dir <dir>  --branch <name>（默认 docs-preview）  --message <msg>  --dry-run  --no-push
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const argv = process.argv.slice(2);
const flag = (name) => argv.includes(name);
const opt = (name, fallback) => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};

const branch = opt("--branch", "docs-preview");
const dryRun = flag("--dry-run");
const noPush = flag("--no-push");
const worktreeDir = path.join(root, ".playground-worktree");

const candidates = [
  opt("--dir", null),
  "packages/demo/unpackage/dist/build/web",
  "packages/demo/unpackage/dist/build/h5",
].filter(Boolean);
const sourceDir = candidates
  .map((c) => path.resolve(root, c))
  .find((p) => fs.existsSync(path.join(p, "index.html")));

if (!sourceDir) {
  console.error(
    "[playground] 未找到 H5 构建产物。请先在 HBuilderX 中对 packages/demo 执行「发行 → 网站-H5」",
  );
  console.error(
    "[playground] 或传入 --dir <含 index.html 的产物目录>。已尝试：",
    candidates.join("、"),
  );
  process.exit(1);
}

// 基础校验：必须使用 hash 路由与 /kite-ui/playground/ 基路径，否则部署到子路径后资源/路由会 404。
const indexPath = path.join(sourceDir, "index.html");
const indexHtml = fs.readFileSync(indexPath, "utf8");
if (!/\/kite-ui\/playground\//.test(indexHtml) && !/src="\.\//.test(indexHtml)) {
  console.warn(
    "[playground] 警告：index.html 中未见 /kite-ui/playground/ 基路径，请确认 packages/demo/manifest.json 的 h5.router.base 已生效。",
  );
}
if (fs.existsSync(path.join(root, "packages/demo/manifest.json"))) {
  const manifest = JSON.parse(
    fs.readFileSync(path.join(root, "packages/demo/manifest.json"), "utf8"),
  );
  const router = manifest?.h5?.router || {};
  if (router.mode && router.mode !== "hash") {
    console.warn(
      `[playground] 警告：manifest.json h5.router.mode=${router.mode}，Pages 静态托管需要 hash 路由。`,
    );
  }
  if (!router.base) {
    console.warn(
      "[playground] 警告：manifest.json h5.router.base 未设置，应为 /kite-ui/playground/。",
    );
  }
}

const files = [];
const walk = (dir) => {
  for (const name of fs.readdirSync(dir)) {
    if (name === ".DS_Store" || name === "Thumbs.db") continue;
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p);
    else files.push(p);
  }
};
walk(sourceDir);
console.log(`[playground] 产物目录：${path.relative(root, sourceDir)}（${files.length} 个文件）`);

if (dryRun) {
  console.log("[playground] --dry-run：不写 docs-preview 分支。");
  process.exit(0);
}

const git = (args, cwd = root, allowFail = false) => {
  const r = spawnSync("git", args, { cwd, encoding: "utf8" });
  if (r.status !== 0 && !allowFail) {
    console.error(`[playground] git ${args.join(" ")} 失败：\n${r.stderr || r.stdout}`);
    process.exit(1);
  }
  return r;
};

const sourceCommit = git(["rev-parse", "--short", "HEAD"]).stdout.trim();
const headBranch = git(["rev-parse", "--abbrev-ref", "HEAD"]).stdout.trim();
const sourceBranch = headBranch === "HEAD" ? "master" : headBranch;

// 清理旧 worktree
if (fs.existsSync(worktreeDir)) {
  git(["worktree", "remove", "--force", worktreeDir], root, true);
  fs.rmSync(worktreeDir, { recursive: true, force: true });
  git(["worktree", "prune"], root, true);
}

// 拉取远端 docs-preview（可能不存在）
git(["fetch", "--depth", "1", "origin", branch], root, true);
const hasRemote =
  git(["rev-parse", "--verify", `refs/remotes/origin/${branch}`], root, true).status === 0;

if (hasRemote) {
  git(["worktree", "add", "-f", worktreeDir, "-B", branch, `origin/${branch}`], root);
} else {
  git(["worktree", "add", "-f", worktreeDir, "--detach"], root);
  git(["checkout", "--orphan", branch], worktreeDir);
  // 清空继承的索引与工作区文件
  git(["rm", "-rf", "--cached", "."], worktreeDir, true);
  for (const name of fs.readdirSync(worktreeDir)) {
    if (name === ".git") continue;
    fs.rmSync(path.join(worktreeDir, name), { recursive: true, force: true });
  }
}

const targetDir = path.join(worktreeDir, "playground");
fs.rmSync(targetDir, { recursive: true, force: true });
fs.mkdirSync(targetDir, { recursive: true });
fs.cpSync(sourceDir, targetDir, { recursive: true });

fs.writeFileSync(
  path.join(targetDir, "README.md"),
  [
    "# playground（生成产物，勿手改）",
    "",
    "本目录由 `pnpm playground:publish` 从 `packages/demo` 的 H5 构建产物生成，Docs workflow 会把它合入文档站 `/kite-ui/playground/`。",
    "",
    `- 源提交：${sourceCommit}（${sourceBranch}）`,
    `- 发布分支：${branch}`,
    "",
  ].join("\n"),
);
fs.writeFileSync(
  path.join(targetDir, "playground.json"),
  `${JSON.stringify({ sourceCommit, sourceBranch, publishedAt: new Date().toISOString() }, null, 2)}\n`,
);

git(["add", "-A"], worktreeDir);
const status = git(["status", "--porcelain"], worktreeDir).stdout.trim();
if (!status) {
  console.log("[playground] 产物与 docs-preview 分支现有内容一致，无需提交。");
  git(["worktree", "remove", "--force", worktreeDir], root, true);
  process.exit(0);
}

const message = opt("--message", `chore(playground): publish H5 build from ${sourceCommit}`);
git(
  ["-c", "user.name=kite-ui", "-c", "user.email=dev@kite-ui.local", "commit", "-m", message],
  worktreeDir,
);
const commit = git(["rev-parse", "--short", "HEAD"], worktreeDir).stdout.trim();
console.log(`[playground] 已提交到本地分支 ${branch}：${commit}`);

if (!noPush) {
  let push = git(["push", "origin", `HEAD:refs/heads/${branch}`], worktreeDir, true);
  if (push.status !== 0) {
    console.warn(
      "[playground] 普通推送失败，尝试 --force-with-lease（仅限产物分支 docs-preview）。",
    );
    push = git(
      ["push", "--force-with-lease", "origin", `HEAD:refs/heads/${branch}`],
      worktreeDir,
      true,
    );
  }
  if (push.status !== 0) {
    console.error(`[playground] 推送失败，请检查 GitHub 凭据：\n${push.stderr || push.stdout}`);
    console.error(`[playground] 产物保留在 ${worktreeDir}`);
    process.exit(1);
  }
  console.log(
    `[playground] 已推送 ${branch}；Docs workflow 推送后会自动把产物合入 /kite-ui/playground/。`,
  );
} else {
  console.log("[playground] --no-push：未推送。");
}

git(["worktree", "remove", "--force", worktreeDir], root, true);
git(["worktree", "prune"], root, true);
