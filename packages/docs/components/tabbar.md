---
demoRoute: tabbar
demoGroup: tabbar
---

# Tabbar 标签栏

自定义底部标签栏，支持受控切换、固定底部与占位、底部安全区、角标与 beforeChange。

标签：`<kt-tabbar>` · `<kt-tabbar-item>` · 分组：导航组件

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
<kt-tabbar v-model="active">
  <kt-tabbar-item name="home" icon="home" text="首页" />
  <kt-tabbar-item name="cart" icon="cart" text="购物车" badge="3" />
</kt-tabbar>
```

## 代码演示 {#demos}

### 基础用法（fixed） {#demo-basic}

v-model 受控切换；fixed 与 placeholder 默认 true，底部安全区默认开启。

<KtDemo title="基础用法（fixed）" route="tabbar" group="tabbar" block="basic">

```vue
<kt-tabbar v-model="active">
  <kt-tabbar-item name="home" icon="home" text="首页" />
  <kt-tabbar-item name="cart" icon="cart" text="购物车" />
  <kt-tabbar-item name="message" icon="like" text="消息" />
  <kt-tabbar-item name="user" icon="user" text="我的" />
</kt-tabbar>
```

</KtDemo>

### 角标与红点 {#demo-badge}

badge 显示数字角标，dot 显示红点。

<KtDemo title="角标与红点" route="tabbar" group="tabbar" block="badge">

```vue
<kt-tabbar v-model="active" :fixed="false">
  <kt-tabbar-item name="home" icon="home" text="首页" badge="2" />
  <kt-tabbar-item name="cart" icon="cart" text="购物车" />
  <kt-tabbar-item name="user" icon="user" text="我的" dot />
</kt-tabbar>
```

</KtDemo>

### 非固定 {#demo-non-fixed}

fixed=false 随文档流排布（适合嵌入页面/弹层）。

<KtDemo title="非固定" route="tabbar" group="tabbar" block="non-fixed">

```vue
<kt-tabbar v-model="active" :fixed="false" :safe-area-inset-bottom="false">
  <kt-tabbar-item name="home" icon="home" text="首页" />
  <kt-tabbar-item name="cart" icon="cart" text="购物车" />
</kt-tabbar>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数                     | 说明                                               | 类型                                                     | 默认值      |
| ------------------------ | -------------------------------------------------- | -------------------------------------------------------- | ----------- |
| `model-value`            | 当前项 name，支持 v-model（名称为字符串）          | `string`                                                 | `''`        |
| `border`                 | 顶部 1px 边框，默认 true                           | `boolean`                                                | `true`      |
| `fixed`                  | 固定到底部，默认 true                              | `boolean`                                                | `true`      |
| `placeholder`            | fixed 时渲染等高清占位，默认 true                  | `boolean`                                                | `true`      |
| `safe-area-inset-bottom` | 底部安全区内边距（padding-bottom），默认 true      | `boolean`                                                | `true`      |
| `z-index`                | fixed 时层级，默认 200                             | `number`                                                 | `200`       |
| `active-color`           | 选中图标/文字颜色，默认 --kt-primary-color         | `string`                                                 | `''`        |
| `inactive-color`         | 未选中图标/文字颜色，默认 --kt-text-color          | `string`                                                 | `''`        |
| `before-change`          | 切换前拦截：返回 false（或 resolve false）取消切换 | `(name: string) =&gt; boolean \| Promise&lt;boolean&gt;` | `undefined` |
| `name`                   | 项唯一名称（必填）                                 | `string`                                                 | `''`        |
| `icon`                   | 图标名称（内置图标集）                             | `string`                                                 | `''`        |
| `text`                   | 文字标签                                           | `string`                                                 | `''`        |
| `dot`                    | 图标上红点                                         | `boolean`                                                | `false`     |
| `badge`                  | 图标上角标内容                                     | `string`                                                 | `''`        |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events {#events}

| 事件名              | 回调参数                    | 说明                            |
| ------------------- | --------------------------- | ------------------------------- |
| `update:modelValue` | `(name: string) =&gt; void` | v-model 切换                    |
| `change`            | `(name: string) =&gt; void` | 标签切换（beforeChange 通过后） |

### Slots {#slots}

| 名称      | 作用域参数                     | 说明 |
| --------- | ------------------------------ | ---- |
| `default` | kt-tabbar：kt-tabbar-item 列表 |
| `icon`    | kt-tabbar-item：图标插槽       |
| `default` | kt-tabbar-item：文字插槽       |

### 方法 {#methods}

_None_

### 类型定义 {#types}

| 类型                | 来源文件                  |
| ------------------- | ------------------------- |
| `KtTabbarProps`     | `kt-tabbar/types.ts`      |
| `KtTabbarItemProps` | `kt-tabbar/types.ts`      |
| `KtTabbarItemProps` | `kt-tabbar-item/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                                         |
| -------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | fixed 默认 true + placeholder 占位（50px + --kt-safe-area-bottom）；无 route 路由模式（B 级）；角标定位逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | fixed 默认 true + placeholder 占位（50px + --kt-safe-area-bottom）；无 route 路由模式（B 级）；角标定位逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | fixed 默认 true + placeholder 占位（50px + --kt-safe-area-bottom）；无 route 路由模式（B 级）；角标定位逐端真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | fixed 默认 true + placeholder 占位（50px + --kt-safe-area-bottom）；无 route 路由模式（B 级）；角标定位逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | fixed 默认 true + placeholder 占位（50px + --kt-safe-area-bottom）；无 route 路由模式（B 级）；角标定位逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                          |
| --- | ----------------------------------------------------------------------------- |
| #2  | Tabs / Tabbar `v-model` 名称固定为 `string`                                   |
| #4  | Tabbar 仅 `v-model` 受控，无 `route` 模式；`fixed` 与 `placeholder` 默认 true |

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
