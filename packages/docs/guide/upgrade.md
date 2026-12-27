# 版本与升级

本页说明 Kite UI 的版本演进与升级注意点。Kite UI 当前版本为 `v0.1.0`，起步即采用移动端组件库通用的设计语言与命名约定，不存在 Kite 自身的「v2 → v3 → v4」历史包袱；下方「4.0 更新介绍 / 从 v2 升级 / 从 v3 升级」按业界常见版本节点组织，便于从其它组件库迁移的团队对照阅读。

## 4.0 更新介绍 {#whats-new}

Kite UI 的设计基线与主要约定如下：

- **组件命名与结构**：Kite 组件以 `kt-` 前缀提供（如 `<kt-button>`），Props / Events / Slots 遵循统一命名约定；差异清单见 [API 差异说明](/guide/api-differences)。
- **样式变量**：采用 `--kt-*` CSS 变量体系，支持运行时主题与暗黑模式，详见 [主题定制](/guide/theming) 与 [暗黑模式](/guide/dark-mode)。
- **函数式组件**：`showToast` / `showNotify` / `showDialog` 等命令式 API 开箱即用。
- **多语言**：内置 39 个语言包，基于 `Locale` 动态切换，详见 [国际化](/guide/i18n)。

## 从 v2 升级 {#from-v2}

Vue 2 体系的项目迁移到 Kite UI（Vue 3）时主要关注：

- **框架基线**：改用 Vue 3 组合式 API 与 `<script setup>`；Kite 组件通过 easycom 自动注册，无需逐个 import。
- **组件标签**：原库标签统一替换为 `kt-*`，并按 [API 差异说明](/guide/api-differences) 调整重命名或移除的 Props / Events。
- **样式**：主题变量统一迁移为 `--kt-*` 前缀，主题定制方式见 [主题定制](/guide/theming)。
- **验收**：五端能力与差异以 [兼容性表格](/compatibility) 为准。

## 从 v3 升级 {#from-v3}

Vue 3 体系的组件库迁移到 Kite UI 的改动小于 v2：

- **标签与命名**：标签统一替换为 `kt-*`；重命名项见 [API 差异说明](/guide/api-differences)。
- **样式变量**：统一切换到 `--kt-*` 前缀；暗黑模式使用 `html.dark` 加变量覆盖，见 [暗黑模式](/guide/dark-mode)。
- **命令式调用**：`Toast` / `Dialog` 等组件调用改为 `showToast` / `showDialog` 等独立函数。
- **跨端**：uni-app X 采用 UTS 实现，App 端使用 ucss（CSS 子集），部分 Web 专属样式不生效，详见 [五端兼容性](/compatibility)。

## Kite 版本策略 {#versioning}

- Kite UI 遵循语义化版本（SemVer），使用 Changesets 管理变更日志，历史见 [更新日志](/changelog)。
- Kite 自 `v0.x` 起步，暂不提供 Kite 自身的 v2 / v3 迁移手册；从其它组件库迁移请参考上两节。
- 具体 API 差异以 [API 差异说明](/guide/api-differences) 与 [兼容性表格](/compatibility) 为唯一来源。
