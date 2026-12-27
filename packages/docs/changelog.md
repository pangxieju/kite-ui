# 更新日志

本页同步仓库根目录 `CHANGELOG.md` 的重要变更。后续版本号与条目由 [Changesets](https://github.com/changesets/changesets) 在发布时维护；完整历史请查看 [GitHub Releases](https://github.com/pangxieju/kite-ui/releases) 或仓库 `CHANGELOG.md`。

## 0.1.0（基座 + 首期 20 个组件） {#v010}

### 组件与基座 {#v010-components}

- P0 基座：设计 token 真源 `theme/tokens.json`，生成 `theme/vars.scss`、`theme/tokens.ts`（`KT_TOKENS_LIGHT` / `KT_TOKENS_DARK` / `ktThemeStyle`）与文档站 `kt-tokens.css`。
- `<kt-config-provider>` 统一主题（`light | dark | auto`）、`theme-vars`、`locale` 与 `z-index-base`。
- 图标集 `@kite-ui/icons` + 内置图标字体加载 `loadKtIconFont()`；国际化内置 `zh-CN` / `en-US`。
- 首期 20 个组件全部实现：阶段 A `kt-button`、`kt-cell` / `kt-cell-group`、`kt-icon`、`kt-popup`、`kt-toast`、`kt-dialog`（含 `showToast` / `showDialog` / `showConfirmDialog` 等命令式 API）；阶段 B `kt-row` / `kt-col`、`kt-space`、`kt-text`、`kt-divider`、`kt-tag`、`kt-badge`、`kt-image`、`kt-empty`；阶段 C `kt-grid` / `kt-grid-item`、`kt-collapse` / `kt-collapse-item`、`kt-sticky`、`kt-navbar`、`kt-tabs` / `kt-tab`、`kt-tabbar` / `kt-tabbar-item`。
- `kt-empty` 默认自绘插画 160×160（light/dark 两套，按解析后的主题切图，不用 CSS filter），不使用 Vant 空态图。
- 状态：代码已实现并通过 `pnpm check:components` 静态检查（81 源文件 0 错），demo 微信小程序编译通过；五端真机验收进行中，统一口径 **代码已实现，待真机验收（文档核实 · 真机待测）**，不得写“已通过”。与 Vant 4 的 11 条首期 API 取舍见 `packages/components/README.md`。
- HBuilderX 基线统一为 **>= 5.33（蒸汽模式）**；低于 5.33（含 5.26）不在支持范围（`kt-space` CSS `gap` 在 App 端需 5.33+）。

### 分发与工程 {#v010-engineering}

- 真源 `packages/components/uni_modules/kite-ui`；`pnpm sync:demo` 幂等同步到 `packages/demo/uni_modules/kite-ui`（gitignore）。
- `@kite-ui/uni` npm 为**实验性次要分发**：`files` 直接打包 `uni_modules/kite-ui` 与 `README.md`（`LICENSE` 自动包含），不再生成 `dist-npm` 镜像；uni-app X 中 npm 内 `.vue`/`.uvue` 编译尚未实测，推荐 uni_modules 接入。
- `pnpm build:npm` 校验包清单必需文件并执行 `npm pack --dry-run`。
- 文档站（VitePress 中文为主 + `/en/` 两个英文页标注 partial、逐组件 20 页、本地搜索、组件卡片网格）、协作模板（Issue/PR/标签）、Changesets、GitHub Actions（`lint.yml`、`docs.yml`、`release.yml`）与架构/验收文档。
- demo 工程：20 组件演示（共享 `demo-page` / `demo-block` / `compat-block` 组件与模块级 `demo-settings`，跨页保持主题与语言）。
