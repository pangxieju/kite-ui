---
demoRoute: media
demoGroup: image
---

# Image 图片

标签：`<kt-image>` · 分组：基础组件

图片组件，支持填充模式、圆角/圆形、懒加载与加载中/失败占位。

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
<kt-image src="/static/demo-image.png" :width="120" :height="80" radius="8" />
<kt-image src="/static/demo-image.png" :width="80" :height="80" round fit="cover" />
<kt-image src="/static/not-exists.png" :width="100" :height="100" @error="onError" />
```

## 代码演示 {#demos}

### 基础与 fit {#demo-image-basic}

fit 支持 fill / contain / cover（none、scale-down 近似映射到 uni image mode）。

<KtDemo title="基础与 fit" route="media" group="image" block="image-basic">

```vue
<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="fill" radius="4" />
<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="contain" radius="4" />
<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="cover" radius="4" />
```

</KtDemo>

### 圆角与圆形 {#demo-image-round}

radius 数值圆角；round 为 50% 圆形。

<KtDemo title="圆角与圆形" route="media" group="image" block="image-round">

```vue
<kt-image src="/static/demo-image.png" :width="120" :height="80" radius="8" />
<kt-image src="/static/demo-image.png" :width="80" :height="80" round />
```

</KtDemo>

### 加载与失败占位 {#demo-image-loading-error}

加载中显示内置占位；失败显示失败占位并触发 error；lazy-load 仅在 page / scroll-view 内生效。

<KtDemo title="加载与失败占位" route="media" group="image" block="image-loading-error">

```vue
<kt-image src="/static/not-exists.png" :width="100" :height="100" @error="onError" />
<kt-image src="/static/demo-image.png" :width="120" :height="80" :lazy-load="true" />
```

</KtDemo>

### 自定义插槽 {#demo-image-slots}

`#error` 插槽自定义失败占位（首期无 `#loading` 插槽）。

<KtDemo title="自定义插槽" route="media" group="image" block="image-slots">

```vue
<kt-image src="/static/not-exists.png" :width="100" :height="100">
  <template v-slot:error><text>加载失败</text></template>
</kt-image>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数           | 说明                                                                                                          | 类型               | 默认值    |
| -------------- | ------------------------------------------------------------------------------------------------------------- | ------------------ | --------- |
| `src`          | 图片地址                                                                                                      | `string`           | `''`      |
| `width`        | 宽度：数字（px）或 CSS 长度，默认 100%                                                                        | `string \| number` | `'100%'`  |
| `height`       | 高度：数字（px）或 CSS 长度，默认 160px                                                                       | `string \| number` | `'160px'` |
| `fit`          | 裁剪模式：fill / contain / cover / none / scale-down，默认 fill（none→center、scale-down→aspectFit 近似映射） | `KtImageFit`       | `'fill'`  |
| `radius`       | 圆角：数字（px）或 CSS 长度，或 max 表示胶囊，默认 0                                                          | `string \| number` | `0`       |
| `round`        | 圆形图片（50% 圆角）                                                                                          | `boolean`          | `false`   |
| `lazy-load`    | 懒加载（仅在支持平台的 page / scroll-view 内生效）                                                            | `boolean`          | `false`   |
| `show-loading` | 加载中显示占位指示，默认 true                                                                                 | `boolean`          | `true`    |
| `show-error`   | 加载失败显示错误占位，默认 true                                                                               | `boolean`          | `true`    |
| `alt`          | 无障碍文本（支持的平台用作 alt）                                                                              | `string`           | `''`      |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名  | 回调参数          | 说明         |
| ------- | ----------------- | ------------ |
| `load`  | `(event) => void` | 图片加载完成 |
| `error` | `(event) => void` | 图片加载失败 |
| `click` | `(event) => void` | 点击图片     |

### Slots {#slots}

| 名称    | 作用域参数 | 说明                   |
| ------- | ---------- | ---------------------- |
| `error` | -          | 加载失败时的自定义占位 |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型           | 来源文件            |
| -------------- | ------------------- |
| `KtImageFit`   | `kt-image/types.ts` |
| `KtImageProps` | `kt-image/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                          |
| -------------- | ---------------------- | ---------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | fit 映射到 uni image mode（none→center、scale-down→aspectFit），@load/@error、lazy-load 逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | fit 映射到 uni image mode（none→center、scale-down→aspectFit），@load/@error、lazy-load 逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | fit 映射到 uni image mode（none→center、scale-down→aspectFit），@load/@error、lazy-load 逐端真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | fit 映射到 uni image mode（none→center、scale-down→aspectFit），@load/@error、lazy-load 逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | fit 映射到 uni image mode（none→center、scale-down→aspectFit），@load/@error、lazy-load 逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。

## 常见问题 {#faq}

### 为什么 playground 中本地图片不显示？ {#faq-1}

H5 playground 只能访问自身 static 目录下的资源，请使用网络图片或把图片放进 demo 工程的 `static/` 目录。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
