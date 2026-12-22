# Sticky 吸顶

吸顶容器，基于 position: sticky 提供顶部偏移、层级与背景色。

标签：`<kt-sticky>` · 分组：导航组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="吸顶" route="nav" block="sticky-basic" desc="基于 position: sticky，z-index 99，background 设置不透明底色。">

```vue
<kt-sticky :offset-top="0" :z-index="99" background="var(--kt-background)">
  <view>我是吸顶栏</view>
</kt-sticky>
```

</KtDemo>

<KtDemo title="顶部偏移" route="nav" block="sticky-offset" desc="offset-top 设置吸顶距顶距离（px）。">

```vue
<kt-sticky :offset-top="8" background="var(--kt-background)">
  <view>offset-top = 8</view>
</kt-sticky>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数         | 说明                                                                         | 类型     | 默认值 |
| ------------ | ---------------------------------------------------------------------------- | -------- | ------ |
| `offset-top` | Stick offset from the top in px. Default 0.                                  | `number` | `0`    |
| `z-index`    | Stacking order while stuck. Default 99.                                      | `number` | `99`   |
| `background` | Optional opaque background color applied while the sticky container scrolls. | `string` | `''`   |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

_无_

### Slots

| 名称    | 说明     |
| ------- | -------- |
| default | 吸顶内容 |

### 方法

_无_

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                           |
| -------------- | ---------------------- | ----------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 依赖 position: sticky；不支持端降级为普通流式（B 级） |
| iOS            | 代码已实现，待真机验收 | 依赖 position: sticky；不支持端降级为普通流式（B 级） |
| HarmonyOS next | 代码已实现，待真机验收 | 依赖 position: sticky；不支持端降级为普通流式（B 级） |
| Web / H5       | 代码已实现，待真机验收 | 依赖 position: sticky；不支持端降级为普通流式（B 级） |
| 微信小程序     | 代码已实现，待真机验收 | 依赖 position: sticky；不支持端降级为普通流式（B 级） |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
