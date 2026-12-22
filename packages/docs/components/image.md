# Image 图片

图片组件，支持填充模式、圆角/圆形、懒加载与加载中/失败占位。

标签：`<kt-image>` · 分组：展示组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="基础与 fit" route="media" block="image-basic" desc="fit 支持 fill / contain / cover（none、scale-down 近似映射到 uni image mode）。">

```vue
<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="fill" radius="4" />
<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="contain" radius="4" />
<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="cover" radius="4" />
```

</KtDemo>

<KtDemo title="圆角与圆形" route="media" block="image-round" desc="radius 数值圆角；round 为 50% 圆形。">

```vue
<kt-image src="/static/demo-image.png" :width="120" :height="80" radius="8" />
<kt-image src="/static/demo-image.png" :width="80" :height="80" round />
```

</KtDemo>

<KtDemo title="加载与失败占位" route="media" block="image-loading-error" desc="加载中显示内置占位；失败显示失败占位并触发 error；lazy-load 仅在 page / scroll-view 内生效。">

```vue
<kt-image src="/static/not-exists.png" :width="100" :height="100" @error="onError" />
<kt-image src="/static/demo-image.png" :width="120" :height="80" :lazy-load="true" />
```

</KtDemo>

<KtDemo title="自定义插槽" route="media" block="image-slots" desc="#error 插槽自定义失败占位（首期无 #loading 插槽）。">

```vue
<kt-image src="/static/not-exists.png" :width="100" :height="100">
  <template v-slot:error><text>加载失败</text></template>
</kt-image>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数           | 说明                                                                                                               | 类型               | 默认值    |
| -------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------ | --------- |
| `src`          | Image URL.                                                                                                         | `string`           | `''`      |
| `width`        | Width: number (px) or CSS length. Default 100%.                                                                    | `string \| number` | `'100%'`  |
| `height`       | Height: number (px) or CSS length. Default 160px.                                                                  | `string \| number` | `'160px'` |
| `fit`          | Object-fit equivalent. Default "fill". Note: none / scale-down are mapped to uni image modes (center / aspectFit). | `KtImageFit`       | `'fill'`  |
| `radius`       | Corner radius: number (px) or CSS length, or "max" for a pill. Default 0.                                          | `string \| number` | `0`       |
| `round`        | Circular image (50% radius).                                                                                       | `boolean`          | `false`   |
| `lazy-load`    | Lazy load (only effective inside page / scroll-view on supported platforms).                                       | `boolean`          | `false`   |
| `show-loading` | Show a loading indicator while the image loads. Default true.                                                      | `boolean`          | `true`    |
| `show-error`   | Show the error state when loading fails. Default true.                                                             | `boolean`          | `true`    |
| `alt`          | Accessibility text (used as alt where supported).                                                                  | `string`           | `''`      |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

| 事件  | 回调参数           | 说明         |
| ----- | ------------------ | ------------ |
| load  | (event) =&gt; void | 图片加载完成 |
| error | (event) =&gt; void | 图片加载失败 |
| click | (event) =&gt; void | 点击图片     |

### Slots

| 名称  | 说明                   |
| ----- | ---------------------- |
| error | 加载失败时的自定义占位 |

### 方法

_无_

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                                                          |
| -------------- | ---------------------- | ---------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | fit 映射到 uni image mode（none→center、scale-down→aspectFit），@load/@error、lazy-load 逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | fit 映射到 uni image mode（none→center、scale-down→aspectFit），@load/@error、lazy-load 逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | fit 映射到 uni image mode（none→center、scale-down→aspectFit），@load/@error、lazy-load 逐端真机验证 |
| Web / H5       | 代码已实现，待真机验收 | fit 映射到 uni image mode（none→center、scale-down→aspectFit），@load/@error、lazy-load 逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | fit 映射到 uni image mode（none→center、scale-down→aspectFit），@load/@error、lazy-load 逐端真机验证 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
