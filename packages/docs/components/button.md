---
demoRoute: button
demoGroup: button
---

# Button 按钮

标签：`<kt-button>` · 分组：基础组件

按钮用于触发操作，支持类型、尺寸、朴素、圆角、加载与禁用。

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
<kt-button type="primary" @click="onClick">主要按钮</kt-button>
<kt-button type="primary" plain round>朴素圆角</kt-button>
<kt-button type="primary" :loading="loading" loading-text="提交中">提交</kt-button>
```

## 代码演示 {#demos}

### 按钮类型 {#demo-types}

type 支持 default / primary / success / warning / danger / text。

<KtDemo title="按钮类型" route="button" group="button" block="types">

```vue
<kt-button type="default">Default</kt-button>
<kt-button type="primary">Primary</kt-button>
<kt-button type="success">Success</kt-button>
<kt-button type="warning">Warning</kt-button>
<kt-button type="danger">Danger</kt-button>
<kt-button type="text">Text</kt-button>
```

</KtDemo>

### 朴素按钮 {#demo-plain}

plain：透明底 + 类型色边框与文字。

<KtDemo title="朴素按钮" route="button" group="button" block="plain">

```vue
<kt-button type="primary" plain>Primary</kt-button>
<kt-button type="success" plain>Success</kt-button>
<kt-button type="danger" plain>Danger</kt-button>
```

</KtDemo>

### 按钮尺寸 {#demo-sizes}

large 50 / default 44 / small 32 / mini 24。

<KtDemo title="按钮尺寸" route="button" group="button" block="sizes">

```vue
<kt-button type="primary" size="large">Large</kt-button>
<kt-button type="primary">Default</kt-button>
<kt-button type="primary" size="small">Small</kt-button>
<kt-button type="primary" size="mini">Mini</kt-button>
```

</KtDemo>

### 形状与图标按钮 {#demo-shape}

round 胶囊、square 直角、block 通栏、icon-only 仅图标。

<KtDemo title="形状与图标按钮" route="button" group="button" block="shape">

```vue
<kt-button type="primary" round>Round</kt-button>
<kt-button type="primary" square>Square</kt-button>
<kt-button type="primary" icon-only icon="search" />
<kt-button type="primary" block>通栏按钮</kt-button>
```

</KtDemo>

### 图标与加载 {#demo-icon-loading}

icon 前置图标；loading 时显示加载指示且不触发 click。

<KtDemo title="图标与加载" route="button" group="button" block="icon-loading">

```vue
<kt-button type="primary" icon="search">搜索</kt-button>
<kt-button type="primary" :loading="loading" loading-text="提交中">提交</kt-button>
```

</KtDemo>

### 禁用 {#demo-disabled-block}

disabled：不透明度 0.5，不派发 click。

<KtDemo title="禁用" route="button" group="button" block="disabled-block">

```vue
<kt-button type="primary" disabled>Disabled</kt-button>
<kt-button type="primary" plain disabled>Plain Disabled</kt-button>
```

</KtDemo>

### 自定义颜色 {#demo-color}

首期无 color prop，用 custom-style 覆盖背景（Vant 差异见条目说明）。

<KtDemo title="自定义颜色" route="button" group="button" block="color">

```vue
<kt-button
  type="primary"
  custom-style="background-color: var(--kt-warning-color);"
>Warning 背景</kt-button>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数           | 说明                                                                          | 类型           | 默认值      |
| -------------- | ----------------------------------------------------------------------------- | -------------- | ----------- |
| `type`         | 按钮类型：default / primary / success / warning / danger / text，默认 default | `KtButtonType` | `'default'` |
| `size`         | 尺寸档位：mini 24px / small 32px / default 44px / large 50px，默认 default    | `KtButtonSize` | `'default'` |
| `plain`        | 朴素按钮：透明底 + 当前类型色边框与文字                                       | `boolean`      | `false`     |
| `round`        | 胶囊圆角（--kt-radius-max）                                                   | `boolean`      | `false`     |
| `square`       | 直角（无圆角）                                                                | `boolean`      | `false`     |
| `block`        | 通栏宽度 100%                                                                 | `boolean`      | `false`     |
| `icon-only`    | 仅图标方形按钮（不渲染文字与默认插槽）                                        | `boolean`      | `false`     |
| `icon`         | 前置图标名称（内置图标集）                                                    | `string`       | `''`        |
| `text`         | 按钮文案；提供默认插槽时以插槽为准                                            | `string`       | `''`        |
| `loading`      | 加载中：显示加载指示并忽略点击                                                | `boolean`      | `false`     |
| `loading-text` | 加载中显示的文案（默认沿用 text）                                             | `string`       | `''`        |
| `disabled`     | 禁用态：不透明度 0.5，不派发 click                                            | `boolean`      | `false`     |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名  | 回调参数          | 说明                         |
| ------- | ----------------- | ---------------------------- |
| `click` | `(event) => void` | 点击按钮；禁用或加载中不触发 |

### Slots {#slots}

| 名称      | 作用域参数 | 说明                         |
| --------- | ---------- | ---------------------------- |
| `default` | -          | 按钮文案（优先于 text 属性） |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型            | 来源文件             |
| --------------- | -------------------- |
| `KtButtonType`  | `kt-button/types.ts` |
| `KtButtonSize`  | `kt-button/types.ts` |
| `KtButtonProps` | `kt-button/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                           |
| -------------- | ---------------------- | ----------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | —                                                     |
| iOS            | 代码已实现，待真机验收 | —                                                     |
| HarmonyOS next | 代码已实现，待真机验收 | —                                                     |
| Web / H5       | 已验收 A（87fcdb4）    | —                                                     |
| 微信小程序     | 代码已实现，待真机验收 | loading 旋转依赖 transform 动画，受限端降级为静态圆环 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。

## 常见问题 {#faq}

### 如何自定义按钮颜色？ {#faq-1}

首期没有 `color` 属性，可用 `custom-style="background-color: ..."`，或在容器上覆盖 `--kt-primary-color`。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
