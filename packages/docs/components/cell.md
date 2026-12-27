---
demoRoute: cell
demoGroup: cell
---

# Cell 单元格

标签：`<kt-cell>` · `<kt-cell-group>` · 分组：基础组件

列表项与分组容器，支持标题、描述、右侧值、图标、箭头与点击态。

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
<kt-cell-group title="分组标题">
  <kt-cell title="单元格" value="内容" />
  <kt-cell title="可点击" label="描述信息" clickable @click="onClick" />
</kt-cell-group>
```

## 代码演示 {#demos}

### 基础用法 {#demo-basic}

CellGroup 提供分组标题与边框，Cell 支持 title / label / value / icon。

<KtDemo title="基础用法" route="cell" group="cell" block="basic">

```vue
<kt-cell-group title="基础用法">
  <kt-cell title="单元格" value="内容" />
  <kt-cell title="单元格" value="内容" label="描述信息" />
  <kt-cell title="单元格" value="内容" icon="setting" is-link />
</kt-cell-group>
```

</KtDemo>

### 可点击与箭头 {#demo-clickable}

clickable / isLink 自动追加右箭头并触发 click。

<KtDemo title="可点击与箭头" route="cell" group="cell" block="clickable">

```vue
<kt-cell title="可点击单元格" label="点击整行触发 click" clickable @click="onClick" />
<kt-cell title="垂直居中" value="center" icon="user" center clickable />
```

</KtDemo>

### 禁用 {#demo-disabled}

disabled：不透明度 0.5，不触发 click。

<KtDemo title="禁用" route="cell" group="cell" block="disabled">

```vue
<kt-cell title="禁用单元格" value="disabled" clickable disabled />
```

</KtDemo>

### 分组与插槽 {#demo-inset}

inset 圆角分组、size=large、#title 插槽与默认插槽。

<KtDemo title="分组与插槽" route="cell" group="cell" block="inset">

```vue
<kt-cell-group inset title="分组标题">
  <kt-cell title="大尺寸单元格" value="large" size="large" />
  <kt-cell title="右侧默认插槽"><kt-button type="primary" size="mini">操作</kt-button></kt-cell>
</kt-cell-group>
```

</KtDemo>

### 自定义右侧插槽 {#demo-value-slot}

`#value` 插槽优先于 value 属性。

<KtDemo title="自定义右侧插槽" route="cell" group="cell" block="value-slot">

```vue
<kt-cell title="右侧值插槽">
  <template v-slot:value><text>值插槽</text></template>
</kt-cell>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数        | 说明                                                            | 类型                  | 默认值     |
| ----------- | --------------------------------------------------------------- | --------------------- | ---------- |
| `title`     | 左侧标题文字                                                    | `string`              | `''`       |
| `label`     | 标题下方的描述文字                                              | `string`              | `''`       |
| `value`     | 右侧内容文字；提供默认插槽时以插槽为准                          | `string`              | `''`       |
| `icon`      | 左侧图标名称（内置图标集）                                      | `string`              | `''`       |
| `is-link`   | 显示右侧箭头（clickable 时自动显示）                            | `boolean`             | `false`    |
| `clickable` | 可点击：带按压反馈、右侧箭头并派发 click                        | `boolean`             | `false`    |
| `border`    | 底部分割线，默认 true                                           | `boolean`             | `true`     |
| `center`    | 内容垂直居中，默认 false（顶部对齐，标题可换行）                | `boolean`             | `false`    |
| `size`      | 尺寸档位：normal（最小高 44）/ large（更大内边距），默认 normal | `'normal' \| 'large'` | `'normal'` |
| `disabled`  | 禁用交互：不透明度 0.5，不派发 click                            | `boolean`             | `false`    |
| `inset`     | inset 卡片样式：左右 16px 边距、圆角 8、裁剪内容                | `boolean`             | `—`        |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名  | 回调参数          | 说明                           |
| ------- | ----------------- | ------------------------------ |
| `click` | `(event) => void` | kt-cell：点击可点/带箭头单元格 |

### Slots {#slots}

| 名称      | 作用域参数 | 说明                                          |
| --------- | ---------- | --------------------------------------------- |
| `default` | -          | kt-cell：右侧 value 插槽（优先于 value 属性） |
| `title`   | -          | kt-cell：标题插槽                             |
| `default` | -          | kt-cell-group：单元格内容                     |
| `title`   | -          | kt-cell-group：分组标题插槽                   |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型               | 来源文件                 |
| ------------------ | ------------------------ |
| `KtCellProps`      | `kt-cell/types.ts`       |
| `KtCellGroupProps` | `kt-cell/types.ts`       |
| `KtCellGroupProps` | `kt-cell-group/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明 |
| -------------- | ---------------------- | ----------- |
| Android        | 代码已实现，待真机验收 | —           |
| iOS            | 代码已实现，待真机验收 | —           |
| HarmonyOS next | 代码已实现，待真机验收 | —           |
| Web / H5       | 已验收 A（87fcdb4）    | —           |
| 微信小程序     | 代码已实现，待真机验收 | —           |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
