---
demoRoute: form
demoGroup: input
---

# Input 输入框（轻量）

标签：`<kt-input>` · 分组：表单组件

kt-field 的薄封装：转发 input 子集 props 与 update:modelValue / focus / blur / clear / 左右图标点击，无 label / rules / 校验 / 错误。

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
<kt-input v-model="keyword" placeholder="搜索内容" left-icon="search" clearable />
```

## 代码演示 {#demos}

### kt-input 输入框 {#demo-input}

kt-input 为 kt-field 的薄封装，无 label / 校验 / 错误

<KtDemo title="kt-input 输入框" route="form" group="input" block="input">

```vue
<kt-input v-model="keyword" placeholder="Search content" left-icon="search" clearable />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数                  | 说明                                             | 类型                  | 默认值     |
| --------------------- | ------------------------------------------------ | --------------------- | ---------- |
| `model-value`         | 输入值（v-model），总是字符串                    | `string`              | `''`       |
| `type`                | 输入类型 text/number/digit/tel/password/textarea | `KtInputType`         | `'text'`   |
| `placeholder`         | 占位文案                                         | `string`              | `''`       |
| `maxlength`           | 最大长度；-1 不限                                | `number`              | `-1`       |
| `show-word-limit`     | 显示字数统计 n/maxlength                         | `boolean`             | `false`    |
| `clearable`           | 显示清除图标                                     | `boolean`             | `false`    |
| `clear-trigger`       | focus = 聚焦且非空显示；always = 非空即显示      | `KtInputClearTrigger` | `'focus'`  |
| `clear-icon`          | 清除图标名（默认 close）                         | `string`              | `'close'`  |
| `left-icon`           | 左图标名（18px）                                 | `string`              | `''`       |
| `right-icon`          | 右图标名（18px，text-2 色）                      | `string`              | `''`       |
| `border`              | 底部 1px 分割线（默认 true）                     | `boolean`             | `true`     |
| `size`                | 尺寸档位 normal / large                          | `KtInputSize`         | `'normal'` |
| `disabled`            | 禁用                                             | `boolean`             | `false`    |
| `readonly`            | 只读                                             | `boolean`             | `false`    |
| `input-align`         | 输入文字对齐（默认 left）                        | `KtFieldTextAlign`    | `'left'`   |
| `autosize`            | textarea 自动增高（非 textarea 忽略）            | `boolean`             | `false`    |
| `autosize-min-height` | 自动增高最小高度 px；0 用 min-height 60          | `number`              | `0`        |
| `autosize-max-height` | 自动增高最大高度 px；0 不限                      | `number`              | `0`        |
| `rows`                | textarea 初始行数；0 用组件默认                  | `number`              | `0`        |
| `autocapitalize`      | 透传 H5 原生 autocapitalize；非 H5 忽略          | `string`              | `''`       |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名              | 回调参数                  | 说明                  |
| ------------------- | ------------------------- | --------------------- |
| `update:modelValue` | `(value: string) => void` | 输入变化 / 清除后派发 |
| `focus`             | `(value: string) => void` | 聚焦                  |
| `blur`              | `(value: string) => void` | 失焦                  |
| `clear`             | `() => void`              | 点击清除              |
| `clickLeftIcon`     | `(value: string) => void` | 点击左图标            |
| `clickRightIcon`    | `(value: string) => void` | 点击右图标            |

### Slots {#slots}

_无_

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型                  | 来源文件            |
| --------------------- | ------------------- |
| `KtInputType`         | `kt-input/types.ts` |
| `KtInputSize`         | `kt-input/types.ts` |
| `KtInputClearTrigger` | `kt-input/types.ts` |
| `KtInputProps`        | `kt-input/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。本组件为新增组件，五端均为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                               |
| -------------- | ---------------------- | --------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 复用 kt-field 原生输入，键盘类型与 clear 图标逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | 复用 kt-field 原生输入，键盘类型与 clear 图标逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 复用 kt-field 原生输入，键盘类型与 clear 图标逐端真机验证 |
| Web / H5       | 代码已实现，待真机验收 | 复用 kt-field 原生输入，键盘类型与 clear 图标逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 复用 kt-field 原生输入，键盘类型与 clear 图标逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                                                                                                                |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #22 | Input 为 kt-field 的薄封装（无 label / rules / 校验 / 错误），只转发 input 子集 props 与 `update:modelValue` / `focus` / `blur` / `clear` / 左右图标点击；不暴露 `name` / `label` / `rules` / `error` / `validator` |

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
