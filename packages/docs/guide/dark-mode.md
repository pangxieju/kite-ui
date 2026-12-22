# 暗黑模式

Kite UI 的暗黑模式基于两套 `--kt-*` token（`tokens.json` 的 `light` / `dark` 分组；`dark` 覆盖 `light` 后生成完整暗色组），由 `pnpm tokens:build` 生成：

- `theme/vars.scss`：`page, .kt-theme-light { ... }`、`.kt-theme-dark { ... }`，以及 `@media (prefers-color-scheme: dark)` 下 `page` 的兜底变量组。
- `theme/tokens.ts`：`KT_TOKENS_LIGHT` / `KT_TOKENS_DARK` 与 `ktThemeStyle(theme, overrides)`，供 `kt-config-provider` 在根节点注入内联变量（当某端 class 变量生效不稳定时的退化方案）。
- `docs/.vitepress/theme/kt-tokens.css`：`:root` 亮色 + `.dark` / `[data-theme="dark"]` 暗色。

## 组件侧使用 {#usage}

### 通过 ConfigProvider 切换 {#config-provider}

`<kt-config-provider>` 是唯一的主题切换入口，组件自身不监听系统主题：

```vue
<template>
  <kt-config-provider :theme="theme" locale="zh-CN">
    <view class="page">
      <kt-cell-group>
        <kt-cell title="主题" :value="theme" />
      </kt-cell-group>
    </view>
  </kt-config-provider>
</template>

<script setup lang="ts">
import { ref } from "vue";
const theme = ref<"light" | "dark" | "auto">("auto");
</script>
```

- `theme="auto"`（默认）跟随宿主系统深浅色。
- `theme="light"` / `"dark"` 强制指定。
- ConfigProvider 会在根节点挂载 `.kt-theme-light` / `.kt-theme-dark` class，使整组 `--kt-*` 变量切换。

### 显式容器类 {#container-class}

在页面或局部容器上直接使用 `.kt-theme-dark` / `.kt-theme-light` 也可以切换变量：

```vue
<template>
  <view class="kt-theme-dark">
    <kt-cell-group>
      <kt-cell title="暗黑模式" value="已开启" />
    </kt-cell-group>
  </view>
</template>
```

### 系统暗黑兜底 {#system-fallback}

`vars.scss` 保留了 `@media (prefers-color-scheme: dark)` 下 `page` 的变量兜底，用于 Web 或无 ConfigProvider 场景；实测不可靠的端请以 ConfigProvider 为准或删除该兜底并写明。uni-app X 宿主 `theme.json` 配置详见 DCloud 官方暗黑模式专题。

## 文档站使用 {#docs}

VitePress 默认在 `<html>` 上切换 `.dark` 类，`kt-tokens.css` 提供 `.dark` 与 `[data-theme="dark"]` 两套选择器，因此文档站的亮/暗切换会直接消费暗色 token。

## 已知注意事项 {#notes}

- 暗黑模式下请只使用 `--kt-*` 语义变量，不要硬编码亮色值，否则会出现对比度问题。
- Web / H5 与 App 端原生渲染在颜色表现上可能略有差异，验收时需在五端分别确认。
- 鸿蒙 next 平台的暗黑模式与部分系统 API 对齐情况以 [兼容性表格](/compatibility) 为准。

## 相关 {#related}

- [主题定制](/guide/theming)
- [国际化](/guide/i18n)
