---
layout: home
hero:
  name: Kite UI
  text: uni-app X 移动端组件库
  tagline: Vant 4 设计语言 · 五端兼容（Android / iOS / 鸿蒙 next / Web H5 / 微信小程序）· issues 驱动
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
    details: Button、Cell、Icon、Popup、Toast、Dialog、Row/Col、Space、Text、Divider、Tag、Badge、Image、Empty、Grid、Collapse、Sticky、NavBar、Tabs、Tabbar 全部已实现（kt- 前缀）。
  - title: 真源单一
    details: 唯一真源是 uni_modules/kite-ui，demo 同步与 npm 产物均由脚本从同一份源码派生。
  - title: 开源协作
    details: MIT 许可，issues 驱动缺陷与需求，Changesets 管理语义化版本与变更日志。
---

## 项目定位

Kite UI 是面向 [uni-app X](https://doc.dcloud.net.cn/uni-app-x/) 的移动端 UI 组件库。它希望为使用 uni-app X 的团队与个人开发者提供一套 **Vant 4 风格**、**类型友好**、**五端兼容性可查** 的组件与设计 token。

> 当前状态：首期 **20 个组件**（阶段 A 6 + 阶段 B 8 + 阶段 C 6）与 P0 基座（token / ConfigProvider / 图标 / 国际化）代码已全部实现，通过 `pnpm check:components` 静态检查（81 源文件 0 错），demo 微信小程序编译已通过；**五端真机验收进行中**。全站统一口径：**代码已实现，待真机验收（文档核实 · 真机待测）**，状态与待测项唯一来源是 `packages/components/COMPATIBILITY.md`。组件独立文档页已上线，真机截图与验收结果在验收后回填。

## 快速链接

- [快速开始](/guide/getting-started)：环境要求、easycom 配置与第一个组件示例。
- [主题定制](/guide/theming)：`--kt-*` CSS 变量、`tokens.json` 与 `pnpm tokens:build`。
- [兼容性表格](/compatibility)：五端验收口径 A/B/C 级与首期 20 个组件兼容性矩阵。
- [API 差异（与 Vant 4）](/guide/api-differences)：首期有意识取舍的唯一清单入口。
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
