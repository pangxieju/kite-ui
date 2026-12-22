# Tabbar 标签栏

> 状态：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

自定义底部标签栏，支持受控切换、固定底部与占位、底部安全区、角标与 beforeChange。

标签：`<kt-tabbar>` · `<kt-tabbar-item>` · 分组：导航组件

## 基础用法

```vue
<kt-tabbar v-model="active">
  <kt-tabbar-item name="home" icon="home" text="首页" />
  <kt-tabbar-item name="cart" icon="cart" text="购物车" badge="3" />
</kt-tabbar>
```

多端演示：见 demo 工程 `packages/demo` 的 `/pages/tabbar/index`（H5 / App / 微信小程序五端运行入口）；真机截图在验收后补充。

## Props

| 参数                     | 说明                                                                       | 类型                                                     | 默认值      |
| ------------------------ | -------------------------------------------------------------------------- | -------------------------------------------------------- | ----------- |
| `model-value`            | Active item name, supports v-model. Names are strings.                     | `string`                                                 | `''`        |
| `border`                 | Top 1px border. Default true.                                              | `boolean`                                                | `true`      |
| `fixed`                  | Fix the bar to the bottom of the screen. Default true.                     | `boolean`                                                | `true`      |
| `placeholder`            | When fixed, render a placeholder to keep layout height. Default true.      | `boolean`                                                | `true`      |
| `safe-area-inset-bottom` | Add bottom safe-area inset padding. Default true.                          | `boolean`                                                | `true`      |
| `z-index`                | z-index while fixed. Default 200.                                          | `number`                                                 | `200`       |
| `active-color`           | Active icon/text color; defaults to --kt-primary-color.                    | `string`                                                 | `''`        |
| `inactive-color`         | Inactive icon/text color; defaults to --kt-text-color-3.                   | `string`                                                 | `''`        |
| `before-change`          | Intercept switching: return false (or resolve false) to cancel the change. | `(name: string) =&gt; boolean \| Promise&lt;boolean&gt;` | `undefined` |
| `name`                   | Unique item name (required).                                               | `string`                                                 | `—`         |
| `icon`                   | Icon name from the Kite UI icon set.                                       | `string`                                                 | `—`         |
| `text`                   | Label text.                                                                | `string`                                                 | `—`         |
| `dot`                    | Red dot on the icon.                                                       | `boolean`                                                | `—`         |
| `badge`                  | Badge content on the icon.                                                 | `string`                                                 | `—`         |
| `name`                   | Unique item name (required).                                               | `string`                                                 | `''`        |
| `icon`                   | Icon name from the Kite UI icon set.                                       | `string`                                                 | `''`        |
| `text`                   | Label text.                                                                | `string`                                                 | `''`        |
| `dot`                    | Red dot on the icon.                                                       | `boolean`                                                | `false`     |
| `badge`                  | Badge content on the icon.                                                 | `string`                                                 | `''`        |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app x 样式隔离 2.0 的 `externalClass`）。

## Events

| 事件              | 回调参数                  | 说明                            |
| ----------------- | ------------------------- | ------------------------------- |
| update:modelValue | (name: string) =&gt; void | v-model 切换                    |
| change            | (name: string) =&gt; void | 标签切换（beforeChange 通过后） |

## Slots

| 名称    | 说明                           |
| ------- | ------------------------------ |
| default | kt-tabbar：kt-tabbar-item 列表 |
| icon    | kt-tabbar-item：图标插槽       |
| default | kt-tabbar-item：文字插槽       |

## 方法

_无_

## CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                                                                         |
| -------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | fixed 默认 true + placeholder 占位（50px + --kt-safe-area-bottom）；无 route 路由模式（B 级）；角标定位逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | fixed 默认 true + placeholder 占位（50px + --kt-safe-area-bottom）；无 route 路由模式（B 级）；角标定位逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | fixed 默认 true + placeholder 占位（50px + --kt-safe-area-bottom）；无 route 路由模式（B 级）；角标定位逐端真机验证 |
| Web / H5       | 代码已实现，待真机验收 | fixed 默认 true + placeholder 占位（50px + --kt-safe-area-bottom）；无 route 路由模式（B 级）；角标定位逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | fixed 默认 true + placeholder 占位（50px + --kt-safe-area-bottom）；无 route 路由模式（B 级）；角标定位逐端真机验证 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
