---
demoRoute: display
demoGroup: text
---

# Typography Text 文本

标签：`<kt-text>` · 分组：展示组件

语义色与字重的文本呈现组件，支持字号档位、单行/多行省略（rows=2/3）。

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
<kt-text type="secondary" text="次要文本" />
<kt-text type="strong" size="xl" text="强调标题" />
<kt-text ellipsis text="很长很长的一段单行省略文本" />
<kt-text ellipsis :rows="2" text="很长很长的一段两行省略文本" />
```

## 代码演示 {#demos}

### 类型与样式 {#demo-text-basic}

type 支持 default / primary / success / warning / danger / secondary / plain / strong / italic。

<KtDemo title="类型与样式" route="display" group="text" block="text-basic">

```vue
<kt-text type="primary" text="primary 主色文本" />
<kt-text type="secondary" text="secondary 次要文本" />
<kt-text type="strong" size="xl" text="strong 强调标题" />
```

</KtDemo>

### 字号 {#demo-text-sizes}

xs~display 档位或数字 px。

<KtDemo title="字号" route="display" group="text" block="text-sizes">

```vue
<kt-text size="xs" text="xs 10" />
<kt-text size="lg" text="lg 16" />
<kt-text size="xxl" text="xxl 20" />
<kt-text :size="24" text="24px" />
```

</KtDemo>

### 单行省略 {#demo-text-clamp}

ellipsis + rows 默认 1：单行省略。

<KtDemo title="单行省略" route="display" group="text" block="text-clamp">

```vue
<kt-text ellipsis text="这是一段很长很长很长很长很长很长的文本，用于验证单行省略号效果" />
```

</KtDemo>

### 两行省略 {#demo-text-clamp-2}

ellipsis + rows=2；超过两行显示省略号（不支持 max-lines 的端降级单行）。

<KtDemo title="两行省略" route="display" group="text" block="text-clamp-2">

```vue
<kt-text
  ellipsis
  :rows="2"
  text="两行省略：这是一段很长很长很长很长很长很长很长很长很长的文本，用于验证两行省略号效果"
/>
```

</KtDemo>

### 三行省略 {#demo-text-clamp-3}

ellipsis + rows=3；超过三行显示省略号（不支持 max-lines 的端降级单行）。

<KtDemo title="三行省略" route="display" group="text" block="text-clamp-3">

```vue
<kt-text
  ellipsis
  :rows="3"
  text="三行省略：这是一段很长很长很长很长很长很长很长很长很长很长很长很长很长的文本，用于验证三行省略号效果"
/>
```

</KtDemo>

### 禁用 {#demo-text-disabled}

type=disabled 使用 --kt-text-color-4。

<KtDemo title="禁用" route="display" group="text" block="text-disabled">

```vue
<kt-text type="disabled" text="disabled 禁用文本" />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数       | 说明                                                                                                                       | 类型         | 默认值      |
| ---------- | -------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- |
| `type`     | 语义色/字重：default / primary / success / warning / danger / secondary / plain / disabled / strong / italic，默认 default | `KtTextType` | `'default'` |
| `size`     | 字号档位（xs~display）或数字 px，默认 md（14px）                                                                           | `KtTextSize` | `'md'`      |
| `ellipsis` | 单行省略（默认）；配合 rows&gt;1 可多行省略                                                                                | `boolean`    | `false`     |
| `rows`     | 省略行数；ellipsis=true 时生效，默认 1；非法值归一为 1                                                                     | `number`     | `1`         |
| `text`     | 文本内容（默认插槽的替代写法）                                                                                             | `string`     | `''`        |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

_无_

### Slots {#slots}

| 名称      | 作用域参数 | 说明                         |
| --------- | ---------- | ---------------------------- |
| `default` | -          | 文本内容（优先于 text 属性） |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型          | 来源文件           |
| ------------- | ------------------ |
| `KtTextType`  | `kt-text/types.ts` |
| `KtTextSize`  | `kt-text/types.ts` |
| `KtTextProps` | `kt-text/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                |
| -------------- | ---------------------- | ------------------------------------------------------------------------------------------ |
| Android        | 代码已实现，待真机验收 | 多行省略依赖文本 max-lines 原生属性；不生效端降级为单行省略（B 级）；italic 斜体待真机验证 |
| iOS            | 代码已实现，待真机验收 | 多行省略依赖文本 max-lines 原生属性；不生效端降级为单行省略（B 级）；italic 斜体待真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 多行省略依赖文本 max-lines 原生属性；不生效端降级为单行省略（B 级）；italic 斜体待真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | 多行省略依赖文本 max-lines 原生属性；不生效端降级为单行省略（B 级）；italic 斜体待真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 多行省略依赖文本 max-lines 原生属性；不生效端降级为单行省略（B 级）；italic 斜体待真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                       |
| --- | -------------------------------------------------------------------------------------------------------------------------- |
| #9  | Typography 支持单行 `ellipsis` 与 `rows>1` 多行省略（原生 `max-lines`）；不支持端降级为单行省略（B 级）；`type` 为单值枚举 |

## 常见问题 {#faq}

### `kt-text` 支持多行省略吗？ {#faq-1}

支持。设置 `ellipsis` 并传入 `rows`（如 `:rows="2"`）即可按行省略；若某端/设备不支持原生 `max-lines`，会降级为单行省略（B 级差异），不会完整展开全部文本。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
