# Kite UI

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/design/logo/logo-lockup-dark.svg" />
    <img src="docs/design/logo/logo-lockup-light.svg" alt="Kite UI" width="220" />
  </picture>
</p>

**面向 [uni-app X](https://doc.dcloud.net.cn/uni-app-x/) 的移动端 UI 组件库**：Vant 4 设计语言、强类型 UTS/TS、五端兼容性声明、文档与真机 demo 同源。

[English](./README.en-US.md) · [文档站](https://pangxieju.com/kite-ui/) · [贡献指南](./CONTRIBUTING.md) · [MIT 许可](./LICENSE)

[![License: MIT](https://img.shields.io/badge/license-MIT-07c160.svg)](./LICENSE)
[![uni-app X](https://img.shields.io/badge/uni--app%20X-HBuilderX%205.33%2B-1989fa.svg)](https://doc.dcloud.net.cn/uni-app-x/)
[![pnpm](https://img.shields.io/badge/pnpm-10.4.0-f69220.svg)](https://pnpm.io/)
[![Android](https://img.shields.io/badge/Android-3ddc84?logo=android&logoColor=white)](#五端支持)
[![iOS](https://img.shields.io/badge/iOS-000000?logo=apple&logoColor=white)](#五端支持)
[![HarmonyOS next](https://img.shields.io/badge/HarmonyOS%20next-0a59f7)](#五端支持)
[![Web H5](https://img.shields.io/badge/Web%20%2F%20H5-e34f26?logo=html5&logoColor=white)](#五端支持)
[![WeChat Mini Program](https://img.shields.io/badge/微信小程序-07c160?logo=wechat&logoColor=white)](#五端支持)
[![npm](https://img.shields.io/badge/npm-@kite--ui%2Funi-cb3837?logo=npm&logoColor=white)](https://www.npmjs.com/package/@kite-ui/uni)

> **状态说明**：**首期 20 个组件**（阶段 A 6 + 阶段 B 8 + 阶段 C 6）与 P0 基座（设计 token、ConfigProvider、图标字体、zh-CN/en-US 国际化）已全部实现于 `packages/components/uni_modules/kite-ui`，通过静态检查（`pnpm check:components` 0 错）；**五端真机验收进行中**，兼容性表统一标记为「代码已实现，待真机验收（文档核实 · 真机待测）」（本地 HBuilderX 见 `docs/compatibility/acceptance.md`）。文档站（Vant 4 结构、20 个组件页、在线预览）、协作模板、CI 与 token/同步脚本均已就绪。

## 定位

- **一套代码，五端覆盖**：面向 Android、iOS、HarmonyOS next、Web/H5 与微信小程序。
- **对齐 Vant 4**：组件命名、Props/Events/Slots 与视觉 token 对齐 Vant 4，迁移成本低。
- **类型友好**：组件以 uni-app X 的 `.uvue` + TypeScript 风格实现，提供 `types.ts` 与 `tokens.ts`（`ktThemeStyle`）。
- **兼容性可查**：每个组件声明五端支持情况与差异（A/B/C 级验收口径），不做未标注的假支持。
- **真源单一**：`packages/components/uni_modules/kite-ui` 是唯一真源；demo 通过 `pnpm sync:demo` 同步，token 通过 `pnpm tokens:build` 生成。

## 五端支持

| 平台           | 说明                                                                                                     |
| -------------- | -------------------------------------------------------------------------------------------------------- |
| Android        | App 端原生渲染，ucss 为 CSS 子集，默认 flex 布局                                                         |
| iOS            | App 端原生渲染，与 Android 共用实现                                                                      |
| HarmonyOS next | 独立平台专题，部分 API 尚在官方对齐中，以兼容性表格为准                                                  |
| Web / H5       | 浏览器渲染，文档站与 demo 均可验证                                                                       |
| 微信小程序     | uni-app X 平台自 HBuilderX 4.41+ 支持，但 Kite UI 基线为 **>= 5.33**；Skyline 为实验特性，不依赖同步 DOM |

已知风险与验收口径见 [兼容性文档](./docs/architecture/compatibility.md) 与 [五端验收清单](./docs/compatibility/acceptance.md)。

## 快速开始

### 环境要求

- **HBuilderX >= 5.33（蒸汽模式）**（含 uni-app X 编译器；最低与推荐版本均为 **5.33+**）
- 微信小程序平台要求 HBuilderX 4.41+，但 Kite UI 整体基线仍为 **>= 5.33**；**低于 5.33（含 5.26）不在支持范围，请升级到 5.33+**
- Node.js **>= 22** 与 pnpm 10.4.0（仅 monorepo 工具链、文档站与脚本使用）

> 版本差异：`kt-space` 的 CSS `gap` 在 App 端需 HBuilderX **5.33+** 才生效；5.26 等旧版本不支持 Kite UI。

> 状态口径：真机验收前所有已实现组件一律标记「待真机验证（代码已实现）」，不得写“已通过”。

### 接入组件（uni_modules，推荐）

1. 将 `packages/components/uni_modules/kite-ui` 复制到你的 uni-app X 工程 `uni_modules/` 下。
2. 在 `App.uvue` 引入主题变量：

```vue
<style>
@import "./uni_modules/kite-ui/theme/vars.scss";
</style>
```

3. 在 `pages.json` 开启 easycom（组件位于 `components/kt-<name>/kt-<name>.uvue`，自动可解析）：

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

4. 页面根部使用 `<kt-config-provider theme="auto" locale="zh-CN">` 提供主题 / 暗黑模式 / 多语言上下文（功能式 Toast / Dialog 需要挂载 `<kt-toast>` / `<kt-dialog>` 宿主，详见 `packages/components/README.md`）：

```vue
<template>
  <kt-config-provider theme="auto" locale="zh-CN">
    <view class="page">
      <kt-cell-group>
        <kt-cell title="用户名" value="Kite" />
      </kt-cell-group>
      <kt-button type="primary" @click="onClick">主要按钮</kt-button>
    </view>
    <kt-toast></kt-toast>
    <kt-dialog></kt-dialog>
  </kt-config-provider>
</template>

<script setup lang="ts">
const onClick = () => {
  // 处理点击
};
</script>
```

> **npm 次要分发（实验性）**：`@kite-ui/uni` 对应 `packages/components`，其 `files` 直接包含 `uni_modules/kite-ui` 与 `README.md`（见 `packages/components/package.json`），不再生成 dist 镜像目录。**uni-app X 中 npm 依赖内的 `.vue`/`.uvue` 编译尚未实测**，请优先使用 uni_modules。`pnpm build:npm` 会校验包清单必需文件并执行 `npm pack --dry-run`。

详细步骤、主题定制、暗黑模式与国际化见 [文档站](https://pangxieju.com/kite-ui/) 或 `packages/docs/`。

## 仓库导航

| 路径                                      | 说明                                                                           |
| ----------------------------------------- | ------------------------------------------------------------------------------ |
| `packages/components/uni_modules/kite-ui` | 组件唯一真源（`kt-*` 组件、theme、locale、composables、类型）                  |
| `packages/components/package.json`        | `@kite-ui/uni` npm 包清单（`files` 直接打包 uni_modules）                      |
| `packages/icons`                          | 图标集（`@kite-ui/icons`）与构建脚本                                           |
| `packages/demo`                           | HBuilderX uni-app X 演示工程；`uni_modules/kite-ui` 由同步脚本生成并 gitignore |
| `packages/docs`                           | VitePress 文档站（中文为主，`/en/` 英文占位）                                  |
| `scripts/`                                | `sync-demo.mjs`、`build-npm.mjs`、`build-tokens.mjs`、`publish-if-token.mjs`   |
| `docs/architecture/`                      | 架构规格、CI 实测结论、分支与发布、兼容性口径                                  |
| `docs/compatibility/`                     | 五端人工验收清单                                                               |
| `docs/design/`                            | 设计规范（UI 设计交付件）                                                      |
| `.github/`                                | Issue / PR 模板、标签、Actions workflows                                       |
| `.changeset/`                             | Changesets 配置与说明                                                          |

## 开发常用命令

```bash
pnpm install          # 安装依赖（Node >= 22，pnpm 10.4.0）
pnpm docs:dev         # 本地预览文档站
pnpm docs:build       # 构建文档站（prebuild 先生成 token 产物）
pnpm format:check     # Prettier 格式检查
pnpm lint             # Prettier + ESLint
pnpm sync:demo        # 同步 uni_modules/kite-ui -> packages/demo/uni_modules/kite-ui
pnpm demo:build:h5        # 构建 demo H5（需先设置 KITE_DEMO_APPID，见下文）
pnpm demo:build:mp-weixin # 构建 demo 微信小程序（需 KITE_DEMO_APPID）
pnpm build:npm        # 校验 @kite-ui/uni 包清单并执行 npm pack --dry-run
pnpm tokens:build     # tokens.json -> theme/vars.scss + theme/tokens.ts + docs kt-tokens.css
pnpm changeset        # 添加变更记录
```

CI 实测结论（哪些能自动跑、哪些必须本地 HBuilderX）见 [`docs/architecture/ci.md`](./docs/architecture/ci.md)。

### Demo 构建（HBuilderX）

`packages/demo` 的 H5 / mp-weixin 产物可用可复现脚本构建，无需手改 manifest：

```bash
pnpm sync:demo
# 用你本人的 DCloud appid 设置环境变量（切勿提交个人 appid）
KITE_DEMO_APPID=__UNI__4495495 pnpm demo:build:h5
KITE_DEMO_APPID=__UNI__4495495 pnpm demo:build:mp-weixin
```

`scripts/build-demo.mjs` 会临时把 `packages/demo/manifest.json` 的根级 `appid` 换成 `KITE_DEMO_APPID`，构建后（无论成功/失败/中断）自动还原并校验 `git diff` 为空；H5 基路径 `/kite-ui/playground/`；`mp-weixin.appid=touristappid` 仅影响运行/预览不影响编译。要求 HBuilderX ≥5.33（Windows 默认 `C:\Program Files\HBuilderX\cli.exe`，可用 env `HBUILDERX_CLI` 覆盖；Windows 需足够权限/UAC，且 HBuilderX 已启动）。

## 贡献

欢迎参与贡献！请先阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)（[English](./CONTRIBUTING.en-US.md)）：

- 分支：`master`（稳定、受保护）+ `develop`（集成）+ `feature/*`、`fix/*`、`docs/*`、`ci/*`（自 `develop` 切出）。
- 提交：Conventional Commits；用户可见变更需 Changesets（`@kite-ui/uni`、`@kite-ui/icons` 纳入版本管理）。
- 缺陷与需求走 GitHub Issues；提问可先到 Discussions。
- 组件变更需完成五端真机验收并登记兼容性表格。

## 许可

Kite UI 以 [MIT 许可](./LICENSE) 开源，Copyright (c) 2026 Kite UI contributors。
