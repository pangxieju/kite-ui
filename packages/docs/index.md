---
layout: home
hero:
  name: Kite UI
  text: 面向 uni-app X 的移动端 UI 组件库
  tagline: Vant 4 设计语言 · 强类型 UTS · 五端兼容性声明 · 文档与真机 demo 同源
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
  - title: 首期 20 个基础组件
    details: 按阶段交付 Button、Cell、Icon、Popup、Toast、Dialog 等 20 个核心组件（`kt-*` 前缀）。
  - title: 真源单一
    details: 唯一真源是 uni_modules/kite-ui，demo 同步与 npm 产物均由脚本从同一份源码派生。
  - title: 开源协作
    details: MIT 许可，issues 驱动缺陷与需求，Changesets 管理语义化版本与变更日志。
---

## 项目定位

Kite UI 是面向 [uni-app X](https://doc.dcloud.net.cn/uni-app-x/) 的移动端 UI 组件库。它希望为使用 uni-app X 的团队与个人开发者提供一套 **Vant 4 风格**、**类型友好**、**五端兼容性可查** 的组件与设计 token。

> 当前状态：P0 基座（token / ConfigProvider / 图标 / 国际化）与阶段 A 6 个组件（Button、Cell/CellGroup、Icon、Popup、Toast、Dialog）已在 `packages/components/uni_modules/kite-ui` 实现，仅完成静态检查，**尚未真机验证**，统一标记「待真机验证（代码已实现）」，不得写“已通过”；阶段 B/C 共 14 个组件仍在规划中。组件页面与兼容性矩阵中的信息以实际验收与发布为准。

## 快速链接

- [快速开始](/guide/getting-started)：环境要求、easycom 配置与第一个组件示例。
- [主题定制](/guide/theming)：`--kt-*` CSS 变量、`tokens.json` 与 `pnpm tokens:build`。
- [兼容性表格](/compatibility)：五端验收口径 A/B/C 级与首期 20 个组件兼容性矩阵。
- [贡献指南](/guide/contributing)：分支、提交、Issue / PR 与五端验收流程。

## 五端支持

| 平台           | 说明                                                                  |
| -------------- | --------------------------------------------------------------------- |
| Android        | App 端原生渲染，ucss 为 CSS 子集，默认 flex 布局                      |
| iOS            | App 端原生渲染，与 Android 共用组件实现                               |
| HarmonyOS next | 独立平台专题，部分组件/API 尚在官方对齐中，以兼容性表格为准           |
| Web / H5       | 浏览器渲染，文档站演示与 H5 验收                                      |
| 微信小程序     | 平台自 HBuilderX 4.41+ 支持，Kite UI 基线 >= 5.33；Skyline 为实验特性 |

## 协议

Kite UI 以 [MIT 许可](https://github.com/pangxieju/kite-ui/blob/main/LICENSE) 开源。
