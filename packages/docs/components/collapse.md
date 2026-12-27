---
demoRoute: collapse
demoGroup: collapse
---

# Collapse 折叠面板

标签：`<kt-collapse>` · `<kt-collapse-item>` · 分组：展示组件

折叠面板，支持手风琴（数组 v-model 或单值 v-model:active）、多开、禁用与自定义标题插槽。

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
<kt-collapse v-model="active">
  <kt-collapse-item name="1" title="折叠标题" value="内容">
    <text>折叠内容区</text>
  </kt-collapse-item>
</kt-collapse>
```

## 代码演示 {#demos}

### 基础用法 {#demo-basic}

v-model 为 string[]，点击标题切换。

<KtDemo title="基础用法" route="collapse" group="collapse" block="basic">

```vue
<kt-collapse v-model="active">
  <kt-collapse-item name="1" title="标题一" value="内容">内容</kt-collapse-item>
  <kt-collapse-item name="2" title="带描述" label="描述信息">内容</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

### 默认展开 {#demo-default-open}

v-model 初值 `['1']` 即可默认展开。

<KtDemo title="默认展开" route="collapse" group="collapse" block="default-open">

```vue
<kt-collapse v-model="activeDefault">
  <kt-collapse-item name="1" title="默认展开项" value="内容">初始即展开</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

### 禁用 {#demo-disabled}

disabled 项不透明度 0.5 且不响应点击。

<KtDemo title="禁用" route="collapse" group="collapse" block="disabled">

```vue
<kt-collapse-item name="d1" title="禁用项" disabled>不会展开</kt-collapse-item>
```

</KtDemo>

### 手风琴模式 {#demo-accordion}

accordion：同时只展开一项（v-model 仍为 string[]）。

<KtDemo title="手风琴模式" route="collapse" group="collapse" block="accordion">

```vue
<kt-collapse v-model="active2" accordion>
  <kt-collapse-item name="a" title="手风琴 1">内容</kt-collapse-item>
  <kt-collapse-item name="b" title="手风琴 2">内容</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

### 手风琴单值 v-model:active {#demo-accordion-active}

accordion 场景可用 `active` / `update:active`（`v-model:active`）直接绑定单个 string；原数组 v-model 保留且同步，空字符串表示全部收起，不依赖 DOM 测量。

<KtDemo title="手风琴单值 v-model:active" route="collapse" group="collapse" block="accordion-active">

```vue
<kt-collapse v-model:active="activeName" accordion>
  <kt-collapse-item name="a" title="手风琴 1">内容</kt-collapse-item>
  <kt-collapse-item name="b" title="手风琴 2">内容</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

### 多开 + 无边框 + 图标 {#demo-multi}

border=false，左侧 icon。

<KtDemo title="多开 + 无边框 + 图标" route="collapse" group="collapse" block="multi">

```vue
<kt-collapse v-model="active3" :border="false">
  <kt-collapse-item name="a" title="项 A" icon="setting">A 内容</kt-collapse-item>
  <kt-collapse-item name="b" title="项 B" icon="user">B 内容</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数          | 说明                                                                                             | 类型       | 默认值                 |
| ------------- | ------------------------------------------------------------------------------------------------ | ---------- | ---------------------- |
| `model-value` | 展开项名称数组（v-model）；始终为数组，accordion 模式下只保留一项                                | `string[]` | `() => [] as string[]` |
| `active`      | accordion 模式下的单值激活项，支持 v-model:active；非空时优先于 modelValue，空字符串表示全部收起 | `string`   | `''`                   |
| `accordion`   | 手风琴模式：同时只展开一项，默认 false                                                           | `boolean`  | `false`                |
| `border`      | 绘制分隔线（容器顶边 + 每项底边），默认 true                                                     | `boolean`  | `true`                 |
| `name`        | 该项唯一名称（必填）                                                                             | `string`   | `''`                   |
| `title`       | 标题文字                                                                                         | `string`   | `''`                   |
| `label`       | 标题下方描述文字                                                                                 | `string`   | `''`                   |
| `value`       | 右侧内容文字                                                                                     | `string`   | `''`                   |
| `icon`        | 左侧图标名称                                                                                     | `string`   | `''`                   |
| `is-link`     | 显示展开箭头，默认 true                                                                          | `boolean`  | `true`                 |
| `disabled`    | 禁用切换：不透明度 0.5，不触发事件                                                               | `boolean`  | `false`                |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名              | 回调参数                                  | 说明                                                               |
| ------------------- | ----------------------------------------- | ------------------------------------------------------------------ |
| `update:modelValue` | `(value: string[]) => void`               | kt-collapse：v-model（始终为数组）                                 |
| `update:active`     | `(name: string) => void`                  | kt-collapse：accordion 单值 v-model:active（空字符串表示全部收起） |
| `change`            | `(name: string, active: boolean) => void` | kt-collapse：展开状态变化                                          |
| `open`              | `(name: string) => void`                  | kt-collapse：某项展开                                              |
| `close`             | `(name: string) => void`                  | kt-collapse：某项收起                                              |
| `clickTitle`        | `(name: string) => void`                  | kt-collapse-item：点击标题                                         |

### Slots {#slots}

| 名称      | 作用域参数 | 说明                         |
| --------- | ---------- | ---------------------------- |
| `default` | -          | kt-collapse-item：折叠内容   |
| `title`   | -          | kt-collapse-item：标题插槽   |
| `value`   | -          | kt-collapse-item：右侧值插槽 |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型                  | 来源文件                    |
| --------------------- | --------------------------- |
| `KtCollapseProps`     | `kt-collapse/types.ts`      |
| `KtCollapseItemProps` | `kt-collapse-item/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                                    | 差异 / 说明                                                                                                                                                |
| -------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收                  | 无高度动画：箭头 rotate(180deg) 与内容 0.2s 透明度渐显逐端真机验证；accordion 单值 v-model:active 与数组 v-model 并存（非空 active 优先），不依赖 DOM 测量 |
| iOS            | 代码已实现，待真机验收                  | 无高度动画：箭头 rotate(180deg) 与内容 0.2s 透明度渐显逐端真机验证；accordion 单值 v-model:active 与数组 v-model 并存（非空 active 优先），不依赖 DOM 测量 |
| HarmonyOS next | 代码已实现，待真机验收                  | 无高度动画：箭头 rotate(180deg) 与内容 0.2s 透明度渐显逐端真机验证；accordion 单值 v-model:active 与数组 v-model 并存（非空 active 优先），不依赖 DOM 测量 |
| Web / H5       | 已验收 A（87fcdb4 基线）；P2 新增待验收 | P2 新增（#22）accordion 单值 v-model:active 未随 87fcdb4 基线重新验收，按代码已实现待验收；其余差异同上                                                    |
| 微信小程序     | 代码已实现，待真机验收                  | 无高度动画：箭头 rotate(180deg) 与内容 0.2s 透明度渐显逐端真机验证；accordion 单值 v-model:active 与数组 v-model 并存（非空 active 优先），不依赖 DOM 测量 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                                             |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| #1  | Collapse 数组 `v-model` 固定为 `string[]`（accordion 也只保留一项，仍传数组）；accordion 额外提供单值 `v-model:active`，两者并存，不引入联合类型 |

## 常见问题 {#faq}

### accordion 场景如何绑定单个值？ {#faq-1}

使用 `v-model:active`（`active` / `update:active`）直接绑定单个 string；原数组 `v-model` 仍保留并同步，二者不会合并为联合类型。空字符串表示全部收起。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
