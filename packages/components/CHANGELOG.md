# @kite-ui/uni

## 0.2.0

### Minor Changes

- 95628ae: feat(components): add five business components — kt-area (province/city/district picker), kt-contact-card, kt-coupon, kt-address-edit, kt-address-list — with built-in i18n keys (39 locale packs), demo page, docs pages and compatibility entries.

## 0.1.0

### Minor Changes

- 首个预发布 v0.1.0：uni-app X 移动端 UI 组件库

  - **20 个首期组件**：Button、Cell / CellGroup、Icon、Popup、Toast、Dialog、Row / Col、Space、Text、Divider、Tag、Badge、Image、Empty、Grid / GridItem、Collapse / CollapseItem、Sticky、NavBar、Tabs / Tab、Tabbar / TabbarItem
  - **P0 基座**：设计 token 真源 `theme/tokens.json`（`--kt-*` 亮/暗双套）与生成产物、`kt-config-provider`（主题 / locale / theme-vars）、内置图标字体（30 图标，`loadKtIconFont()`）、国际化 `zh-CN` / `en-US`
  - **Vant 4 风格文档站**：20 个组件独立页（代码演示 + API 表 + 五端兼容性）、组件卡片总览、本地搜索、在线预览 `<KtDemo>`（H5 playground，未发布时优雅降级）
  - **工程**：唯一真源 `packages/components/uni_modules/kite-ui`；`pnpm sync:demo`、`pnpm build:npm`、`pnpm tokens:build`、`check:components` 静态检查 0 错
  - **兼容性**：五端（Android / iOS / HarmonyOS next / Web H5 / 微信小程序）代码已实现，真机验收进行中；基线 HBuilderX >= 5.33（蒸汽模式）
  - 范围说明：本版本为 v1 单语最小可发布，不含双语 / 39 语言包 / 手机模拟器 v2（延后）
