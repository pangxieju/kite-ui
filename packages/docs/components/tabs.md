---
demoRoute: tabs
demoGroup: tabs
---

# Tabs 标签页

标签页，支持等宽标签、懒渲染、禁用/红点、自定义主色与吸顶。

标签：`<kt-tabs>` · `<kt-tab>` · 分组：导航组件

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

color 覆盖主色；sticky + offset-top 吸顶。首期等宽均分、无横向滚动与指示条位移（B 级差异）。

<KtDemo title="自定义主色与吸顶" route="tabs" group="tabs" block="custom">

```vue
<kt-tabs v-model="active" sticky :offset-top="0" color="var(--kt-success-color)">
  <kt-tab name="a" title="绿色主色">内容</kt-tab>
  <kt-tab name="b" title="标签 B">内容</kt-tab>
</kt-tabs>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数          | 说明                                        | 类型      | 默认值  |
| ------------- | ------------------------------------------- | --------- | ------- |
| `model-value` | 当前标签 name，支持 v-model（名称为字符串） | `string`  | `''`    |
| `border`      | 标题栏底部边框，默认 true                   | `boolean` | `true`  |
| `sticky`      | 标题栏滚动吸顶，默认 false                  | `boolean` | `false` |
| `offset-top`  | 吸顶偏移（px，仅 sticky 时生效），默认 0    | `number`  | `0`     |
| `lazy-render` | 内容首次激活后才渲染，默认 true             | `boolean` | `true`  |
| `color`       | 选中主色，默认 --kt-primary-color           | `string`  | `''`    |
| `background`  | 标题栏背景色，默认 --kt-background          | `string`  | `''`    |
| `name`        | 标签唯一名称（必填，需与 v-model 值一致）   | `string`  | `''`    |
| `title`       | 标题栏文字                                  | `string`  | `''`    |
| `disabled`    | 禁用点击该标签                              | `boolean` | `false` |
| `dot`         | 标题右侧显示红点                            | `boolean` | `false` |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events {#events}

| 事件名              | 回调参数                    | 说明         |
| ------------------- | --------------------------- | ------------ |
| `update:modelValue` | `(name: string) =&gt; void` | v-model 切换 |
| `change`            | `(name: string) =&gt; void` | 标签切换     |

### Slots {#slots}

| 名称      | 作用域参数                             | 说明 |
| --------- | -------------------------------------- | ---- |
| `default` | kt-tab 实例；kt-tab 默认插槽为标签内容 |

### 方法 {#methods}

_None_

### 类型定义 {#types}

| 类型            | 来源文件           |
| --------------- | ------------------ |
| `KtTabsProps`   | `kt-tabs/types.ts` |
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

| 端             | 状态                   | 差异 / 说明                                                                                                       |
| -------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 首期等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），无 swipeable 手势（B 级）；单屏建议 &lt;= 5 个标签 |
| iOS            | 代码已实现，待真机验收 | 首期等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），无 swipeable 手势（B 级）；单屏建议 &lt;= 5 个标签 |
| HarmonyOS next | 代码已实现，待真机验收 | 首期等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），无 swipeable 手势（B 级）；单屏建议 &lt;= 5 个标签 |
| Web / H5       | 已验收 A（87fcdb4）    | 首期等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），无 swipeable 手势（B 级）；单屏建议 &lt;= 5 个标签 |
| 微信小程序     | 代码已实现，待真机验收 | 首期等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），无 swipeable 手势（B 级）；单屏建议 &lt;= 5 个标签 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                       |
| --- | ------------------------------------------------------------------------------------------ |
| #2  | Tabs / Tabbar `v-model` 名称固定为 `string`                                                |
| #3  | Tabs 布局与指示条：等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），仅 line 风格 |
| #11 | Tabs 手势切换（swipeable / animated）首期不做，仅点击切换                                  |

## 常见问题 {#faq}

### 标签很多时可以横向滚动吗？ {#faq-1}

首期等宽均分、不支持横向滚动；请控制标签数量，或改用 Grid 宫格入口。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
