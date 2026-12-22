# 暗黑模式

Kite UI 的暗黑模式基于两套 `--kt-*` token（`tokens.json` 的 `light` / `dark` 分组），由 `pnpm tokens:build` 生成对应样式：

- `vars.scss`：`page, .kt-theme-light { ... }` 与 `.kt-theme-dark { ... }`
- `kt-tokens.css`：`:root { ... }` 与 `.dark, [data-theme="dark"] { ... }`

## 组件侧使用

### 显式切换

在页面或局部容器上添加 `.kt-theme-dark` 即可切换为暗色 token：

```vue
<template>
  <view :class="isDark ? 'kt-theme-dark' : 'kt-theme-light'">
    <kt-cell-group>
      <kt-cell title="暗黑模式" value="已开启" />
    </kt-cell-group>
  </view>
</template>
```

### 跟随系统 / 宿主主题

uni-app X 支持通过项目根目录 `theme.json` 与宿主暗黑模式配置联动（详见 DCloud 官方暗黑模式专题）。组件不直接读取宿主 API，只消费 `--kt-*` 变量，因此宿主切换主题后只需保证根容器类名或变量同步切换即可。

> `@media (prefers-color-scheme: dark)` 兜底当前未加入 `vars.scss`，以避免与宿主 `theme.json` 策略冲突；如业务需要可自行在页面样式中补充。

## 文档站使用

VitePress 默认在 `<html>` 上切换 `.dark` 类，`kt-tokens.css` 已提供 `.dark` 与 `[data-theme="dark"]` 两套选择器，因此文档站的亮/暗切换会直接消费暗色 token。

## 已知注意事项

- 暗黑模式下请只使用 `--kt-*` 语义变量，不要硬编码亮色值，否则会出现对比度问题。
- Web / H5 与 App 端的原生渲染在颜色表现上可能略有差异，验收时需在五端分别确认。
- 鸿蒙 next 平台的暗黑模式与部分系统 API 对齐情况以 [兼容性表格](/compatibility) 为准。

## 相关

- [主题定制](/guide/theming)
- [国际化](/guide/i18n)
