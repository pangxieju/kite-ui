# Changelog

本文件记录 Kite UI 的重要变更。版本号与条目由 [Changesets](https://github.com/changesets/changesets) 维护；发布流程与版本约定见 [docs/architecture/branching-and-release.md](./docs/architecture/branching-and-release.md)。

## 0.1.0

首个预发布：uni-app X 移动端 UI 组件库（`@kite-ui/uni` / `@kite-ui/icons`）。

### 组件与基座

- **20 个首期组件**：Button、Cell / CellGroup、Icon、Popup、Toast、Dialog、Row / Col、Space、Text、Divider、Tag、Badge、Image、Empty、Grid / GridItem、Collapse / CollapseItem、Sticky、NavBar、Tabs / Tab、Tabbar / TabbarItem。
- **P0 基座**：设计 token 真源 `theme/tokens.json`（`--kt-*` 亮/暗双套）与生成产物 `theme/vars.scss`、`theme/tokens.ts`（`KT_TOKENS_LIGHT` / `KT_TOKENS_DARK` / `ktThemeStyle`）、文档站 `kt-tokens.css`。
- `<kt-config-provider>`：统一主题（`theme="light | dark | auto"`）、`theme-vars`、`locale` 与 `z-index-base`。
- 图标：`@kite-ui/icons` 30 个首期图标与内置图标字体（`theme/icon-font.ts` 的 `loadKtIconFont()`），支持任意着色与图片回退。
- 国际化：内置 `zh-CN` / `en-US`，`ktTranslate` / `useKtLocale`；函数式 `showToast` / `showDialog` / `showConfirmDialog` 等。
- 兼容性：五端（Android / iOS / HarmonyOS next / Web H5 / 微信小程序）代码已实现，真机验收进行中；兼容性状态统一「代码已实现，待真机验收（文档核实 · 真机待测）」。
- HBuilderX 基线 **>= 5.33（蒸汽模式）**；`kt-space` 的 CSS `gap` 在 App 端需 5.33+。
- 与 Vant 4 的 11 条首期 API 取舍见 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」。

### 文档站与在线预览

- Vant 4 风格文档站：20 个组件独立页（代码演示 / Props / Events / Slots / 方法 / CSS 变量 / 五端兼容性 / API 差异链接）、按分组逐组件侧栏、组件卡片总览、本地搜索、logo 与 favicon。
- `<KtDemo>` 在线预览：H5 playground（`/kite-ui/playground/`），未发布时优雅降级占位；支持 `embed=1&block=<id>&theme=<light|dark>&locale=<zh-CN|en-US>`，随文档亮/暗与语言同步重载。

### 分发与工程

- 唯一真源 `packages/components/uni_modules/kite-ui`；`packages/demo` 由 `pnpm sync:demo` 同步（gitignore）。
- `@kite-ui/uni` 为**实验性次要分发**：`files` 直接打包 `uni_modules/kite-ui` 与 `README.md`（含 `LICENSE`）；npm 依赖内 `.uvue` 编译尚未实测，推荐 uni_modules 接入。
- 工具：pnpm workspace、Prettier、ESLint、Changesets；脚本 `sync-demo.mjs` / `build-npm.mjs` / `build-tokens.mjs` / `publish-playground.mjs` / `publish-if-token.mjs`；GitHub Actions `lint.yml` / `docs.yml` / `release.yml`。
- 静态检查：`pnpm check:components`（84 源文件 0 错）、`pnpm build:npm`、`pnpm lint`、`pnpm --filter @kite-ui/docs build` 均通过。

### 范围说明

- 本版本为 **v1 单语最小可发布**；不含 PR#26 的双语 / 39 语言包 / 手机模拟器 v2（延后）。

## 0.0.0

- 仓库骨架初始化：monorepo 配置、文档站骨架、协作模板、CI 与脚本占位。
