# 快速开始

本页介绍如何在 uni-app X 工程中接入 Kite UI。组件真源位于仓库 `packages/components/uni_modules/kite-ui`；全部 **30 个组件**与 P0 基座代码已全部实现并通过静态检查，**Web/H5 已按构建 `87fcdb4` 验收（已验收 A；Space 为 B），其余四端仍待真机实测**，全站统一口径：**代码已实现，待真机验收（文档核实 · 真机待测）**。组件清单见 [组件总览](/components/)，状态与待测项唯一来源是 `packages/components/COMPATIBILITY.md`。

## 环境要求 {#requirements}

- **HBuilderX >= 5.33（蒸汽模式）**（含 uni-app X 编译器；最低与推荐版本均为 5.33+）。低于 5.33（含 5.26）不在支持范围，请升级；`kt-space` 的 CSS `gap` 在 App 端需 5.33+ 才生效。
- **微信小程序端**：平台要求 HBuilderX 4.41+，但 Kite UI 整体基线为 >= 5.33；仅支持微信/支付宝小程序，Skyline 渲染为实验特性。
- **Node.js >= 22**（仅 monorepo 工具链、文档站与脚本使用；业务工程不依赖 Node）。
- 真机调试：Android / iOS / HarmonyOS next 对应设备与 HBuilderX 运行基座。

> 五端兼容性与已知风险见 [兼容性表格](/compatibility)。

## 接入方式 {#install}

### 方式一：uni_modules（推荐，唯一真源） {#install-uni}

Kite UI 的唯一真源是 `uni_modules/kite-ui`。将 `packages/components/uni_modules/kite-ui` 目录复制到你的 uni-app X 工程 `uni_modules/` 下：

```text
your-uni-app-x-project/
  uni_modules/
    kite-ui/
      components/
        kt-button/kt-button.uvue
        kt-cell/kt-cell.uvue
        kt-cell-group/kt-cell-group.uvue
        kt-config-provider/kt-config-provider.uvue
        kt-dialog/kt-dialog.uvue
        kt-icon/kt-icon.uvue
        kt-popup/kt-popup.uvue
        kt-toast/kt-toast.uvue
      theme/
        tokens.json
        tokens.ts
        vars.scss
        icon-font.ts
      locale/
      composables/
      index.ts
```

1. 在 `App.uvue` 引入主题变量：

```vue
<style>
@import "./uni_modules/kite-ui/theme/vars.scss";
</style>
```

2. 在 `pages.json` 中开启 easycom 自动扫描：

```json
{
  "easycom": {
    "autoscan": true
  }
}
```

如果工程需要显式映射（例如目录结构被定制），可补充自定义规则兜底：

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

### 方式二：npm 包（实验性，次要分发） {#install-npm}

npm 包 `@kite-ui/uni` 对应 `packages/components`，其 `files` 直接打包 `uni_modules/kite-ui` 与 `README.md`（`LICENSE` 由 npm 自动包含）。`pnpm build:npm` 只做包清单校验与 `npm pack --dry-run`，不再生成镜像目录。

**注意：uni-app X 中 npm 依赖内的 `.vue`/`.uvue` 编译行为尚未实测**，在确认可行前请优先使用 uni_modules 方式接入。

## 使用组件 {#usage}

组件标签统一使用 `kt-` 前缀（kebab-case），Props 使用 kebab-case，事件通过 `emit` 暴露，样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`。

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

> 功能式调用（`showToast` / `showDialog` / `showConfirmDialog` 等）需要页面挂载 `<kt-toast>` / `<kt-dialog>` 宿主；详见 `packages/components/README.md`。组件页在五端验收后会补充可运行的多端演示与完整 API 表格。

## 仓库内开发 {#development}

```bash
pnpm install          # 安装根与文档站依赖
pnpm docs:dev         # 本地预览文档站
pnpm docs:build       # 构建文档站（VitePress，prebuild 先生成 token 产物）
pnpm format:check     # Prettier 格式检查
pnpm lint             # Prettier + ESLint
pnpm sync:demo        # 把 uni_modules/kite-ui 同步到 packages/demo/uni_modules/kite-ui（幂等）
pnpm build:npm        # 校验 @kite-ui/uni 包清单并执行 npm pack --dry-run
pnpm tokens:build     # 从 tokens.json 生成 vars.scss、tokens.ts 与文档站 kt-tokens.css
```

CI 自动化结论与本地验收清单见仓库 `docs/architecture/ci.md`。

## 下一步 {#next}

- 定制主题：[主题定制](/guide/theming)
- 暗黑模式：[暗黑模式](/guide/dark-mode)
- 国际化：[国际化](/guide/i18n)
- 组件总览：[组件](/components/)
