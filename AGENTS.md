# AGENTS.md

Kite UI：面向 uni-app X 的移动端 UI 组件库（Vant 4 设计语言、五端覆盖）。pnpm monorepo，Node ≥22，包管理器锁定 `pnpm@10.4.0`。组件用 `.uvue` + TS（uts）编写，基线 **HBuilderX ≥ 5.33（蒸汽模式/Vapor）**。

## 目录结构

- `packages/components/` — 组件真源 `@kite-ui/uni`，唯一真源目录 `uni_modules/kite-ui/`（36 个 `kt-*` 组件 + composables + locale + theme）。
- `packages/demo/` — HBuilderX uni-app X demo 工程；`uni_modules/` 与 `manifest.json` 部分内容由脚本生成，不手改。
- `packages/docs/` — VitePress 文档站（zh/en 双语）；组件页由脚本生成，不手改。
- `packages/icons/` — `@kite-ui/icons`，30 个首期图标 + 图标字体构建（`pnpm --filter @kite-ui/icons build`）。
- `scripts/` — `sync-demo.mjs` / `build-tokens.mjs` / `build-demo.mjs` / `publish-playground.mjs` / `build-npm.mjs` / `publish-if-token.mjs`。
- `docs/architecture/` — 分支与发布、CI、h5-playground 等工程规范；`docs/qa/` 为测试计划与用例。
- `.agents/skills/` — 本地 agent skills（uniapp-x-dev / vant-component-style / vant-docs-style），写组件、调视觉、改文档站前先读对应 skill。

## 分支模型（git-flow）

- `master`：稳定/发布分支，受保护；`docs.yml`（GitHub Pages 部署）与 `release.yml`（Changesets Version PR / npm publish）监听它。
- `develop`：集成分支；`feature/<scope>`、`fix/<scope>`、`docs/<scope>`、`ci/<scope>`、`chore/<scope>` 从 develop 切出，PR（Squash merge）合回 develop，验证后 develop → master。
- 紧急修复从 master 切 `hotfix/<scope>`，同时合回 master 与 develop。
- 提交标题遵循 Conventional Commits：`<type>(<scope>)?: <subject>`（feat/fix/docs/refactor/chore/ci/test/revert）。
- `docs-preview` 分支专用：只存 H5 playground 静态产物（`pnpm playground:publish` 写入），不做开发。
- 合并后删除远端分支；不向 master/develop 强推。

## 常用命令

```bash
# 静态检查（无需 HBuilderX）：SFC 解析编译 + TS 转译 + JSON 校验 + token 产物一致性
pnpm check:components

# 各类一致性检查
pnpm check:locales        # 39 个语言包 key 对齐
pnpm check:demo:i18n      # demo 字典 parity / 禁止硬编码文案
pnpm check:docs:i18n      # 文档双语页配对
pnpm check:docs:link      # 链接/锚点/html-lang/版本号

pnpm lint                 # prettier --check + eslint
pnpm tokens:build         # tokens.json → vars.scss / tokens.ts / kt-tokens.css
pnpm sync:demo            # 真源组件 → demo 工程（幂等镜像）
pnpm docs:gen             # 生成 packages/docs/{components,en/components}/*.md
pnpm docs:dev             # 文档站本地开发
pnpm build:npm            # npm pack --dry-run 校验
```

CI（lint.yml）会重跑 `tokens:build` 与 `docs:gen` 并 `git diff --exit-code` 校验产物是否最新，所以改了真源必须重新生成并提交产物。

## 真源与生成物（不要反向手改）

| 真源（手改这里）                                                                        | 生成物（跑命令更新）                                                                                        |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `uni_modules/kite-ui/theme/tokens.json`（light/dark 两套 `--kt-*`）                     | `theme/vars.scss`、`theme/tokens.ts`、`packages/docs/.vitepress/theme/kt-tokens.css`（`pnpm tokens:build`） |
| `uni_modules/kite-ui/**`（组件本体）                                                    | `packages/demo/uni_modules/kite-ui`（`pnpm sync:demo`，已 gitignore）                                       |
| `packages/docs/.vitepress/component-data.mjs`、`demo-data.mjs`、`i18n-*.mjs` 与生成模板 | `packages/docs/components/*.md`、`packages/docs/en/components/*.md`（`pnpm docs:gen`）                      |
| `packages/icons/src` + `icons.json`                                                     | `packages/icons/dist`（icons build）                                                                        |

改 API/文案/示例的路径永远是：改真源数据 → 跑生成命令 → 提交两边。

## 架构边界

- 组件互相之间不 import 对方实现，公共逻辑进 `uni_modules/kite-ui/composables/`；函数式 API（`showToast`/`showDialog`/`showNotify`）与组件共用 composables。
- 主题统一走 `kt-config-provider`（theme / theme-vars / locale / z-index-base），组件样式只引用 `--kt-*` 变量，不写死颜色。
- 国际化：默认 zh-CN/en-US 全量，其余 37 个语言包按 Vant 官方翻译对齐；新增文案 key 必须先补 `i18n-api.mjs` / `i18n-en.mjs` 并过 `check:locales`。
- 兼容性标注：每组件五端支持情况（A/B/C 级口径）写在 `COMPATIBILITY.md` 与文档组件页，不做未标注的假支持；未真机验收的写「代码已实现，待真机验收」。
- demo 页面在 `packages/demo/pages/<组件>/`，文案全部走 `common/demo-i18n.ts` 字典，禁止硬编码。

## 已知坑

- 本机无 `gh` CLI；操作 GitHub 用 `git credential fill` 取 token + REST API（PR 合并、改默认分支、分支保护都这么做过）。
- HBuilderX 会在本地改 `packages/demo/manifest.json`（appid、缩进、`vapor-render-target`）；这是本地漂移，别提交，`git checkout --` 还原。
- `check:components` 依赖本机 HBuilderX 安装里的 `@vue/compiler-sfc`/`esbuild`（可用 `HBUILDERX_HOME` 覆盖路径）。
- Orca worktree（`C:/Users/gtr7/orca/workspaces/kite-ui/*`）可能残留 node/vitepress/chrome 进程锁目录，删 worktree 前先杀进程。
- `.agents/` 是未跟踪的本地 skills 目录，不提交。
- 历史 PR 全部 Squash merge，`git cherry`/commit-message 匹配判断"是否已合并"不可靠；以 GitHub PR 记录 + 内容 diff 为准。
