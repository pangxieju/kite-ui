# Kite UI

**面向 [uni-app X](https://doc.dcloud.net.cn/uni-app-x/) 的移动端 UI 组件库**：Vant 4 设计语言、强类型 UTS、五端兼容性声明、文档与真机 demo 同源。

[English](./README.en-US.md) · [文档站](https://kite-ui.github.io/kite-ui/) · [贡献指南](./CONTRIBUTING.md) · [MIT 许可](./LICENSE)

[![License: MIT](https://img.shields.io/badge/license-MIT-07c160.svg)](./LICENSE)
[![uni-app X](https://img.shields.io/badge/uni--app%20X-HBuilderX%205.x-1989fa.svg)](https://doc.dcloud.net.cn/uni-app-x/)
[![pnpm](https://img.shields.io/badge/pnpm-10.4.0-f69220.svg)](https://pnpm.io/)
[![Android](https://img.shields.io/badge/Android-3ddc84?logo=android&logoColor=white)](#五端支持)
[![iOS](https://img.shields.io/badge/iOS-000000?logo=apple&logoColor=white)](#五端支持)
[![HarmonyOS next](https://img.shields.io/badge/HarmonyOS%20next-0a59f7)](#五端支持)
[![Web H5](https://img.shields.io/badge/Web%20%2F%20H5-e34f26?logo=html5&logoColor=white)](#五端支持)
[![WeChat Mini Program](https://img.shields.io/badge/微信小程序-07c160?logo=wechat&logoColor=white)](#五端支持)
[![npm](https://img.shields.io/badge/npm-@kite--ui%2Funi-cb3837?logo=npm&logoColor=white)](https://www.npmjs.com/package/@kite-ui/uni)

> **状态说明**：仓库处于骨架阶段。文档站、协作模板、CI、同步与 token 脚本已就绪；首期 20 个组件（`kt-*`）正在 `packages/components/uni_modules/kite-ui` 中实现，组件页与兼容性表格当前为规划占位。

## 定位

- **一套代码，五端覆盖**：面向 Android、iOS、HarmonyOS next、Web/H5 与微信小程序。
- **对齐 Vant 4**：组件命名、Props/Events/Slots 与视觉 token 对齐 Vant 4，迁移成本低。
- **强类型 UTS**：组件以 UTS 实现，API 清晰，尽量避免跨端运行时差异。
- **兼容性可查**：每个组件声明五端支持情况与差异（A/B/C 级验收口径），不做未标注的假支持。
- **真源单一**：`uni_modules/kite-ui` 是唯一真源；demo 同步与 npm 产物均由脚本从同一份源码派生。

## 五端支持

| 平台           | 说明                                                                      |
| -------------- | ------------------------------------------------------------------------- |
| Android        | App 端原生渲染，ucss 为 CSS 子集，默认 flex 布局                          |
| iOS            | App 端原生渲染，与 Android 共用实现                                       |
| HarmonyOS next | 独立平台专题，部分 API 尚在官方对齐中，以兼容性表格为准                   |
| Web / H5       | 浏览器渲染，文档站与 demo 均可验证                                        |
| 微信小程序     | uni-app X 自 **HBuilderX 4.41+** 支持；Skyline 为实验特性，不依赖同步 DOM |

已知风险与验收口径见 [兼容性文档](./docs/architecture/compatibility.md) 与 [五端验收清单](./docs/compatibility/acceptance.md)。

## 快速开始

### 环境要求

- **HBuilderX 5.x**（含 uni-app X 编译器）
- 微信小程序端需 HBuilderX **4.41+**
- Node.js **>= 22** 与 pnpm 10.4.0（仅 monorepo 工具链、文档站与脚本使用）

### 接入组件（uni_modules，推荐）

1. 将 `packages/components/uni_modules/kite-ui` 复制到你的 uni-app X 工程 `uni_modules/` 下。
2. 在 `pages.json` 开启 easycom：

```json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^kt-(.*)": "@/uni_modules/kite-ui/components/kt-$1/kt-$1.uvue"
    }
  }
}
```

3. 直接使用 `kt-` 前缀组件：

```vue
<template>
  <view class="page">
    <kt-cell-group>
      <kt-cell title="用户名" value="Kite" />
    </kt-cell-group>
    <kt-button type="primary" @click="onClick">主要按钮</kt-button>
  </view>
</template>

<script setup lang="uts">
const onClick = () => {
  // 处理点击
};
</script>
```

> npm 包 `@kite-ui/uni` 为实验性次要分发形态（`pnpm build:npm` 从真源生成）。在 `.uvue` 的 npm 编译行为验证通过前，请优先使用 uni_modules。

详细步骤、主题定制、暗黑模式与国际化见 [文档站](https://kite-ui.github.io/kite-ui/) 或 `packages/docs/`。

## 仓库导航

| 路径                                      | 说明                                                                         |
| ----------------------------------------- | ---------------------------------------------------------------------------- |
| `packages/components/uni_modules/kite-ui` | 组件唯一真源（`kt-*` 组件、theme、locale、类型）                             |
| `packages/icons`                          | 图标集（`@kite-ui/icons`，规划中）                                           |
| `packages/demo`                           | HBuilderX uni-app X 演示工程；`uni_modules/kite-ui` 由同步脚本生成           |
| `packages/docs`                           | VitePress 文档站（中文为主，`/en/` 英文占位）                                |
| `scripts/`                                | `sync-demo.mjs`、`build-npm.mjs`、`build-tokens.mjs`、`publish-if-token.mjs` |
| `docs/architecture/`                      | 架构规格、CI 实测结论、分支与发布、兼容性口径                                |
| `docs/compatibility/`                     | 五端人工验收清单                                                             |
| `.github/`                                | Issue / PR 模板、标签、Actions workflows                                     |
| `.changeset/`                             | Changesets 配置与说明                                                        |

## 开发常用命令

```bash
pnpm install          # 安装依赖（Node >= 22，pnpm 10.4.0）
pnpm docs:dev         # 本地预览文档站
pnpm docs:build       # 构建文档站（prebuild 会尝试生成 token 样式）
pnpm format:check     # Prettier 格式检查
pnpm lint             # Prettier + ESLint
pnpm sync:demo        # 同步 uni_modules/kite-ui -> packages/demo（真源缺失时安全跳过）
pnpm build:npm        # 生成 npm 包产物到 packages/components/dist-npm（真源缺失时安全跳过）
pnpm tokens:build     # tokens.json -> theme/vars.scss + docs kt-tokens.css（真源缺失时安全跳过）
pnpm changeset        # 添加变更记录
```

CI 实测结论（哪些能自动跑、哪些必须本地 HBuilderX）见 [`docs/architecture/ci.md`](./docs/architecture/ci.md)。

## 贡献

欢迎参与贡献！请先阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)（[English](./CONTRIBUTING.en-US.md)）：

- 分支：`main`（受保护）+ `feature/*`、`fix/*`、`docs/*`、`ci/*`。
- 提交：Conventional Commits；用户可见变更需 Changesets。
- 缺陷与需求走 GitHub Issues；提问可先到 Discussions。
- 组件变更需完成五端真机验收并登记兼容性表格。

## 许可

Kite UI 以 [MIT 许可](./LICENSE) 开源，Copyright (c) 2026 Kite UI contributors。
