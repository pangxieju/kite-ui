# Button 按钮

按钮用于触发操作，支持类型、尺寸、朴素、圆角、加载与禁用。

标签：`<kt-button>` · 分组：基础组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="按钮类型" route="button" block="types" desc="type 支持 default / primary / success / warning / danger / text。">

```vue
<kt-button type="default">Default</kt-button>
<kt-button type="primary">Primary</kt-button>
<kt-button type="success">Success</kt-button>
<kt-button type="warning">Warning</kt-button>
<kt-button type="danger">Danger</kt-button>
<kt-button type="text">Text</kt-button>
```

</KtDemo>

<KtDemo title="朴素按钮" route="button" block="plain" desc="plain：透明底 + 类型色边框与文字。">

```vue
<kt-button type="primary" plain>Primary</kt-button>
<kt-button type="success" plain>Success</kt-button>
<kt-button type="danger" plain>Danger</kt-button>
```

</KtDemo>

<KtDemo title="按钮尺寸" route="button" block="sizes" desc="large 56 / default 44 / small 32 / mini 24。">

```vue
<kt-button type="primary" size="large">Large</kt-button>
<kt-button type="primary">Default</kt-button>
<kt-button type="primary" size="small">Small</kt-button>
<kt-button type="primary" size="mini">Mini</kt-button>
```

</KtDemo>

<KtDemo title="形状与图标按钮" route="button" block="shape" desc="round 胶囊、square 直角、block 通栏、icon-only 仅图标。">

```vue
<kt-button type="primary" round>Round</kt-button>
<kt-button type="primary" square>Square</kt-button>
<kt-button type="primary" icon-only icon="search" />
<kt-button type="primary" block>通栏按钮</kt-button>
```

</KtDemo>

<KtDemo title="图标与加载" route="button" block="icon-loading" desc="icon 前置图标；loading 时显示加载指示且不触发 click。">

```vue
<kt-button type="primary" icon="search">搜索</kt-button>
<kt-button type="primary" :loading="loading" loading-text="提交中">提交</kt-button>
```

</KtDemo>

<KtDemo title="禁用" route="button" block="disabled-block" desc="disabled：不透明度 0.5，不派发 click。">

```vue
<kt-button type="primary" disabled>Disabled</kt-button>
<kt-button type="primary" plain disabled>Plain Disabled</kt-button>
```

</KtDemo>

<KtDemo title="自定义颜色" route="button" block="color" desc="首期无 color prop，用 custom-style 覆盖背景（Vant 差异见条目说明）。">

```vue
<kt-button
  type="primary"
  custom-style="background-color: var(--kt-warning-color);"
>Warning 背景</kt-button>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数           | 说明                                                                       | 类型           | 默认值      |
| -------------- | -------------------------------------------------------------------------- | -------------- | ----------- |
| `type`         | Button style type. Default "default".                                      | `KtButtonType` | `'default'` |
| `size`         | Height/typography bucket: mini 24px, small 32px, default 44px, large 56px. | `KtButtonSize` | `'default'` |
| `plain`        | Outline style: transparent background with a colored 1px border.           | `boolean`      | `false`     |
| `round`        | Pill radius (--kt-radius-max).                                             | `boolean`      | `false`     |
| `square`       | No radius.                                                                 | `boolean`      | `false`     |
| `block`        | Full width.                                                                | `boolean`      | `false`     |
| `icon-only`    | Icon-only square button (no text, no default slot).                        | `boolean`      | `false`     |
| `icon`         | Leading icon name from the Kite UI icon set.                               | `string`       | `''`        |
| `text`         | Text content; the default slot takes precedence when provided.             | `string`       | `''`        |
| `loading`      | Show a loading indicator and ignore clicks.                                | `boolean`      | `false`     |
| `loading-text` | Text shown while loading (defaults to `text`).                             | `string`       | `''`        |
| `disabled`     | Disabled state: opacity 0.5, no click event.                               | `boolean`      | `false`     |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

| 事件  | 回调参数           | 说明                         |
| ----- | ------------------ | ---------------------------- |
| click | (event) =&gt; void | 点击按钮；禁用或加载中不触发 |

### Slots

| 名称    | 说明                         |
| ------- | ---------------------------- |
| default | 按钮文案（优先于 text 属性） |

### 方法

_无_

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                           |
| -------------- | ---------------------- | ----------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | —                                                     |
| iOS            | 代码已实现，待真机验收 | —                                                     |
| HarmonyOS next | 代码已实现，待真机验收 | —                                                     |
| Web / H5       | 代码已实现，待真机验收 | —                                                     |
| 微信小程序     | 代码已实现，待真机验收 | loading 旋转依赖 transform 动画，受限端降级为静态圆环 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
