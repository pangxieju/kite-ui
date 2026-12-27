---
demoRoute: loading
demoGroup: loading
---

# Loading 加载

标签：`<kt-loading>` · 分组：反馈组件

加载提示，支持 circular / spinner / dots 三种样式、尺寸颜色、文案与垂直排列，适配暗黑模式。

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
<kt-loading></kt-loading>
<kt-loading type="spinner" text="加载中..."></kt-loading>
<kt-loading type="dots" :size="40" color="var(--kt-primary-color)"></kt-loading>
```

## 代码演示 {#demos}

### 加载类型 {#demo-type}

circular（默认，复用 kt-icon 圆环样式）/ spinner（12 线条）/ dots（Kite 扩展）。

<KtDemo title="加载类型" route="loading" group="loading" block="type">

```vue
<kt-loading text="默认 circular"></kt-loading>
<kt-loading type="spinner" text="spinner 12 线条"></kt-loading>
<kt-loading type="dots" text="dots 三点"></kt-loading>
```

</KtDemo>

### 文案与排列 {#demo-text}

使用 text 属性或默认插槽；vertical 让图标与文案纵向排列。

<KtDemo title="文案与排列" route="loading" group="loading" block="text">

```vue
<kt-loading text="加载中..."></kt-loading>
<kt-loading type="spinner" vertical text="垂直排列"></kt-loading>
```

</KtDemo>

### 尺寸与颜色 {#demo-color}

size 同时设置宽高；color 覆盖图标颜色，text-color 单独控制文案颜色。

<KtDemo title="尺寸与颜色" route="loading" group="loading" block="color">

```vue
<kt-loading color="var(--kt-primary-color)" text="自定义颜色"></kt-loading>
<kt-loading
  type="spinner"
  :size="40"
  color="var(--kt-success-color)"
  text-color="var(--kt-success-color)"
  text="大尺寸"
></kt-loading>
<kt-loading type="dots" :size="40" color="var(--kt-warning-color)"></kt-loading>
```

</KtDemo>

### 按钮与页面加载 {#demo-usage}

独立组件可放在按钮、列表或页面任意位置；暗黑模式自动跟随 --kt-* token。

<KtDemo title="按钮与页面加载" route="loading" group="loading" block="usage">

```vue
<kt-button type="primary" :loading="true" text="按钮内加载"></kt-button>
<kt-loading type="spinner" :size="18" text="加载中..."></kt-loading>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数         | 说明                                                            | 类型               | 默认值       |
| ------------ | --------------------------------------------------------------- | ------------------ | ------------ |
| `type`       | 加载样式：circular（默认）/ spinner / dots                      | `KtLoadingType`    | `'circular'` |
| `size`       | 加载图标宽高（数字为 px），默认 30                              | `string \| number` | `30`         |
| `color`      | 加载图标颜色，默认 --kt-loading-spinner-color                   | `string`           | `''`         |
| `text`       | 加载文案；提供默认插槽时以插槽为准                              | `string`           | `''`         |
| `text-color` | 文案颜色，默认 --kt-loading-text-color；设置 color 时沿用 color | `string`           | `''`         |
| `text-size`  | 文案字号（数字为 px），默认 14                                  | `string \| number` | `14`         |
| `vertical`   | 图标与文案纵向排列，默认 false                                  | `boolean`          | `false`      |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

_无_

### Slots {#slots}

| 名称      | 作用域参数 | 说明                         |
| --------- | ---------- | ---------------------------- |
| `default` | -          | 加载文案（优先于 text 属性） |
| `icon`    | -          | 自定义加载图标               |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型             | 来源文件              |
| ---------------- | --------------------- |
| `KtLoadingType`  | `kt-loading/types.ts` |
| `KtLoadingProps` | `kt-loading/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

| 名称                            | 默认值                   | 说明             |
| ------------------------------- | ------------------------ | ---------------- |
| `--kt-loading-text-color`       | `var(--kt-text-color-2)` | 文案颜色         |
| `--kt-loading-text-font-size`   | `var(--kt-font-size-md)` | 文案字号         |
| `--kt-loading-spinner-color`    | `var(--kt-gray-5)`       | 加载图标颜色     |
| `--kt-loading-spinner-size`     | `30px`                   | 加载图标尺寸     |
| `--kt-loading-spinner-duration` | `0.8s`                   | spinner 旋转周期 |

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                             |
| -------------- | ---------------------- | ----------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | CSS 旋转/透明度动画与暗黑模式 token 逐端真机验证；dots 为 Kite 扩展类型 |
| iOS            | 代码已实现，待真机验收 | CSS 旋转/透明度动画与暗黑模式 token 逐端真机验证；dots 为 Kite 扩展类型 |
| HarmonyOS next | 代码已实现，待真机验收 | CSS 旋转/透明度动画与暗黑模式 token 逐端真机验证；dots 为 Kite 扩展类型 |
| Web / H5       | 已验收 A（87fcdb4）    | CSS 旋转/透明度动画与暗黑模式 token 逐端真机验证；dots 为 Kite 扩展类型 |
| 微信小程序     | 代码已实现，待真机验收 | CSS 旋转/透明度动画与暗黑模式 token 逐端真机验证；dots 为 Kite 扩展类型 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                           |
| --- | ---------------------------------------------------------------------------------------------- |
| #13 | Loading 新增 `dots` 类型与 `text` 属性；`circular` 复用 kt-icon 圆环样式（边框旋转，不用 SVG） |

## 常见问题 {#faq}

### circular 为什么没有使用 SVG 圆环？ {#faq-1}

为了五端一致，circular 复用 kt-icon 的 spinner 边框圆环样式（宽高 100%、边框色 currentColor、透明顶边），不依赖 SVG；大小与描边随 size 自适应。

### dots 是 Vant 4 的类型吗？ {#faq-2}

不是。dots 是按 issue #1 要求新增的 Kite 扩展类型；Vant 4.10.2 仅提供 circular / spinner。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
