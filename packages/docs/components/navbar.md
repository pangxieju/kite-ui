# NavBar 导航栏

> 状态：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

顶部导航栏，固定高 46px，支持左右文案/图标、插槽、fixed 占位与顶部安全区。

标签：`<kt-navbar>` · 分组：导航组件

## 基础用法

```vue
<kt-navbar
  title="Kite UI"
  left-text="返回"
  right-text="菜单"
  @click-left="onBack"
  @click-right="onMenu"
/>
```

多端演示：见 demo 工程 `packages/demo` 的 `/pages/nav/index`（H5 / App / 微信小程序五端运行入口）；真机截图在验收后补充。

## Props

| 参数                  | 说明                                                                      | 类型      | 默认值         |
| --------------------- | ------------------------------------------------------------------------- | --------- | -------------- |
| `title`               | Centered title text.                                                      | `string`  | `''`           |
| `left-text`           | Left text next to the back arrow.                                         | `string`  | `''`           |
| `left-arrow`          | Show the left arrow. Default true.                                        | `boolean` | `true`         |
| `left-icon`           | Left icon name (defaults to arrow-left).                                  | `string`  | `'arrow-left'` |
| `right-text`          | Right text.                                                               | `string`  | `''`           |
| `right-icon`          | Right icon name.                                                          | `string`  | `''`           |
| `fixed`               | Fix the bar to the top of the page. Default false.                        | `boolean` | `false`        |
| `placeholder`         | When fixed, render a placeholder to keep the layout height. Default true. | `boolean` | `true`         |
| `border`              | Bottom 1px border. Default true.                                          | `boolean` | `true`         |
| `safe-area-inset-top` | Add the top safe-area inset as padding. Default false.                    | `boolean` | `false`        |
| `background`          | Background color; defaults to --kt-background.                            | `string`  | `''`           |
| `z-index`             | z-index while fixed. Default 100.                                         | `number`  | `100`          |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app x 样式隔离 2.0 的 `externalClass`）。

## Events

| 事件       | 回调参数      | 说明         |
| ---------- | ------------- | ------------ |
| clickLeft  | () =&gt; void | 点击左侧区域 |
| clickRight | () =&gt; void | 点击右侧区域 |

## Slots

| 名称  | 说明     |
| ----- | -------- |
| left  | 左侧插槽 |
| title | 标题插槽 |
| right | 右侧插槽 |

## 方法

_无_

## CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                                                                 |
| -------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | fixed 时 placeholder 高度 = 46px + --kt-safe-area-top（safe-area-inset-top 为 true）；不做动态测高/滚动渐变 |
| iOS            | 代码已实现，待真机验收 | fixed 时 placeholder 高度 = 46px + --kt-safe-area-top（safe-area-inset-top 为 true）；不做动态测高/滚动渐变 |
| HarmonyOS next | 代码已实现，待真机验收 | fixed 时 placeholder 高度 = 46px + --kt-safe-area-top（safe-area-inset-top 为 true）；不做动态测高/滚动渐变 |
| Web / H5       | 代码已实现，待真机验收 | fixed 时 placeholder 高度 = 46px + --kt-safe-area-top（safe-area-inset-top 为 true）；不做动态测高/滚动渐变 |
| 微信小程序     | 代码已实现，待真机验收 | fixed 时 placeholder 高度 = 46px + --kt-safe-area-top（safe-area-inset-top 为 true）；不做动态测高/滚动渐变 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
