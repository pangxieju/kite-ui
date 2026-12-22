# Space 间距

控制子元素间距的 flex 容器，支持行/列方向、三档尺寸与对齐。

标签：`<kt-space>` · 分组：基础组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="尺寸档位" route="layout" block="sizes" desc="small 4 / default 8 / large 12。">

```vue
<kt-space size="small"><view>A</view><view>B</view></kt-space>
<kt-space><view>A</view><view>B</view></kt-space>
<kt-space size="large"><view>A</view><view>B</view></kt-space>
```

</KtDemo>

<KtDemo title="方向与对齐" route="layout" block="direction" desc="direction=column 纵向排列，align 控制交叉轴对齐，wrap 允许换行。">

```vue
<kt-space direction="column" align="start">
  <kt-tag type="primary">纵向 A</kt-tag>
  <kt-tag type="success">纵向 B</kt-tag>
</kt-space>
<kt-space :size="8" wrap align="center">...</kt-space>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数        | 说明                                                                                    | 类型               | 默认值      |
| ----------- | --------------------------------------------------------------------------------------- | ------------------ | ----------- |
| `direction` | Layout direction. Default "row".                                                        | `KtSpaceDirection` | `'row'`     |
| `size`      | Gap between children: small 4px, default 8px, large 12px, or a number in px. Default 8. | `KtSpaceSize`      | `'default'` |
| `align`     | Cross-axis alignment. Default "center".                                                 | `KtSpaceAlign`     | `'center'`  |
| `wrap`      | Allow wrapping (row direction). Default false.                                          | `boolean`          | `false`     |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

_无_

### Slots

| 名称    | 说明             |
| ------- | ---------------- |
| default | 间距容器的子元素 |

### 方法

_无_

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                                                                                |
| -------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 基于 CSS gap：Web 全版本可用；App 蒸汽模式需 HBuilderX &gt;= 5.33 基线，低版本间距为 0（用 Row/Col gutter 或 margin 替代） |
| iOS            | 代码已实现，待真机验收 | 基于 CSS gap：Web 全版本可用；App 蒸汽模式需 HBuilderX &gt;= 5.33 基线，低版本间距为 0（用 Row/Col gutter 或 margin 替代） |
| HarmonyOS next | 代码已实现，待真机验收 | 基于 CSS gap：Web 全版本可用；App 蒸汽模式需 HBuilderX &gt;= 5.33 基线，低版本间距为 0（用 Row/Col gutter 或 margin 替代） |
| Web / H5       | 代码已实现，待真机验收 | 基于 CSS gap：Web 全版本可用；App 蒸汽模式需 HBuilderX &gt;= 5.33 基线，低版本间距为 0（用 Row/Col gutter 或 margin 替代） |
| 微信小程序     | 代码已实现，待真机验收 | 基于 CSS gap：Web 全版本可用；App 蒸汽模式需 HBuilderX &gt;= 5.33 基线，低版本间距为 0（用 Row/Col gutter 或 margin 替代） |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
