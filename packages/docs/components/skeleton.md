---
demoRoute: skeleton
demoGroup: skeleton
---

# Skeleton 骨架屏

标签：`<kt-skeleton>` · 分组：展示组件

骨架屏占位，支持标题、头像、图片、段落行、圆角与透明度闪烁动效，loading 切换真实内容。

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
<kt-skeleton title :row="3"></kt-skeleton>
<kt-skeleton avatar title :row="2" round></kt-skeleton>
<kt-skeleton :loading="false"><view>真实内容</view></kt-skeleton>
```

## 代码演示 {#demos}

### 基础用法 {#demo-basic}

title + row=3 默认最后一行 60% 宽度；round 开启胶囊圆角。

<KtDemo title="基础用法" route="skeleton" group="skeleton" block="basic">

```vue
<kt-skeleton title :row="3"></kt-skeleton>
<kt-skeleton title :row="2" round></kt-skeleton>
```

</KtDemo>

### 头像与段落 {#demo-avatar}

avatar + avatar-size + avatar-shape；有头像时内容区顶部留 8px。

<KtDemo title="头像与段落" route="skeleton" group="skeleton" block="avatar">

```vue
<kt-skeleton avatar title :row="2" :avatar-size="40"></kt-skeleton>
<kt-skeleton avatar avatar-shape="square" title :row="2"></kt-skeleton>
```

</KtDemo>

### 图片占位 {#demo-image}

image 显示 96×96 图片占位与内置图标；image-shape=round 为 24px 圆角。

<KtDemo title="图片占位" route="skeleton" group="skeleton" block="image">

```vue
<kt-skeleton image image-shape="round" title :row="2"></kt-skeleton>
<kt-skeleton image :image-size="64" :row="2"></kt-skeleton>
```

</KtDemo>

### 加载切换 {#demo-loading}

loading=true 显示骨架屏，loading=false 渲染默认插槽真实内容；可切换 animate。

<KtDemo title="加载切换" route="skeleton" group="skeleton" block="loading">

```vue
<kt-skeleton :loading="loading" title :row="3">
  <text>真实内容：列表项标题</text>
</kt-skeleton>
<kt-button type="primary" @click="loading = !loading">切换加载状态</kt-button>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数           | 说明                                                         | 类型                    | 默认值     |
| -------------- | ------------------------------------------------------------ | ----------------------- | ---------- |
| `row`          | 段落占位行数，默认 0                                         | `number \| string`      | `0`        |
| `row-width`    | 段落行宽度（单值，数字为 px），默认 100%（最后一行 60%）     | `KtSkeletonRowWidth`    | `'100%'`   |
| `round`        | 标题与段落行使用胶囊圆角，默认 false                         | `boolean`               | `false`    |
| `title`        | 显示标题占位，默认 false                                     | `boolean`               | `false`    |
| `title-width`  | 标题宽度（数字为 px），默认 --kt-skeleton-title-width（40%） | `string \| number`      | `'40%'`    |
| `avatar`       | 显示头像占位，默认 false                                     | `boolean`               | `false`    |
| `avatar-size`  | 头像尺寸（数字为 px），默认 32                               | `string \| number`      | `32`       |
| `avatar-shape` | 头像形状：round（默认）/ square                              | `KtSkeletonAvatarShape` | `'round'`  |
| `image`        | 显示图片占位，默认 false                                     | `boolean`               | `false`    |
| `image-size`   | 图片占位尺寸（数字为 px），默认 96                           | `string \| number`      | `96`       |
| `image-shape`  | 图片形状：square（默认）/ round                              | `KtSkeletonImageShape`  | `'square'` |
| `paragraph`    | row &gt; 0 时渲染段落行，默认 true                           | `boolean`               | `true`     |
| `loading`      | 显示骨架屏；false 时渲染默认插槽内容，默认 true              | `boolean`               | `true`     |
| `animate`      | 透明度闪烁动画，默认 true                                    | `boolean`               | `true`     |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

_无_

### Slots {#slots}

| 名称       | 作用域参数 | 说明                              |
| ---------- | ---------- | --------------------------------- |
| `default`  | -          | loading=false 时渲染的真实内容    |
| `loading`  | -          | loading=true 时完全替换默认骨架屏 |
| `template` | -          | 替换头像 + 内容骨架模板           |
| `avatar`   | -          | 自定义头像占位                    |
| `title`    | -          | 自定义标题占位                    |
| `image`    | -          | 自定义图片占位                    |
| `row`      | -          | 自定义段落行（作用域 index）      |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型                    | 来源文件               |
| ----------------------- | ---------------------- |
| `KtSkeletonAvatarShape` | `kt-skeleton/types.ts` |
| `KtSkeletonImageShape`  | `kt-skeleton/types.ts` |
| `KtSkeletonRowWidth`    | `kt-skeleton/types.ts` |
| `KtSkeletonProps`       | `kt-skeleton/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

| 名称                                 | 默认值                   | 说明                       |
| ------------------------------------ | ------------------------ | -------------------------- |
| `--kt-skeleton-duration`             | `1.2s`                   | 闪烁动画周期               |
| `--kt-skeleton-paragraph-height`     | `16px`                   | 标题与段落行高度           |
| `--kt-skeleton-paragraph-background` | `var(--kt-active-color)` | 标题与段落行背景           |
| `--kt-skeleton-paragraph-margin-top` | `var(--kt-padding-sm)`   | 段落行之间的上间距         |
| `--kt-skeleton-title-width`          | `40%`                    | 标题默认宽度               |
| `--kt-skeleton-avatar-size`          | `32px`                   | 头像默认尺寸               |
| `--kt-skeleton-avatar-background`    | `var(--kt-active-color)` | 头像背景                   |
| `--kt-skeleton-image-size`           | `96px`                   | 图片占位默认尺寸           |
| `--kt-skeleton-image-radius`         | `24px`                   | image-shape=round 时的圆角 |

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                      |
| -------------- | ---------------------- | -------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 仅使用 opacity 动画与 view 样式，不依赖伪元素与 DOM 测量；五端渲染细节待真机验收 |
| iOS            | 代码已实现，待真机验收 | 仅使用 opacity 动画与 view 样式，不依赖伪元素与 DOM 测量；五端渲染细节待真机验收 |
| HarmonyOS next | 代码已实现，待真机验收 | 仅使用 opacity 动画与 view 样式，不依赖伪元素与 DOM 测量；五端渲染细节待真机验收 |
| Web / H5       | 已验收 A（87fcdb4）    | 仅使用 opacity 动画与 view 样式，不依赖伪元素与 DOM 测量；五端渲染细节待真机验收 |
| 微信小程序     | 代码已实现，待真机验收 | 仅使用 opacity 动画与 view 样式，不依赖伪元素与 DOM 测量；五端渲染细节待真机验收 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                 |
| --- | -------------------------------------------------------------------------------------------------------------------- |
| #14 | Skeleton 将 Vant 的 Title/Avatar/Paragraph/Image 子组件合并为单组件 props 与插槽；`row-width` 仅单值；动画仅 opacity |

## 常见问题 {#faq}

### 为什么把 Title / Avatar / Paragraph / Image 合并到一个组件？ {#faq-1}

uni-app X 没有独立子组件的全局注册机制，合并后在 kt-skeleton 内通过 title / avatar / image / row / row-width 与具名插槽组合，接入成本更低；与 Vant 分包组件形态的差异见 API 差异 #14。

### row-width 可以传数组吗？ {#faq-2}

首期仅支持单个宽度值（string | number），默认最后一行 60%；如需逐行不同宽度，请使用 #row 插槽自行控制。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
