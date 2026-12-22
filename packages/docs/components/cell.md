# Cell 单元格

> 状态：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

列表项与分组容器，支持标题、描述、右侧值、图标、箭头与点击态。

标签：`<kt-cell>` · `<kt-cell-group>` · 分组：基础组件

## 基础用法

```vue
<kt-cell-group title="分组标题">
  <kt-cell title="单元格" value="内容" />
  <kt-cell title="可点击" label="描述信息" clickable @click="onClick" />
</kt-cell-group>
```

多端演示：见 demo 工程 `packages/demo` 的 `/pages/cell/index`（H5 / App / 微信小程序五端运行入口）；真机截图在验收后补充。

## Props

| 参数        | 说明                                                                        | 类型                  | 默认值     |
| ----------- | --------------------------------------------------------------------------- | --------------------- | ---------- |
| `title`     | Left title text.                                                            | `string`              | `''`       |
| `label`     | Secondary description below the title.                                      | `string`              | `''`       |
| `value`     | Right value text; the default slot takes precedence when provided.          | `string`              | `''`       |
| `icon`      | Left icon name from the Kite UI icon set.                                   | `string`              | `''`       |
| `is-link`   | Show the right arrow. Implied by `clickable`.                               | `boolean`             | `false`    |
| `clickable` | Make the cell pressable (press feedback + right arrow + click event).       | `boolean`             | `false`    |
| `border`    | Bottom divider line. Default true.                                          | `boolean`             | `true`     |
| `center`    | Vertically center the content. Default false (top aligned, title may wrap). | `boolean`             | `false`    |
| `size`      | Size bucket: normal (min height 44) \| large (taller padding).              | `'normal' \| 'large'` | `'normal'` |
| `disabled`  | Disable interaction: opacity 0.5, no click event.                           | `boolean`             | `false`    |
| `title`     | Group title above the cells.                                                | `string`              | `''`       |
| `inset`     | Inset card style: 16px side margin, 8px radius, clipped content.            | `boolean`             | `—`        |
| `border`    | Divider on the last cell of the group. Default true.                        | `boolean`             | `true`     |
| `title`     | Group title above the cells.                                                | `string`              | `''`       |
| `inset`     | Inset card style: 16px side margin, 8px radius, clipped content.            | `boolean`             | `false`    |
| `border`    | Divider on the last cell of the group. Default true.                        | `boolean`             | `true`     |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app x 样式隔离 2.0 的 `externalClass`）。

## Events

| 事件  | 回调参数           | 说明                           |
| ----- | ------------------ | ------------------------------ |
| click | (event) =&gt; void | kt-cell：点击可点/带箭头单元格 |

## Slots

| 名称    | 说明                                          |
| ------- | --------------------------------------------- |
| default | kt-cell：右侧 value 插槽（优先于 value 属性） |
| title   | kt-cell：标题插槽                             |
| default | kt-cell-group：单元格内容                     |
| title   | kt-cell-group：分组标题插槽                   |

## 方法

_无_

## CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明 |
| -------------- | ---------------------- | ----------- |
| Android        | 代码已实现，待真机验收 | —           |
| iOS            | 代码已实现，待真机验收 | —           |
| HarmonyOS next | 代码已实现，待真机验收 | —           |
| Web / H5       | 代码已实现，待真机验收 | —           |
| 微信小程序     | 代码已实现，待真机验收 | —           |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
