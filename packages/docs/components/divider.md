# Divider 分割线

分割线，支持带内容、内容位置、虚线与竖线。

标签：`<kt-divider>` · 分组：展示组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="基础用法" route="display" block="divider-basic" desc="水平分割线，左右外边距 16。">

```vue
<kt-divider />
```

</KtDemo>

<KtDemo title="内容位置" route="display" block="divider-content" desc="content 或默认插槽提供文字，content-position 控制左 / 中 / 右。">

```vue
<kt-divider content="居中文字" />
<kt-divider content="左侧文字" content-position="left" />
<kt-divider content="右侧文字" content-position="right" />
```

</KtDemo>

<KtDemo title="虚线" route="display" block="divider-dashed" desc="dashed 使用 border-style: dashed（逐端验证）。">

```vue
<kt-divider dashed content="虚线分割线" />
```

</KtDemo>

<KtDemo title="竖线" route="display" block="divider-vertical" desc="vertical：1px 宽、1em 高、左右 8px 间距。">

```vue
<kt-divider vertical />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数               | 说明                                                                                     | 类型                       | 默认值     |
| ------------------ | ---------------------------------------------------------------------------------------- | -------------------------- | ---------- |
| `vertical`         | Vertical divider (1px wide, 1em tall, 8px side margins). Default false.                  | `boolean`                  | `false`    |
| `dashed`           | Dashed line. If a platform does not render dashed borders it falls back to a solid line. | `boolean`                  | `false`    |
| `content-position` | Content position when the default slot or `content` is provided. Default "center".       | `KtDividerContentPosition` | `'center'` |
| `content`          | Text content alternative to the default slot.                                            | `string`                   | `''`       |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

_无_

### Slots

| 名称    | 说明                                  |
| ------- | ------------------------------------- |
| default | 分割线文字内容（优先于 content 属性） |

### 方法

_无_

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                       |
| -------------- | ---------------------- | ----------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | dashed 使用 border-style: dashed、竖线使用 1px 宽度，逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | dashed 使用 border-style: dashed、竖线使用 1px 宽度，逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | dashed 使用 border-style: dashed、竖线使用 1px 宽度，逐端真机验证 |
| Web / H5       | 代码已实现，待真机验收 | dashed 使用 border-style: dashed、竖线使用 1px 宽度，逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | dashed 使用 border-style: dashed、竖线使用 1px 宽度，逐端真机验证 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
