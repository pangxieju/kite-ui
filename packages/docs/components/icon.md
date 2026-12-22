# Icon 图标

基于内置图标字体（30 个首期图标），可任意着色，支持加载圆环与图片回退。

标签：`<kt-icon>` · 分组：基础组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="全部图标" route="icon" block="basic" desc="首期 30 个语义图标，默认 16px，颜色 --kt-text-color-3。">

```vue
<kt-icon name="star-filled" :size="22" color="var(--kt-warning-color)" />
<kt-icon name="success" :size="22" color="var(--kt-success-color)" />
<kt-icon name="loading" :size="22" />
```

</KtDemo>

<KtDemo title="尺寸档位" route="icon" block="sizes" desc="12 / 16 / 22 / 28 / 32。">

```vue
<kt-icon name="star-filled" :size="12" />
<kt-icon name="star-filled" :size="16" />
<kt-icon name="star-filled" :size="22" />
<kt-icon name="star-filled" :size="28" />
<kt-icon name="star-filled" :size="32" />
```

</KtDemo>

<KtDemo title="着色与角标" route="icon" block="color-badge" desc="color 任意 CSS 颜色；dot 显示 8px 红点。">

```vue
<kt-icon name="fail" :size="22" color="var(--kt-danger-color)" />
<kt-icon name="cart" :size="22" dot color="var(--kt-text-color)" />
```

</KtDemo>

<KtDemo title="图片回退" route="icon" block="src" desc="未知图标名或字体不可用时，用 src 渲染图片。">

```vue
<kt-icon name="custom" src="/static/demo-image.png" :size="28" />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数    | 说明                                                                           | 类型               | 默认值                     |
| ------- | ------------------------------------------------------------------------------ | ------------------ | -------------------------- |
| `name`  | One of the 30 first-stage icon names, e.g. "arrow-right".                      | `KtIconName`       | `'arrow-right'`            |
| `color` | Any CSS color; defaults to var(--kt-text-color-3).                             | `string`           | `'var(--kt-text-color-3)'` |
| `size`  | Number (px) or CSS length; default 16. Design buckets: 12 / 16 / 22 / 28 / 32. | `string \| number` | `16`                       |
| `dot`   | Show a red dot on the top-right corner.                                        | `boolean`          | `false`                    |
| `src`   | Image fallback used when the icon font is unavailable or the name is unknown.  | `string`           | `''`                       |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

_无_

### Slots

_无_

### 方法

_无_

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                                     |
| -------------- | ---------------------- | ------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | —                                                                               |
| iOS            | 代码已实现，待真机验收 | —                                                                               |
| HarmonyOS next | 代码已实现，待真机验收 | 图标字体加载待真机验证                                                          |
| Web / H5       | 代码已实现，待真机验收 | —                                                                               |
| 微信小程序     | 代码已实现，待真机验收 | 图标字体经 uni.loadFontFace(base64 ttf) 加载，需真机验证；失败时用 src 图片回退 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
