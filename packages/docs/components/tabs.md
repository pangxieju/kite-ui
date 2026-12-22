# Tabs 标签页

标签页，支持等宽标签、懒渲染、禁用/红点、自定义主色与吸顶。

标签：`<kt-tabs>` · `<kt-tab>` · 分组：导航组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="基础用法" route="tabs" block="basic" desc="v-model 为字符串 name；lazyRender 默认 true（首次激活才渲染内容）。">

```vue
<kt-tabs v-model="active">
  <kt-tab name="1" title="选项卡 1">内容 1</kt-tab>
  <kt-tab name="2" title="选项卡 2">内容 2</kt-tab>
</kt-tabs>
```

</KtDemo>

<KtDemo title="禁用与红点" route="tabs" block="disabled" desc="disabled 标签不可点；dot 在标题右上显示红点。">

```vue
<kt-tabs v-model="active">
  <kt-tab name="x1" title="可用">可用</kt-tab>
  <kt-tab name="x2" title="红点标签" dot>红点标签</kt-tab>
  <kt-tab name="x3" title="禁用" disabled>不会显示</kt-tab>
</kt-tabs>
```

</KtDemo>

<KtDemo title="无边框" route="tabs" block="border" desc="border=false 去掉标题栏底部分隔线。">

```vue
<kt-tabs v-model="active" :border="false">
  <kt-tab name="a" title="标签 A">内容</kt-tab>
  <kt-tab name="b" title="标签 B">内容</kt-tab>
</kt-tabs>
```

</KtDemo>

<KtDemo title="自定义主色与吸顶" route="tabs" block="custom" desc="color 覆盖主色；sticky + offset-top 吸顶。首期等宽均分、无横向滚动与指示条位移（B 级差异）。">

```vue
<kt-tabs v-model="active" sticky :offset-top="0" color="var(--kt-success-color)">
  <kt-tab name="a" title="绿色主色">内容</kt-tab>
  <kt-tab name="b" title="标签 B">内容</kt-tab>
</kt-tabs>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数          | 说明                                                                   | 类型      | 默认值  |
| ------------- | ---------------------------------------------------------------------- | --------- | ------- |
| `model-value` | Active tab name, supports v-model. Names are strings.                  | `string`  | `''`    |
| `border`      | Bottom border under the nav bar. Default true.                         | `boolean` | `true`  |
| `sticky`      | Stick the nav bar to the top while scrolling. Default false.           | `boolean` | `false` |
| `offset-top`  | Sticky offset from top in px (only with sticky). Default 0.            | `number`  | `0`     |
| `lazy-render` | Only render a tab's content after it was activated once. Default true. | `boolean` | `true`  |
| `color`       | Active color; defaults to --kt-primary-color.                          | `string`  | `''`    |
| `background`  | Nav background color; defaults to --kt-background.                     | `string`  | `''`    |
| `name`        | Unique tab name (required, must match the v-model value).              | `string`  | `—`     |
| `title`       | Nav label text.                                                        | `string`  | `—`     |
| `disabled`    | Disable tapping this tab.                                              | `boolean` | `—`     |
| `dot`         | Red dot on the nav label.                                              | `boolean` | `—`     |
| `name`        | Unique tab name (required, must match the v-model value).              | `string`  | `''`    |
| `title`       | Nav label text.                                                        | `string`  | `''`    |
| `disabled`    | Disable tapping this tab.                                              | `boolean` | `false` |
| `dot`         | Red dot on the nav label.                                              | `boolean` | `false` |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

| 事件              | 回调参数                  | 说明         |
| ----------------- | ------------------------- | ------------ |
| update:modelValue | (name: string) =&gt; void | v-model 切换 |
| change            | (name: string) =&gt; void | 标签切换     |

### Slots

| 名称    | 说明                                   |
| ------- | -------------------------------------- |
| default | kt-tab 实例；kt-tab 默认插槽为标签内容 |

### 方法

_无_

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                                                                       |
| -------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 首期等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），无 swipeable 手势（B 级）；单屏建议 &lt;= 5 个标签 |
| iOS            | 代码已实现，待真机验收 | 首期等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），无 swipeable 手势（B 级）；单屏建议 &lt;= 5 个标签 |
| HarmonyOS next | 代码已实现，待真机验收 | 首期等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），无 swipeable 手势（B 级）；单屏建议 &lt;= 5 个标签 |
| Web / H5       | 代码已实现，待真机验收 | 首期等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），无 swipeable 手势（B 级）；单屏建议 &lt;= 5 个标签 |
| 微信小程序     | 代码已实现，待真机验收 | 首期等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），无 swipeable 手势（B 级）；单屏建议 &lt;= 5 个标签 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
