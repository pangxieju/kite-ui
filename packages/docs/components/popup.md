---
demoRoute: popup
demoGroup: popup
---

# Popup 弹出层

标签：`<kt-popup>` · 分组：基础组件

遮罩与弹出面板，支持 center / bottom / top / left / right 五个方向与进出场动效。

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
<kt-popup v-model:show="show" position="bottom">
  <view>弹层内容</view>
</kt-popup>
```

## 代码演示 {#demos}

### 弹出位置 {#demo-position}

center / bottom / top / left / right，圆角与安全区自动处理。

<KtDemo title="弹出位置" route="popup" group="popup" block="position">

```vue
<kt-popup v-model:show="centerShow" position="center">居中内容</kt-popup>
<kt-popup v-model:show="bottomShow" position="bottom">底部内容</kt-popup>
<kt-popup v-model:show="topShow" position="top">顶部内容</kt-popup>
```

</KtDemo>

### 圆角与直角 {#demo-round}

round 默认 false（直角）；round=true 为圆角面板。

<KtDemo title="圆角与直角" route="popup" group="popup" block="round">

```vue
<kt-popup v-model:show="show" position="center" :round="true">
  <view>圆角弹层</view>
</kt-popup>
```

</KtDemo>

### 遮罩与关闭事件 {#demo-overlay}

close-on-click-overlay=false 时必须点按钮关闭；open / closed / clickOverlay 事件。

<KtDemo title="遮罩与关闭事件" route="popup" group="popup" block="overlay">

```vue
<kt-popup
  v-model:show="show"
  position="bottom"
  :close-on-click-overlay="false"
  @open="onOpen"
  @closed="onClosed"
  @click-overlay="onClickOverlay"
>...</kt-popup>
```

</KtDemo>

### 动效时长 {#demo-options}

duration 单位秒，0 为立即显隐。

<KtDemo title="动效时长" route="popup" group="popup" block="options">

```vue
<kt-popup v-model:show="show" :duration="0">立即显示</kt-popup>
```

</KtDemo>

### 可关闭 {#demo-closeable}

closeable 在右上角显示 22px 关闭图标，点击触发 close 并关闭弹层。

<KtDemo title="可关闭" route="popup" group="popup" block="closeable">

```vue
<kt-popup v-model:show="show" position="center" :round="true" closeable @close="onClose">
  <view>可关闭弹层</view>
</kt-popup>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数                     | 说明                                                        | 类型              | 默认值     |
| ------------------------ | ----------------------------------------------------------- | ----------------- | ---------- |
| `show`                   | 是否显示，支持 v-model:show                                 | `boolean`         | `false`    |
| `position`               | 弹层位置：center / bottom / top / left / right，默认 center | `KtPopupPosition` | `'center'` |
| `round`                  | 面板圆角，默认 false                                        | `boolean`         | `false`    |
| `overlay`                | 是否渲染遮罩，默认 true                                     | `boolean`         | `true`     |
| `close-on-click-overlay` | 点击遮罩是否关闭，默认 true                                 | `boolean`         | `true`     |
| `closeable`              | 右上角是否显示关闭图标，默认 false                          | `boolean`         | `false`    |
| `close-icon`             | 关闭图标名称（内置图标集），默认 close                      | `string`          | `'close'`  |
| `duration`               | 动效时长（秒），0 为立即显隐，默认 0.3                      | `number`          | `0.3`      |
| `overlay-style`          | 遮罩自定义样式（如背景色），默认使用 --kt-overlay-color     | `string`          | `''`       |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名         | 回调参数                   | 说明                                          |
| -------------- | -------------------------- | --------------------------------------------- |
| `update:show`  | `(value: boolean) => void` | v-model:show 更新                             |
| `open`         | `() => void`               | 开始打开                                      |
| `opened`       | `() => void`               | 打开动画结束                                  |
| `close`        | `() => void`               | 开始关闭                                      |
| `closed`       | `() => void`               | 关闭动画结束                                  |
| `clickOverlay` | `() => void`               | 点击遮罩（close-on-click-overlay 为 true 时） |

### Slots {#slots}

| 名称      | 作用域参数 | 说明     |
| --------- | ---------- | -------- |
| `default` | -          | 弹层内容 |

### 方法 {#methods}

| 方法名    | 类型 | 说明                          |
| --------- | ---- | ----------------------------- |
| `open()`  | -    | 打开弹层（不改变 props.show） |
| `close()` | -    | 关闭弹层（不改变 props.show） |

### 类型定义 {#types}

| 类型              | 来源文件            |
| ----------------- | ------------------- |
| `KtPopupPosition` | `kt-popup/types.ts` |
| `KtPopupProps`    | `kt-popup/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

| 名称                | 默认值 | 说明                                   |
| ------------------- | ------ | -------------------------------------- |
| `--kt-popup-radius` | `16px` | bottom / top / left / right 弹层的圆角 |

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                      |
| -------------- | ---------------------- | ---------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | fixed 全屏层级、transform 位移动效、遮罩点击与安全区逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | fixed 全屏层级、transform 位移动效、遮罩点击与安全区逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | fixed 全屏层级、transform 位移动效、遮罩点击与安全区逐端真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | fixed 全屏层级、transform 位移动效、遮罩点击与安全区逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | fixed 全屏层级、transform 位移动效、遮罩点击与安全区逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                            |
| --- | ----------------------------------------------------------------------------------------------- |
| #12 | Popup 关闭图标位置固定右上角，不提供 close-icon-position（closeable / close-icon 与 Vant 一致） |

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
