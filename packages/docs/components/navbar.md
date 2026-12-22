# NavBar 导航栏

顶部导航栏，固定高 46px，支持左右文案/图标、插槽、fixed 占位与顶部安全区。

标签：`<kt-navbar>` · 分组：导航组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。[查看验收口径](/compatibility)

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

| 参数                  | 说明                                        | 类型      | 默认值         |
| --------------------- | ------------------------------------------- | --------- | -------------- |
| `title`               | 居中标题文字                                | `string`  | `''`           |
| `left-text`           | 左侧返回箭头旁的文字                        | `string`  | `''`           |
| `left-arrow`          | 显示左侧箭头，默认 true                     | `boolean` | `true`         |
| `left-icon`           | 左侧图标名称（默认 arrow-left）             | `string`  | `'arrow-left'` |
| `right-text`          | 右侧文字                                    | `string`  | `''`           |
| `right-icon`          | 右侧图标名称                                | `string`  | `''`           |
| `fixed`               | 固定到页面顶部，默认 false                  | `boolean` | `false`        |
| `placeholder`         | fixed 时渲染等高清占位，默认 true           | `boolean` | `true`         |
| `border`              | 底部 1px 边框，默认 true                    | `boolean` | `true`         |
| `safe-area-inset-top` | 顶部安全区内边距（padding-top），默认 false | `boolean` | `false`        |
| `background`          | 背景色，默认 --kt-background                | `string`  | `''`           |
| `z-index`             | fixed 时层级，默认 100                      | `number`  | `100`          |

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

- [`#5`](https://github.com/pangxieju/kite-ui/blob/main/packages/components/README.md#与-vant-4-的-api-差异首期)：高度固定 46px，不做动态测高与滚动渐变

完整清单（含原因与后续计划）见仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」，本页只列本组件相关条目。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
