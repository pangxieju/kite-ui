# NavBar 导航栏

顶部导航栏，固定高 46px，支持左右文案/图标、插槽、fixed 占位与顶部安全区。

标签：`<kt-navbar>` · 分组：导航组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="基础用法" route="nav" block="navbar-basic" desc="title / left-text / right-text，事件 clickLeft、clickRight。">

```vue
<kt-navbar
  title="Kite UI"
  left-text="返回"
  right-text="菜单"
  @click-left="onBack"
  @click-right="onMenu"
/>
```

</KtDemo>

<KtDemo title="左右图标" route="nav" block="navbar-slots" desc="left-arrow / left-icon / right-icon。">

```vue
<kt-navbar title="搜索" :left-arrow="true" right-icon="search" />
```

</KtDemo>

<KtDemo title="无边框" route="nav" block="navbar-border" desc="border=false 去掉底部分隔线。">

```vue
<kt-navbar title="无边框导航栏" :border="false" left-text="返回" right-text="菜单" />
```

</KtDemo>

<KtDemo title="固定顶部" route="nav" block="navbar-fixed" desc="fixed + placeholder 占位；safe-area-inset-top 适配状态栏（46px + 安全区）。">

```vue
<kt-navbar title="固定导航栏" fixed :placeholder="true" :safe-area-inset-top="true" />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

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

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

| 事件       | 回调参数      | 说明         |
| ---------- | ------------- | ------------ |
| clickLeft  | () =&gt; void | 点击左侧区域 |
| clickRight | () =&gt; void | 点击右侧区域 |

### Slots

| 名称  | 说明     |
| ----- | -------- |
| left  | 左侧插槽 |
| title | 标题插槽 |
| right | 右侧插槽 |

### 方法

_无_

### CSS 变量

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
