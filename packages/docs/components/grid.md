---
demoRoute: grid
demoGroup: grid
---

# Grid 宫格

标签：`<kt-grid>` · `<kt-grid-item>` · 分组：导航组件

宫格入口，支持列数、间距、边框、点击态、方形模式与图标角标。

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
<kt-grid :column-num="4" clickable>
  <kt-grid-item icon="home" text="首页" badge="3" />
  <kt-grid-item icon="cart" text="购物车" />
</kt-grid>
```

## 代码演示 {#demos}

### 基础用法 {#demo-basic}

4 列带边框宫格。

<KtDemo title="基础用法" route="grid" group="grid" block="basic">

```vue
<kt-grid :column-num="4">
  <kt-grid-item icon="home" text="首页" />
  <kt-grid-item icon="cart" text="购物车" />
  <kt-grid-item icon="user" text="我的" />
  <kt-grid-item icon="setting" text="设置" />
</kt-grid>
```

</KtDemo>

### 可点击与角标 {#demo-clickable}

clickable 让全部项可点；item 支持 badge 与 dot。

<KtDemo title="可点击与角标" route="grid" group="grid" block="clickable">

```vue
<kt-grid :column-num="4" clickable>
  <kt-grid-item icon="cart" text="购物车" badge="3" />
  <kt-grid-item icon="user" text="我的" dot />
  <kt-grid-item icon="star" text="收藏" badge="99+" />
  <kt-grid-item icon="setting" text="设置" />
</kt-grid>
```

</KtDemo>

### 列数 {#demo-column-num}

column-num 支持 3 / 5 等任意列数。

<KtDemo title="列数" route="grid" group="grid" block="column-num">

```vue
<kt-grid :column-num="3">...</kt-grid>
<kt-grid :column-num="5" :border="false">...</kt-grid>
```

</KtDemo>

### 间距 {#demo-gutter}

gutter 为 item 左右 padding。

<KtDemo title="间距" route="grid" group="grid" block="gutter">

```vue
<kt-grid :column-num="4" :gutter="12" :border="false">...</kt-grid>
```

</KtDemo>

### 方形宫格 {#demo-square}

square 让高度等于宽度（padding-top: 100%，min-height: 88px 兜底）；窄列宽下建议 icon-only，避免文字纵向溢出。

<KtDemo title="方形宫格" route="grid" group="grid" block="square">

```vue
<kt-grid :column-num="4" :square="true" :border="false">
  <kt-grid-item icon="home" />
  <kt-grid-item icon="cart" />
  <kt-grid-item icon="user" />
  <kt-grid-item icon="setting" />
</kt-grid>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数         | 说明                                                                 | 类型      | 默认值  |
| ------------ | -------------------------------------------------------------------- | --------- | ------- |
| `column-num` | 列数，默认 4                                                         | `number`  | `4`     |
| `gutter`     | 间距（px，作为宫格项左右 padding），默认 0                           | `number`  | `0`     |
| `border`     | 绘制 1px 宫格线（外框 + 内线），默认 true                            | `boolean` | `true`  |
| `clickable`  | 默认让全部宫格项可点击，默认 false                                   | `boolean` | `false` |
| `square`     | 方形宫格（高度等于宽度，依赖百分比 padding，需真机验证），默认 false | `boolean` | `false` |
| `icon`       | 图标名称（内置图标集）                                               | `string`  | `''`    |
| `text`       | 图标下方文字                                                         | `string`  | `''`    |
| `dot`        | 图标右上角红点                                                       | `boolean` | `false` |
| `badge`      | 图标右上角角标内容                                                   | `string`  | `''`    |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名  | 回调参数          | 说明                                                       |
| ------- | ----------------- | ---------------------------------------------------------- |
| `click` | `(event) => void` | kt-grid-item：点击宫格项（grid 或 item clickable 为 true） |

### Slots {#slots}

| 名称      | 作用域参数 | 说明                   |
| --------- | ---------- | ---------------------- |
| `icon`    | -          | kt-grid-item：图标插槽 |
| `default` | -          | kt-grid-item：附加内容 |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型              | 来源文件                |
| ----------------- | ----------------------- |
| `KtGridProps`     | `kt-grid/types.ts`      |
| `KtGridItemProps` | `kt-grid-item/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                                                                                                                                          |
| -------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | square 使用 padding-top: 100%（不支持端由 min-height: 88px 兜底，B 级）；边框为容器外框 + item 右/底边框拼接；square 固定 1:1，窄列宽（约 70px）下 icon+text 可能纵向溢出（与 Vant 相同），建议 icon-only 或精简文案 |
| iOS            | 代码已实现，待真机验收 | square 使用 padding-top: 100%（不支持端由 min-height: 88px 兜底，B 级）；边框为容器外框 + item 右/底边框拼接；square 固定 1:1，窄列宽（约 70px）下 icon+text 可能纵向溢出（与 Vant 相同），建议 icon-only 或精简文案 |
| HarmonyOS next | 代码已实现，待真机验收 | square 使用 padding-top: 100%（不支持端由 min-height: 88px 兜底，B 级）；边框为容器外框 + item 右/底边框拼接；square 固定 1:1，窄列宽（约 70px）下 icon+text 可能纵向溢出（与 Vant 相同），建议 icon-only 或精简文案 |
| Web / H5       | 已验收 A（87fcdb4）    | square 使用 padding-top: 100%（不支持端由 min-height: 88px 兜底，B 级）；边框为容器外框 + item 右/底边框拼接；square 固定 1:1，窄列宽（约 70px）下 icon+text 可能纵向溢出（与 Vant 相同），建议 icon-only 或精简文案 |
| 微信小程序     | 代码已实现，待真机验收 | square 使用 padding-top: 100%（不支持端由 min-height: 88px 兜底，B 级）；边框为容器外框 + item 右/底边框拼接；square 固定 1:1，窄列宽（约 70px）下 icon+text 可能纵向溢出（与 Vant 相同），建议 icon-only 或精简文案 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                                                                                     |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #7  | Grid `square` 用 `padding-top: 100%`（`min-height: 88px` 兜底）；边框为外框 + item 边框拼接；square 固定 1:1，窄列宽下 icon+text 可能纵向溢出（与 Vant 相同），建议 icon-only 或精简文案 |

## 常见问题 {#faq}

### square 模式下图标文字为什么会溢出？ {#faq-1}

square 固定 1:1，窄列宽（约 70px）下 icon + text 的纵向内容可能超出方格（与 Vant 相同）。建议改用 icon-only，或精简文案。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
