---
demoRoute: tabs
demoGroup: tabs
---

# Tabs 标签页

标签：`<kt-tabs>` · `<kt-tab>` · 分组：导航组件

标签页，支持 scroll-view 横向滚动标题栏、line / card 两种风格、指示条位移过渡、懒渲染、禁用/红点、自定义主色与吸顶。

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
<kt-tabs v-model="active" @change="onChange">
  <kt-tab name="1" title="选项 1"><text>内容 1</text></kt-tab>
  <kt-tab name="2" title="选项 2" dot><text>内容 2</text></kt-tab>
</kt-tabs>
```

## 代码演示 {#demos}

### 基础用法 {#demo-basic}

v-model 为字符串 name；lazyRender 默认 true（首次激活才渲染内容）。

<KtDemo title="基础用法" route="tabs" group="tabs" block="basic">

```vue
<kt-tabs v-model="active">
  <kt-tab name="1" title="选项卡 1">内容 1</kt-tab>
  <kt-tab name="2" title="选项卡 2">内容 2</kt-tab>
</kt-tabs>
```

</KtDemo>

### 禁用与红点 {#demo-disabled}

disabled 标签不可点；dot 在标题右上显示红点。

<KtDemo title="禁用与红点" route="tabs" group="tabs" block="disabled">

```vue
<kt-tabs v-model="active">
  <kt-tab name="x1" title="可用">可用</kt-tab>
  <kt-tab name="x2" title="红点标签" dot>红点标签</kt-tab>
  <kt-tab name="x3" title="禁用" disabled>不会显示</kt-tab>
</kt-tabs>
```

</KtDemo>

### 无边框 {#demo-border}

border=false 去掉标题栏底部分隔线。

<KtDemo title="无边框" route="tabs" group="tabs" block="border">

```vue
<kt-tabs v-model="active" :border="false">
  <kt-tab name="a" title="标签 A">内容</kt-tab>
  <kt-tab name="b" title="标签 B">内容</kt-tab>
</kt-tabs>
```

</KtDemo>

### 自定义主色与吸顶 {#demo-custom}

color 覆盖主色；sticky + offset-top 吸顶。

<KtDemo title="自定义主色与吸顶" route="tabs" group="tabs" block="custom">

```vue
<kt-tabs v-model="active" sticky :offset-top="0" color="var(--kt-success-color)">
  <kt-tab name="a" title="绿色主色">内容</kt-tab>
  <kt-tab name="b" title="标签 B">内容</kt-tab>
</kt-tabs>
```

</KtDemo>

### 卡片型标签 {#demo-card}

`type="card"` 渲染分段卡片标题栏，同样支持横向滚动与溢出。

<KtDemo title="卡片型标签" route="tabs" group="tabs" block="card">

```vue
<kt-tabs v-model="active" type="card">
  <kt-tab name="c1" title="选项 1">卡片型标签内容</kt-tab>
  <kt-tab name="c2" title="选项 2">卡片型标签内容</kt-tab>
  <kt-tab name="c3" title="选项 3">卡片型标签内容</kt-tab>
</kt-tabs>
```

</KtDemo>

### 长标题横向滚动 {#demo-scroll}

标题栏为 `scroll-view` 横向滚动，取消单屏标签数限制；选中项通过 `scroll-into-view` 自动滚入，line 指示条由异步 `createSelectorQuery` 测量后做 transform 位移过渡；测量不可用端降级为 active 项内固定静态指示条（B 级），滚入位置跨端可能为贴边而非居中；不提供 swipeable 手势。

<KtDemo title="长标题横向滚动" route="tabs" group="tabs" block="scroll">

```vue
<kt-tabs v-model="active">
  <kt-tab name="s1" title="推荐内容">内容</kt-tab>
  <kt-tab name="s2" title="关注动态">内容</kt-tab>
  <kt-tab name="s3" title="热门榜单">内容</kt-tab>
  <kt-tab name="s4" title="视频精选推荐">内容</kt-tab>
  <kt-tab name="s5" title="同城生活服务">内容</kt-tab>
  <kt-tab name="s6" title="直播与短视频精选">内容</kt-tab>
</kt-tabs>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数          | 说明                                                                        | 类型         | 默认值   |
| ------------- | --------------------------------------------------------------------------- | ------------ | -------- |
| `model-value` | 当前标签 name，支持 v-model（名称为字符串）                                 | `string`     | `''`     |
| `type`        | 标题栏风格：line（可横向滚动的下划线指示条）或 card（分段卡片），默认 line  | `KtTabsType` | `'line'` |
| `border`      | 标题栏底部边框，默认 true                                                   | `boolean`    | `true`   |
| `sticky`      | 标题栏滚动吸顶，默认 false                                                  | `boolean`    | `false`  |
| `offset-top`  | 吸顶偏移（px，仅 sticky 时生效），默认 0                                    | `number`     | `0`      |
| `lazy-render` | 内容首次激活后才渲染，默认 true                                             | `boolean`    | `true`   |
| `color`       | 选中主色（line 指示条与激活文字，card 激活项背景），默认 --kt-primary-color | `string`     | `''`     |
| `background`  | 标题栏背景色，默认 --kt-background                                          | `string`     | `''`     |
| `name`        | 标签唯一名称（必填，需与 v-model 值一致）                                   | `string`     | `''`     |
| `title`       | 标题栏文字                                                                  | `string`     | `''`     |
| `disabled`    | 禁用点击该标签                                                              | `boolean`    | `false`  |
| `dot`         | 标题右侧显示红点                                                            | `boolean`    | `false`  |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名              | 回调参数                 | 说明         |
| ------------------- | ------------------------ | ------------ |
| `update:modelValue` | `(name: string) => void` | v-model 切换 |
| `change`            | `(name: string) => void` | 标签切换     |

### Slots {#slots}

| 名称      | 作用域参数 | 说明                                   |
| --------- | ---------- | -------------------------------------- |
| `default` | -          | kt-tab 实例；kt-tab 默认插槽为标签内容 |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型            | 来源文件           |
| --------------- | ------------------ |
| `KtTabsProps`   | `kt-tabs/types.ts` |
| `KtTabsType`    | `kt-tabs/types.ts` |
| `KtTabProps`    | `kt-tabs/types.ts` |
| `KtTabItemMeta` | `kt-tabs/types.ts` |
| `KtTabProps`    | `kt-tab/types.ts`  |
| `KtTabItemMeta` | `kt-tab/types.ts`  |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                                    | 差异 / 说明                                                                                                                                                                                                                                                                                                        |
| -------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Android        | 代码已实现，待真机验收                  | 标题栏为 scroll-view 横向滚动（scroll-into-view 自动滚入选中项），不再限制单屏标签数；line 指示条位置由异步 createSelectorQuery 测量并做 transform 位移过渡，测量不可用端降级为 active 项内固定静态指示条（B 级）；card 型为分段卡片高亮；不提供 swipeable 手势；scroll-view / scroll-into-view 行为需逐端真机验收 |
| iOS            | 代码已实现，待真机验收                  | 标题栏为 scroll-view 横向滚动（scroll-into-view 自动滚入选中项），不再限制单屏标签数；line 指示条位置由异步 createSelectorQuery 测量并做 transform 位移过渡，测量不可用端降级为 active 项内固定静态指示条（B 级）；card 型为分段卡片高亮；不提供 swipeable 手势；scroll-view / scroll-into-view 行为需逐端真机验收 |
| HarmonyOS next | 代码已实现，待真机验收                  | 标题栏为 scroll-view 横向滚动（scroll-into-view 自动滚入选中项），不再限制单屏标签数；line 指示条位置由异步 createSelectorQuery 测量并做 transform 位移过渡，测量不可用端降级为 active 项内固定静态指示条（B 级）；card 型为分段卡片高亮；不提供 swipeable 手势；scroll-view / scroll-into-view 行为需逐端真机验收 |
| Web / H5       | 已验收 A（87fcdb4 基线）；P2 新增待验收 | P2 新增（#17）scroll-view 横向滚动、card 型与指示条位移未随 87fcdb4 基线重新验收，按代码已实现待验收；其余差异同上                                                                                                                                                                                                 |
| 微信小程序     | 代码已实现，待真机验收                  | 标题栏为 scroll-view 横向滚动（scroll-into-view 自动滚入选中项），不再限制单屏标签数；line 指示条位置由异步 createSelectorQuery 测量并做 transform 位移过渡，测量不可用端降级为 active 项内固定静态指示条（B 级）；card 型为分段卡片高亮；不提供 swipeable 手势；scroll-view / scroll-into-view 行为需逐端真机验收 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                                                                                                                |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #2  | Tabs / Tabbar `v-model` 名称固定为 `string`                                                                                                                                                                         |
| #3  | Tabs 标题栏改为 `scroll-view` 横向滚动（不再限制单屏标签数），支持 `type="card"` 与指示条位移过渡；指示条位置依赖异步测量，测量不可用端降级为固定静态指示条（B 级）；无 `swipe-threshold` 滚动居中与 swipeable 手势 |
| #11 | Tabs 手势切换（swipeable / animated）首期不做，仅点击切换                                                                                                                                                           |

## 常见问题 {#faq}

### 标签很多时可以横向滚动吗？ {#faq-1}

可以。标题栏使用 `scroll-view` 横向滚动，选中项通过 `scroll-into-view` 自动滚入可视区，不再限制单屏标签数量；line 指示条由异步 `createSelectorQuery` 测量后做 transform 位移过渡，测量不可用端降级为 active 项内的固定静态指示条（B 级）；`scroll-into-view` 的滚入位置在不同端可能为贴边而非居中；不提供 swipeable 手势。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
