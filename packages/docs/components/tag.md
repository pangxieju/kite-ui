# Tag 标签

标签用于标记与分类，支持类型、朴素、圆角、大号与可关闭。

标签：`<kt-tag>` · 分组：展示组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="类型与 plain" route="display" block="tag-types" desc="default / primary / success / warning / danger；实心与 plain 两态。">

```vue
<kt-tag text="default" />
<kt-tag type="primary" text="primary" />
<kt-tag type="primary" plain text="plain primary" />
<kt-tag type="danger" plain text="plain danger" />
```

</KtDemo>

<KtDemo title="尺寸" route="display" block="tag-sizes" desc="large：高 32、字号 14。">

```vue
<kt-tag type="success" size="large" text="large" />
```

</KtDemo>

<KtDemo title="胶囊圆角" route="display" block="tag-round" desc="round 使用 --kt-radius-max。">

```vue
<kt-tag type="primary" round text="round" />
```

</KtDemo>

<KtDemo title="可关闭" route="display" block="tag-closeable" desc="closeable 显示 12px 关闭图标并触发 close 事件。">

```vue
<kt-tag type="primary" closeable text="closeable" @close="onClose" />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数        | 说明                                                                        | 类型        | 默认值      |
| ----------- | --------------------------------------------------------------------------- | ----------- | ----------- |
| `type`      | Color type. Default "default".                                              | `KtTagType` | `'default'` |
| `size`      | Size: default height 20px, large height 32px. Default "default".            | `KtTagSize` | `'default'` |
| `plain`     | Outline style: transparent background, 1px colored border and colored text. | `boolean`   | `false`     |
| `round`     | Pill radius.                                                                | `boolean`   | `false`     |
| `closeable` | Show a 12px close icon; emits "close" on tap.                               | `boolean`   | `false`     |
| `clickable` | Press feedback (opacity) and click event. Default false.                    | `boolean`   | `false`     |
| `text`      | Text content alternative to the default slot.                               | `string`    | `''`        |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

| 事件  | 回调参数           | 说明                         |
| ----- | ------------------ | ---------------------------- |
| click | (event) =&gt; void | clickable 为 true 时点击标签 |
| close | (event) =&gt; void | 点击关闭图标（closeable）    |

### Slots

| 名称    | 说明                         |
| ------- | ---------------------------- |
| default | 标签文本（优先于 text 属性） |

### 方法

_无_

### CSS 变量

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
