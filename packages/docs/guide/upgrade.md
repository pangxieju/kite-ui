# 版本与升级

本页说明 Kite UI 与 Vant 4 的版本对应关系，以及从 Vant 2 / Vant 3 迁移到 Kite UI 的注意点。Kite UI 当前版本为 `v0.1.0`，自首个版本起即对齐 **Vant 4** 的设计语言与命名，因此不存在 Kite 自身的「v2 → v3 → v4」历史包袱；下方「4.0 更新介绍 / 从 v2 升级 / 从 v3 升级」对照的是 **Vant 生态**的版本节点，便于从 Vant 老项目迁移的团队对照阅读。

## 4.0 更新介绍 {#whats-new}

Vant 4 是 Kite UI 的设计基线，主要变化与 Kite 的对应关系：

- **组件命名与结构**：Kite 组件以 `kt-` 前缀提供（如 `<kt-button>`），Props / Events / Slots 名称对齐 Vant 4；差异清单见 [与 Vant 4 的 API 差异](/guide/api-differences)。
- **样式变量**：采用 `--kt-*` CSS 变量体系（与 Vant 4 的 `--van-*` 一一对应），支持运行时主题与暗黑模式，详见 [主题定制](/guide/theming) 与 [暗黑模式](/guide/dark-mode)。
- **函数式组件**：`showToast` / `showNotify` / `showDialog` 等命令式 API 与 Vant 4 保持一致。
- **多语言**：内置 39 个语言包，基于 `Locale` 动态切换，详见 [国际化](/guide/i18n)。

## 从 v2 升级 {#from-v2}

Vant 2 基于 Vue 2；迁移到 Kite UI（Vue 3 + Vant 4 风格）时主要关注：

- **框架基线**：改用 Vue 3 组合式 API 与 `<script setup>`；Kite 组件通过 easycom 自动注册，无需逐个 import。
- **组件标签**：`van-*` → `kt-*`，并按 [与 Vant 4 的 API 差异](/guide/api-differences) 调整已重命名或移除的 Props / Events。
- **样式**：`--van-*` 主题变量更名为 `--kt-*`，主题定制方式见 [主题定制](/guide/theming)。
- **验收**：五端能力与差异以 [兼容性表格](/compatibility) 为准。

## 从 v3 升级 {#from-v3}

Vant 3 基于 Vue 3，迁移到 Kite UI 的改动小于 v2：

- **标签与命名**：`van-*` → `kt-*`；大部分 Props / Events 与 Vant 3 相同，重命名项见 [与 Vant 4 的 API 差异](/guide/api-differences)。
- **样式变量**：由 `--van-*` 切换到 `--kt-*`；暗黑模式改为 `html.dark` 加变量覆盖，见 [暗黑模式](/guide/dark-mode)。
- **命令式调用**：`Toast` / `Dialog` 等改为 `showToast` / `showDialog` 等独立函数，与 Vant 4 一致。
- **跨端**：uni-app X 采用 UTS 实现，App 端使用 ucss（CSS 子集），部分 Web 专属样式不生效，详见 [五端兼容性](/compatibility)。

## Kite 版本策略 {#versioning}

- Kite UI 遵循语义化版本（SemVer），使用 Changesets 管理变更日志，历史见 [更新日志](/changelog)。
- 由于 Kite 自 `v0.x` 起步并直接对齐 Vant 4，暂不提供 Kite 自身的 v2 / v3 迁移手册；如你的项目来自 Vant 2 / Vant 3，请参考上两节。
- 与 Vant 的具体 API 差异以 [与 Vant 4 的 API 差异](/guide/api-differences) 与 [兼容性表格](/compatibility) 为唯一来源。
