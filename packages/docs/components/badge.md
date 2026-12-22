# Badge 徽标

徽标用于展示数字、红点或包裹子元素显示右上角角标。

标签：`<kt-badge>` · 分组：展示组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="数字与上限" route="display" block="badge-basic" desc="max 默认 99，超出显示 99+；content=0 且 showZero=false 时隐藏。">

```vue
<kt-badge content="3" />
<kt-badge content="120" :max="99" />
<kt-badge content="0" :show-zero="false" />
```

</KtDemo>

<KtDemo title="圆点" route="display" block="badge-dot" desc="dot 显示 8×8 红点。">

```vue
<kt-badge dot />
```

</KtDemo>

<KtDemo title="颜色" route="display" block="badge-color" desc="color 覆盖背景色（默认 --kt-danger-color）。">

```vue
<kt-badge content="new" color="var(--kt-primary-color)" />
```

</KtDemo>

<KtDemo title="独立展示" route="display" block="badge-standalone" desc="无子元素时直接展示徽标。">

```vue
<kt-badge content="独立徽标" />
<kt-badge content="99+" />
```

</KtDemo>

<KtDemo title="包裹角标" route="display" block="badge-wrapper" desc="包裹子元素时角标绝对定位到右上角（absolute + translate(50%,-50%)）。">

```vue
<kt-badge content="5"><view class="box"><kt-icon name="cart" :size="22" /></view></kt-badge>
<kt-badge dot><view class="box"><kt-icon name="user" :size="22" /></view></kt-badge>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数        | 说明                                                              | 类型      | 默认值  |
| ----------- | ----------------------------------------------------------------- | --------- | ------- |
| `content`   | Badge text/number. Empty hides the badge (unless `dot` is true).  | `string`  | `''`    |
| `max`       | Max numeric value; larger values render as `${max}+`. Default 99. | `number`  | `99`    |
| `dot`       | Render an 8px red dot instead of content.                         | `boolean` | `false` |
| `color`     | Custom background color (CSS color). Default --kt-danger-color.   | `string`  | `''`    |
| `show-zero` | Show the badge when content is 0. Default true.                   | `boolean` | `true`  |
| `visible`   | Visibility switch. Default true.                                  | `boolean` | `true`  |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

_无_

### Slots

| 名称    | 说明                                     |
| ------- | ---------------------------------------- |
| default | 被包裹的子元素（传入后角标定位到右上角） |

### 方法

_无_

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                           |
| -------------- | ---------------------- | --------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 角标使用 position: absolute + translate(50%, -50%) 定位，逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | 角标使用 position: absolute + translate(50%, -50%) 定位，逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 角标使用 position: absolute + translate(50%, -50%) 定位，逐端真机验证 |
| Web / H5       | 代码已实现，待真机验收 | 角标使用 position: absolute + translate(50%, -50%) 定位，逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 角标使用 position: absolute + translate(50%, -50%) 定位，逐端真机验证 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
