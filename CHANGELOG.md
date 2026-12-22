# Changelog

本文件记录 Kite UI 的重要变更。版本号与后续条目由 [Changesets](https://github.com/changesets/changesets) 维护；`0.1.0` 为骨架 + 阶段 A 初始版本。发布流程与版本约定见 [docs/architecture/branching-and-release.md](./docs/architecture/branching-and-release.md)。

## 0.1.0

### 组件与基座（`@kite-ui/uni` / `@kite-ui/icons`）

- P0 基座：设计 token 真源 `theme/tokens.json`，生成 `theme/vars.scss`、`theme/tokens.ts`（`KT_TOKENS_LIGHT` / `KT_TOKENS_DARK` / `ktThemeStyle`）与文档站 `kt-tokens.css`。
- `<kt-config-provider>`：统一主题（`theme="light | dark | auto"`）、`theme-vars`、`locale` 与 `z-index-base`。
- 图标：`@kite-ui/icons` 图标集与 `theme/icon-font.ts`（图标字体加载 `loadKtIconFont()`）。
- 国际化：内置 `zh-CN` / `en-US` 与 `ktTranslate` / `useKtLocale`。
- 阶段 A 6 个组件：`kt-button`、`kt-cell` / `kt-cell-group`、`kt-icon`、`kt-popup`、`kt-toast`、`kt-dialog`（含功能式 `showToast` / `showDialog` / `showConfirmDialog` 等）。
- 状态：仅完成静态检查；**五端真机尚未验证**，兼容性表统一标记「待真机验证（代码已实现）」（见 `docs/compatibility/acceptance.md`）。阶段 B/C 14 个组件规划中。
- HBuilderX 基线统一为 **>= 5.33（蒸汽模式）**；低于 5.33（含 5.26）不在支持范围（`kt-space` CSS `gap` 在 App 端需 5.33+）。

### 分发与工程

- 唯一真源 `packages/components/uni_modules/kite-ui`；`packages/demo` 通过 `pnpm sync:demo` 同步（生成目录 gitignore）。
- `@kite-ui/uni` npm 分包为**实验性次要分发**：`packages/components/package.json` 的 `files` 直接打包 `uni_modules/kite-ui` 与 `README.md`（含 `LICENSE`），不再生成 `dist-npm` 镜像。**uni-app X 中 npm 依赖内的 `.vue`/`.uvue` 编译尚未实测**，推荐 uni_modules 接入。
- `pnpm build:npm` 校验包清单必需文件并执行 `npm pack --dry-run`。
- 根配置：pnpm workspace（`packages/*`）、Prettier、ESLint、EditorConfig、Changesets；脚本 `sync-demo.mjs`、`build-npm.mjs`、`build-tokens.mjs`、`publish-if-token.mjs`。
- 文档站（VitePress）、Issue/PR 模板、标签体系、GitHub Actions（`lint.yml`、`docs.yml`、`release.yml`）与架构/验收文档。

## 0.0.0

- 仓库骨架初始化：monorepo 配置、文档站骨架、协作模板、CI 与脚本占位。
