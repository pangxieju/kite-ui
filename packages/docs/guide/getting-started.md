# 快速开始

本页介绍如何在 uni-app X 工程中接入 Kite UI。当前仓库骨架阶段，组件源码由组件库团队落地在 `packages/components/uni_modules/kite-ui`，本文档给出约定接入方式。

## 环境要求

- **HBuilderX 5.x**（推荐最新稳定版；含 uni-app x 编译器）。
- **微信小程序端**：需要 HBuilderX **4.41+**，且仅支持微信/支付宝小程序；Skyline 渲染为实验特性。
- **Node.js >= 22**（仅 monorepo 工具链、文档站与脚本使用；业务工程不依赖 Node）。
- 真机调试：Android / iOS / HarmonyOS next 对应设备与 HBuilderX 运行基座。

> 五端兼容性与已知风险见 [兼容性表格](/compatibility)。

## 接入方式

### 方式一：uni_modules（推荐，唯一真源）

Kite UI 的唯一真源是 `uni_modules/kite-ui`。将 `packages/components/uni_modules/kite-ui` 目录复制到你的 uni-app X 工程 `uni_modules/` 下：

```text
your-uni-app-x-project/
  uni_modules/
    kite-ui/
      components/
        kt-button/kt-button.uvue
        kt-cell/kt-cell.uvue
        ...
      theme/
        tokens.json
        vars.scss
      locale/
      index.uts
```

在 `pages.json` 中开启 easycom 自动扫描：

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

### 方式二：npm 包（实验性）

npm 包 `@kite-ui/uni` 计划由 `pnpm build:npm` 从 uni_modules 真源生成到 `packages/components/dist-npm`，作为次要分发形态。**`.uvue` 文件在 npm 依赖中的编译行为仍在验证中，在官方确认前请优先使用 uni_modules 方式。**

## 使用组件

组件标签统一使用 `kt-` 前缀（kebab-case），Props 使用 kebab-case，事件通过 `emit` 暴露，样式扩展优先使用 uni-app x 样式隔离 2.0 的 `externalClass`。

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

> 上例为接口约定示意；组件实现完成后，每个组件页会提供可运行的多端演示、Props / Events / Slots / 方法 / CSS 变量表格与五端兼容性标记。

## 仓库内开发

```bash
pnpm install          # 安装根与文档站依赖
pnpm docs:dev         # 本地预览文档站
pnpm docs:build       # 构建文档站（VitePress）
pnpm format:check     # Prettier 格式检查
pnpm lint             # Prettier + ESLint
pnpm sync:demo        # 把 uni_modules/kite-ui 同步到 packages/demo（真源缺失时跳过）
pnpm build:npm        # 生成 npm 包产物（真源缺失时跳过）
pnpm tokens:build     # 从 tokens.json 生成 vars.scss 与 kt-tokens.css（真源缺失时跳过）
```

CI 自动化结论与本地验收清单见仓库 `docs/architecture/ci.md`。

## 下一步

- 定制主题：[主题定制](/guide/theming)
- 暗黑模式：[暗黑模式](/guide/dark-mode)
- 国际化：[国际化](/guide/i18n)
- 组件总览：[组件](/components/)
