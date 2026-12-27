---
demoRoute: nav
demoGroup: navbar
---

# NavBar 导航栏

标签：`<kt-navbar>` · 分组：导航组件

顶部导航栏，固定高 46px，支持左右文案/图标、插槽、fixed 占位与顶部安全区。

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。[查看验收口径](/compatibility)

## 引入 {#import}

Kite UI 以 uni_modules 提供，组件通过 easycom 自动注册，无需手动 import。

### uni_modules（推荐） {#import-uni}

```text
your-uni-app-x-project/
  uni_modules/
    kite-ui/
      components/  # easycom auto-registers <kt-*>
      theme/       # tokens.json -> vars.scss / tokens.ts
      locale/      # 39 language packs
      index.ts
```

```vue
<style>
@import "./uni_modules/kite-ui/theme/vars.scss";
</style>
```

### easycom（pages.json） {#import-easycom}

```json
{ "easycom": { "autoscan": true } }
```

### npm（实验性） {#import-npm}

```bash
pnpm add @kite-ui/uni
```

### 使用 {#import-usage}

```vue
<kt-navbar
  title="Kite UI"
  left-text="返回"
  right-text="菜单"
  @click-left="onBack"
  @click-right="onMenu"
/>
```

## 代码演示 {#demos}

### 基础用法 {#demo-navbar-basic}

title / left-text / right-text，事件 clickLeft、clickRight。

<KtDemo title="基础用法" route="nav" group="navbar" block="navbar-basic">

```vue
<kt-navbar
  title="Kite UI"
  left-text="返回"
  right-text="菜单"
  @click-left="onBack"
  @click-right="onMenu"
/>
```

</KtDemo>

### 左右图标 {#demo-navbar-slots}

left-arrow / left-icon / right-icon。

<KtDemo title="左右图标" route="nav" group="navbar" block="navbar-slots">

```vue
<kt-navbar title="搜索" :left-arrow="true" right-icon="search" />
```

</KtDemo>

### 无边框 {#demo-navbar-border}

border=false 去掉底部分隔线。

<KtDemo title="无边框" route="nav" group="navbar" block="navbar-border">

```vue
<kt-navbar title="无边框导航栏" :border="false" left-text="返回" right-text="菜单" />
```

</KtDemo>

### 固定顶部 {#demo-navbar-fixed}

fixed + placeholder 占位；safe-area-inset-top 适配状态栏（46px + 安全区）。

<KtDemo title="固定顶部" route="nav" group="navbar" block="navbar-fixed">

```vue
<kt-navbar title="固定导航栏" fixed :placeholder="true" :safe-area-inset-top="true" />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数                  | 说明                                        | 类型      | 默认值         |
| --------------------- | ------------------------------------------- | --------- | -------------- |
| `title`               | 居中标题文字                                | `string`  | `''`           |
| `left-text`           | 左侧返回箭头旁的文字                        | `string`  | `''`           |
| `left-arrow`          | 显示左侧箭头，默认 true                     | `boolean` | `true`         |
| `left-icon`           | 左侧图标名称（默认 arrow-left）             | `string`  | `'arrow-left'` |
| `right-text`          | 右侧文字                                    | `string`  | `''`           |
| `right-icon`          | 右侧图标名称                                | `string`  | `''`           |
| `fixed`               | 固定到页面顶部，默认 false                  | `boolean` | `false`        |
| `placeholder`         | fixed 时渲染等高清占位，默认 true           | `boolean` | `true`         |
| `border`              | 底部 1px 边框，默认 true                    | `boolean` | `true`         |
| `safe-area-inset-top` | 顶部安全区内边距（padding-top），默认 false | `boolean` | `false`        |
| `background`          | 背景色，默认 --kt-background                | `string`  | `''`           |
| `z-index`             | fixed 时层级，默认 100                      | `number`  | `100`          |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名       | 回调参数     | 说明         |
| ------------ | ------------ | ------------ |
| `clickLeft`  | `() => void` | 点击左侧区域 |
| `clickRight` | `() => void` | 点击右侧区域 |

### Slots {#slots}

| 名称    | 作用域参数 | 说明     |
| ------- | ---------- | -------- |
| `left`  | -          | 左侧插槽 |
| `title` | -          | 标题插槽 |
| `right` | -          | 右侧插槽 |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型            | 来源文件             |
| --------------- | -------------------- |
| `KtNavBarProps` | `kt-navbar/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                                 |
| -------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | fixed 时 placeholder 高度 = 46px + --kt-safe-area-top（safe-area-inset-top 为 true）；不做动态测高/滚动渐变 |
| iOS            | 代码已实现，待真机验收 | fixed 时 placeholder 高度 = 46px + --kt-safe-area-top（safe-area-inset-top 为 true）；不做动态测高/滚动渐变 |
| HarmonyOS next | 代码已实现，待真机验收 | fixed 时 placeholder 高度 = 46px + --kt-safe-area-top（safe-area-inset-top 为 true）；不做动态测高/滚动渐变 |
| Web / H5       | 已验收 A（87fcdb4）    | fixed 时 placeholder 高度 = 46px + --kt-safe-area-top（safe-area-inset-top 为 true）；不做动态测高/滚动渐变 |
| 微信小程序     | 代码已实现，待真机验收 | fixed 时 placeholder 高度 = 46px + --kt-safe-area-top（safe-area-inset-top 为 true）；不做动态测高/滚动渐变 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                         |
| --- | -------------------------------------------- |
| #5  | NavBar 高度固定 46px，不做动态测高与滚动渐变 |

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
