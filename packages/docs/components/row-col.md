---
demoRoute: layout
demoGroup: row-col
---

# Layout Row / Col 布局 栅格

标签：`<kt-row>` · `<kt-col>` · 分组：基础组件

基于 flex 的 24 栅格布局，支持 gutter、justify、align、offset 与换行。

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
<kt-row :gutter="16">
  <kt-col :span="12"><view>span 12</view></kt-col>
  <kt-col :span="12"><view>span 12</view></kt-col>
</kt-row>
```

## 代码演示 {#demos}

### 基础栅格 {#demo-basic}

24 列栅格，通过 span 设置列宽。

<KtDemo title="基础栅格" route="layout" group="row-col" block="basic">

```vue
<kt-row>
  <kt-col :span="12"><view>A</view></kt-col>
  <kt-col :span="12"><view>B</view></kt-col>
</kt-row>
<kt-row>
  <kt-col :span="8"><view>8</view></kt-col>
  <kt-col :span="8"><view>8</view></kt-col>
  <kt-col :span="8"><view>8</view></kt-col>
</kt-row>
```

</KtDemo>

### 列间距 {#demo-gutter}

gutter 为列间距（行负边距 + 列左右 padding）。

<KtDemo title="列间距" route="layout" group="row-col" block="gutter">

```vue
<kt-row :gutter="16">
  <kt-col :span="8"><view>8</view></kt-col>
  <kt-col :span="8"><view>8</view></kt-col>
  <kt-col :span="8"><view>8</view></kt-col>
</kt-row>
```

</KtDemo>

### 对齐与偏移 {#demo-justify-offset}

justify / align 控制对齐；offset 以列数偏移。

<KtDemo title="对齐与偏移" route="layout" group="row-col" block="justify-offset">

```vue
<kt-row justify="center">
  <kt-col :span="8"><view>center</view></kt-col>
</kt-row>
<kt-row justify="space-between">
  <kt-col :span="8"><view>A</view></kt-col>
  <kt-col :span="8"><view>B</view></kt-col>
</kt-row>
<kt-row>
  <kt-col :span="8" :offset="8"><view>offset 8</view></kt-col>
</kt-row>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数      | 说明                                                                          | 类型           | 默认值    |
| --------- | ----------------------------------------------------------------------------- | -------------- | --------- |
| `gutter`  | 列间距（px），默认 0                                                          | `number`       | `0`       |
| `justify` | 列的水平分布：start / center / end / space-around / space-between，默认 start | `KtRowJustify` | `'start'` |
| `align`   | 列的垂直对齐：top / center / bottom，默认 top                                 | `KtRowAlign`   | `'top'`   |
| `wrap`    | 列是否换行，默认 true                                                         | `boolean`      | `true`    |
| `span`    | 占 24 栅格中的列数（0..24），0 为自适应宽度，默认 0                           | `number`       | `0`       |
| `offset`  | 左侧偏移列数（0..24），默认 0                                                 | `number`       | `0`       |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

_无_

### Slots {#slots}

| 名称      | 作用域参数 | 说明                |
| --------- | ---------- | ------------------- |
| `default` | -          | 栅格列 / 单元格内容 |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型           | 来源文件          |
| -------------- | ----------------- |
| `KtRowJustify` | `kt-row/types.ts` |
| `KtRowAlign`   | `kt-row/types.ts` |
| `KtRowProps`   | `kt-row/types.ts` |
| `KtColProps`   | `kt-col/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                              |
| -------------- | ---------------------- | -------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | gutter 使用行负边距 + 列左右 padding，负边距逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | gutter 使用行负边距 + 列左右 padding，负边距逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | gutter 使用行负边距 + 列左右 padding，负边距逐端真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | gutter 使用行负边距 + 列左右 padding，负边距逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | gutter 使用行负边距 + 列左右 padding，负边距逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
