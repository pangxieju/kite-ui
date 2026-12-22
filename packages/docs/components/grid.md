# Grid 宫格

宫格入口，支持列数、间距、边框、点击态、方形模式与图标角标。

标签：`<kt-grid>` · `<kt-grid-item>` · 分组：导航组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="基础用法" route="grid" block="basic" desc="4 列带边框宫格。">

```vue
<kt-grid :column-num="4">
  <kt-grid-item icon="home" text="首页" />
  <kt-grid-item icon="cart" text="购物车" />
  <kt-grid-item icon="user" text="我的" />
  <kt-grid-item icon="setting" text="设置" />
</kt-grid>
```

</KtDemo>

<KtDemo title="可点击与角标" route="grid" block="clickable" desc="clickable 让全部项可点；item 支持 badge 与 dot。">

```vue
<kt-grid :column-num="4" clickable>
  <kt-grid-item icon="cart" text="购物车" badge="3" />
  <kt-grid-item icon="user" text="我的" dot />
  <kt-grid-item icon="star" text="收藏" badge="99+" />
  <kt-grid-item icon="setting" text="设置" />
</kt-grid>
```

</KtDemo>

<KtDemo title="列数" route="grid" block="column-num" desc="column-num 支持 3 / 5 等任意列数。">

```vue
<kt-grid :column-num="3">...</kt-grid>
<kt-grid :column-num="5" :border="false">...</kt-grid>
```

</KtDemo>

<KtDemo title="间距" route="grid" block="gutter" desc="gutter 为 item 左右 padding。">

```vue
<kt-grid :column-num="4" :gutter="12" :border="false">...</kt-grid>
```

</KtDemo>

<KtDemo title="方形宫格" route="grid" block="square" desc="square 让高度等于宽度（padding-top: 100%，min-height: 88px 兜底）。">

```vue
<kt-grid :column-num="4" :square="true" :border="false">
  <kt-grid-item icon="home" text="首页" />
  <kt-grid-item icon="cart" text="购物车" />
  <kt-grid-item icon="user" text="我的" />
  <kt-grid-item icon="setting" text="设置" />
</kt-grid>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数         | 说明                                                                                          | 类型      | 默认值  |
| ------------ | --------------------------------------------------------------------------------------------- | --------- | ------- |
| `column-num` | Number of columns. Default 4.                                                                 | `number`  | `4`     |
| `gutter`     | Horizontal gutter between items in px (applied as item side padding). Default 0.              | `number`  | `0`     |
| `border`     | Draw 1px grid lines (outer + inner). Default true.                                            | `boolean` | `true`  |
| `clickable`  | Make all items pressable by default. Default false.                                           | `boolean` | `false` |
| `square`     | Square items (height equals width). Uses percentage padding; verify on device. Default false. | `boolean` | `false` |
| `icon`       | Icon name from the Kite UI icon set.                                                          | `string`  | `''`    |
| `text`       | Text under the icon.                                                                          | `string`  | `''`    |
| `dot`        | Red dot at the icon's top right.                                                              | `boolean` | `false` |
| `badge`      | Badge content at the icon's top right.                                                        | `string`  | `''`    |
| `clickable`  | Override the grid's clickable flag.                                                           | `boolean` | `false` |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

| 事件  | 回调参数           | 说明                                                       |
| ----- | ------------------ | ---------------------------------------------------------- |
| click | (event) =&gt; void | kt-grid-item：点击宫格项（grid 或 item clickable 为 true） |

### Slots

| 名称    | 说明                   |
| ------- | ---------------------- |
| icon    | kt-grid-item：图标插槽 |
| default | kt-grid-item：附加内容 |

### 方法

_无_

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                                                                  |
| -------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| Android        | 代码已实现，待真机验收 | square 使用 padding-top: 100%（不支持端由 min-height: 88px 兜底，B 级）；边框为容器外框 + item 右/底边框拼接 |
| iOS            | 代码已实现，待真机验收 | square 使用 padding-top: 100%（不支持端由 min-height: 88px 兜底，B 级）；边框为容器外框 + item 右/底边框拼接 |
| HarmonyOS next | 代码已实现，待真机验收 | square 使用 padding-top: 100%（不支持端由 min-height: 88px 兜底，B 级）；边框为容器外框 + item 右/底边框拼接 |
| Web / H5       | 代码已实现，待真机验收 | square 使用 padding-top: 100%（不支持端由 min-height: 88px 兜底，B 级）；边框为容器外框 + item 右/底边框拼接 |
| 微信小程序     | 代码已实现，待真机验收 | square 使用 padding-top: 100%（不支持端由 min-height: 88px 兜底，B 级）；边框为容器外框 + item 右/底边框拼接 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
