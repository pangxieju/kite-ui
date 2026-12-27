---
demoRoute: swipe-cell
demoGroup: swipe-cell
---

# SwipeCell 滑动单元格

标签：`<kt-swipe-cell>` · 分组：反馈组件

滑动单元格，支持左右操作插槽、滑动阻尼与回弹、before-close 拦截与 open/close 方法/事件。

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
<kt-swipe-cell name="demo" @click="onClick" @open="onOpen" @close="onClose">
  <template v-slot:right>
    <view class="action">删除</view>
  </template>
  <kt-cell title="滑动单元格" label="左滑显示操作按钮" />
</kt-swipe-cell>
```

## 代码演示 {#demos}

### 基础用法 {#demo-basic}

左滑露出右侧操作按钮，点按触发 click 事件。

<KtDemo title="基础用法" route="swipe-cell" group="swipe-cell" block="basic">

```vue
<kt-swipe-cell @click="onClick" @open="onOpen" @close="onClose">
  <template v-slot:right>
    <view class="action">删除</view>
  </template>
  <kt-cell title="滑动单元格" label="左滑显示操作按钮" />
</kt-swipe-cell>
```

</KtDemo>

### 左右双向操作 {#demo-left}

同时提供 left / right 具名插槽。

<KtDemo title="左右双向操作" route="swipe-cell" group="swipe-cell" block="left">

```vue
<kt-swipe-cell>
  <template v-slot:left><view class="action">收藏</view></template>
  <template v-slot:right><view class="action">删除</view></template>
  <kt-cell title="左右滑动展开操作" />
</kt-swipe-cell>
```

</KtDemo>

### before-close 拦截 {#demo-before-close}

before-close 返回 false 时阻止关闭并回弹。

<KtDemo title="before-close 拦截" route="swipe-cell" group="swipe-cell" block="before-close">

```vue
<kt-swipe-cell :before-close="beforeClose">
  <template v-slot:right><view class="action">删除</view></template>
  <kt-cell title="before-close 拦截示例" />
</kt-swipe-cell>
```

</KtDemo>

### 通过方法控制 {#demo-methods}

ref 调用 open('right') / close() 并监听 open / close 事件。

<KtDemo title="通过方法控制" route="swipe-cell" group="swipe-cell" block="methods">

```vue
<kt-swipe-cell ref="cellRef" @open="onOpen" @close="onClose">
  <template v-slot:right><view class="action">删除</view></template>
  <kt-cell title="滑动单元格" />
</kt-swipe-cell>
<kt-button @click="cellRef.open('right')">打开右侧</kt-button>
```

</KtDemo>

### 禁用 {#demo-disabled}

disabled 时不可滑动，也不触发 click。

<KtDemo title="禁用" route="swipe-cell" group="swipe-cell" block="disabled">

```vue
<kt-swipe-cell disabled>
  <template v-slot:right><view class="action">删除</view></template>
  <kt-cell title="禁用滑动" />
</kt-swipe-cell>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数           | 说明                                                        | 类型                                                             | 默认值      |
| -------------- | ----------------------------------------------------------- | ---------------------------------------------------------------- | ----------- |
| `name`         | 标识符，通过 open / close / click 载荷回传                  | `string`                                                         | `''`        |
| `disabled`     | 禁用滑动与操作按钮点击，默认 false                          | `boolean`                                                        | `false`     |
| `left-width`   | 左侧操作面板宽度（px）；未传时异步 createSelectorQuery 测量 | `number`                                                         | `0`         |
| `right-width`  | 右侧操作面板宽度（px）；未传时异步 createSelectorQuery 测量 | `number`                                                         | `0`         |
| `before-close` | 关闭前回调，返回 false（或 resolve false）可阻止关闭        | `(position: KtSwipeCellPosition) => boolean \| Promise<boolean>` | `undefined` |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名  | 回调参数                                       | 说明                             |
| ------- | ---------------------------------------------- | -------------------------------- |
| `open`  | `(payload: { position, name }) => void`        | 展开某一侧面板                   |
| `close` | `(payload: { position, name }) => void`        | 关闭面板（受 before-close 约束） |
| `click` | `(payload: { position, name, event }) => void` | 点击左侧/右侧按钮或单元格        |

### Slots {#slots}

| 名称      | 作用域参数 | 说明         |
| --------- | ---------- | ------------ |
| `default` | -          | 单元格内容   |
| `left`    | -          | 左侧操作面板 |
| `right`   | -          | 右侧操作面板 |

### 方法 {#methods}

| 方法名            | 类型 | 说明                                 |
| ----------------- | ---- | ------------------------------------ |
| `open(position?)` | -    | 展开指定侧（默认 right）             |
| `close()`         | -    | 关闭当前面板（受 before-close 约束） |

### 类型定义 {#types}

| 类型                      | 来源文件                 |
| ------------------------- | ------------------------ |
| `KtSwipeCellPosition`     | `kt-swipe-cell/types.ts` |
| `KtSwipeCellOpenPayload`  | `kt-swipe-cell/types.ts` |
| `KtSwipeCellClickPayload` | `kt-swipe-cell/types.ts` |
| `KtSwipeCellProps`        | `kt-swipe-cell/types.ts` |
| `KtSwipeCellExpose`       | `kt-swipe-cell/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。本组件为新增组件，五端均为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                                                      |
| -------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 手势用 @touchmove 位移差值锁定方向，纵向手势交页面滚动；面板宽度优先 left-width/right-width，未传时异步 createSelectorQuery 测量 |
| iOS            | 代码已实现，待真机验收 | 手势用 @touchmove 位移差值锁定方向，纵向手势交页面滚动；面板宽度优先 left-width/right-width，未传时异步 createSelectorQuery 测量 |
| HarmonyOS next | 代码已实现，待真机验收 | 触摸坐标以 clientX/clientY 为准，方向锁定一致；异步测量不可用时请显式传 left-width/right-width                                   |
| Web / H5       | 代码已实现，待真机验收 | 手势用 @touchmove 位移差值锁定方向，纵向手势交页面滚动；面板宽度优先 left-width/right-width，未传时异步 createSelectorQuery 测量 |
| 微信小程序     | 代码已实现，待真机验收 | 无法阻止滚动穿透，横向锁定后可能轻微带动页面滚动（B 级）                                                                         |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                          |
| --- | ----------------------------------------------------------------------------------------------------------------------------- |
| #17 | SwipeCell 不依赖同步 DOM 测量：面板宽度优先 left-width/right-width，未传异步 createSelectorQuery 测量；纵向滚动由方向锁定避让 |

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
