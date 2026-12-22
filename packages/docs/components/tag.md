# Tag 标签

> 状态：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

标签用于标记与分类，支持类型、朴素、圆角、大号与可关闭。

标签：`<kt-tag>` · 分组：展示组件

## 基础用法

```vue
<kt-tag type="primary" text="primary" />
<kt-tag type="primary" plain round text="plain round" />
<kt-tag type="success" closeable text="closeable" @close="onClose" />
```

多端演示：见 demo 工程 `packages/demo` 的 `/pages/display/index`（H5 / App / 微信小程序五端运行入口）；真机截图在验收后补充。

## Props

| 参数        | 说明                                                                        | 类型        | 默认值      |
| ----------- | --------------------------------------------------------------------------- | ----------- | ----------- |
| `type`      | Color type. Default "default".                                              | `KtTagType` | `'default'` |
| `size`      | Size: default height 20px, large height 32px. Default "default".            | `KtTagSize` | `'default'` |
| `plain`     | Outline style: transparent background, 1px colored border and colored text. | `boolean`   | `false`     |
| `round`     | Pill radius.                                                                | `boolean`   | `false`     |
| `closeable` | Show a 12px close icon; emits "close" on tap.                               | `boolean`   | `false`     |
| `clickable` | Press feedback (opacity) and click event. Default false.                    | `boolean`   | `false`     |
| `text`      | Text content alternative to the default slot.                               | `string`    | `''`        |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app x 样式隔离 2.0 的 `externalClass`）。

## Events

| 事件  | 回调参数           | 说明                         |
| ----- | ------------------ | ---------------------------- |
| click | (event) =&gt; void | clickable 为 true 时点击标签 |
| close | (event) =&gt; void | 点击关闭图标（closeable）    |

## Slots

| 名称    | 说明                         |
| ------- | ---------------------------- |
| default | 标签文本（优先于 text 属性） |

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
