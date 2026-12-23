---
layout: doc
pageClass: kt-home-doc
aside: false
outline: false
prev: false
next: false
editLink: false
lastUpdated: false
hero:
  name: Kite UI
  text: uni-app X 组件库
  tagline: Vant 4 设计语言 · 五端兼容 · UTS 强类型
  image:
    src: /logo/logo-mark.svg
    alt: Kite UI
    width: 72
    height: 72
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 浏览组件
      link: /components/
    - theme: alt
      text: 兼容性表格
      link: /compatibility
features:
  - title: 五端覆盖
    details: 一套 UTS/Vue 代码面向 Android、iOS、HarmonyOS next、Web/H5 与微信小程序，逐组件声明兼容级别。
  - title: 对齐 Vant 4
    details: 组件命名、Props/Events/Slots 与视觉 token 对齐 Vant 4 设计体系，迁移成本低。
  - title: 强类型 UTS
    details: 组件以 UTS 实现，提供类型产物与编辑器诊断，降低跨端运行时差异带来的隐患。
  - title: 30 个组件文档页
    details: 30 个组件均已实现，每个组件页含代码演示、API、样式变量与五端兼容性。
  - title: 内置 39 个语言包
    details: Locale.use / add 切换，按语言单独引入，默认仅打包 zh-CN。
  - title: 开源协作
    details: MIT 许可，issues 驱动缺陷与需求，Changesets 管理语义化版本与变更日志。
---

<KtHomeIntro />

## 项目定位 {#overview}

Kite UI 是面向 <span class="kt-nowrap">uni-app X</span> 的移动端 UI 组件库。它为使用 <span class="kt-nowrap">uni-app X</span> 的团队与个人开发者提供一套 **Vant 4 风格**、**类型友好**、**五端兼容性可查** 的组件与设计 token。

> 当前状态：首期 **30 个组件** 代码已全部实现，通过 `pnpm check:components` 静态检查，demo 微信小程序编译已通过；**Web/H5 已按构建 `7efd8ea`（2026-12-23）完成抽验并签收（已验收 A；Space 为 B），Android / iOS / 鸿蒙 next / 微信小程序仍待真机实测**。全站统一口径：**代码已实现，待真机验收（文档核实 · 真机待测）**，状态与待测项唯一来源是 `packages/components/COMPATIBILITY.md`。

## 特性 {#features}

- **一套代码，五端运行**：Android / iOS / HarmonyOS next / Web(H5) / 微信小程序，逐组件在兼容性表登记状态。
- **对齐 Vant 4**：组件标签、API、CSS 变量与视觉 token 命名一致，便于从 Vant 迁移。
- **强类型 UTS**：类型产物与编辑器诊断，降低跨端运行时差异。
- **多语言**：内置 39 个语言包，`Locale.use/add` 动态切换，默认仅打包 zh-CN。

## 快速开始 {#quick-start}

```bash
# 拷贝 uni_modules 后开启 easycom
# pages.json -> "easycom": { "autoscan": true }
```

```vue
<template>
  <kt-config-provider theme="auto" locale="zh-CN">
    <kt-button type="primary">主要按钮</kt-button>
  </kt-config-provider>
</template>
```

完整步骤见 [快速开始](/guide/getting-started) 与 [进阶用法](/guide/advanced)。

## 维护状态 {#status}

| 项       | 值                                            |
| -------- | --------------------------------------------- |
| 当前版本 | `v0.1.0`                                      |
| 状态     | 代码已实现，待真机验收（文档核实 · 真机待测） |
| 组件数   | 30 个组件                                     |
| 文档语言 | 简体中文 / English                            |
| 语言包   | 39 个（与 Vant 4 对齐）                       |
| 许可     | MIT                                           |

## 五端支持 {#platforms}

| 平台           | 说明                                                                  |
| -------------- | --------------------------------------------------------------------- |
| Android        | App 端原生渲染，ucss 为 CSS 子集，默认 flex 布局                      |
| iOS            | App 端原生渲染，与 Android 共用组件实现                               |
| HarmonyOS next | 独立平台专题，部分组件/API 尚在官方对齐中，以兼容性表格为准           |
| Web / H5       | 浏览器渲染，文档站演示与 H5 验收                                      |
| 微信小程序     | 平台自 HBuilderX 4.41+ 支持，Kite UI 基线 >= 5.33；Skyline 为实验特性 |

## 链接 {#links}

- [快速开始](/guide/getting-started)
- [组件总览](/components/)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- [兼容性表格](/compatibility) · [与 Vant 4 的 API 差异](/guide/api-differences)
- [设计资源](/guide/design-resources) · [贡献指南](/guide/contributing)
- [GitHub 仓库](https://github.com/pangxieju/kite-ui) · [Issues](https://github.com/pangxieju/kite-ui/issues)

## 协议 {#license}

Kite UI 以 [MIT 许可](https://github.com/pangxieju/kite-ui/blob/main/LICENSE) 开源。
