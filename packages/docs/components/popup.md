# Popup 弹出层

> 状态：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

遮罩与弹出面板，支持 center / bottom / top / left / right 五个方向与进出场动效。

标签：`<kt-popup>` · 分组：基础组件

## 基础用法

```vue
<kt-popup v-model:show="show" position="bottom">
  <view>弹层内容</view>
</kt-popup>
```

多端演示：见 demo 工程 `packages/demo` 的 `/pages/popup/index`（H5 / App / 微信小程序五端运行入口）；真机截图在验收后补充。

## Props

| 参数                     | 说明                                                               | 类型              | 默认值     |
| ------------------------ | ------------------------------------------------------------------ | ----------------- | ---------- |
| `show`                   | Visibility, supports v-model:show.                                 | `boolean`         | `false`    |
| `position`               | Where the popup panel is anchored. Default "center".               | `KtPopupPosition` | `'center'` |
| `round`                  | Rounded panel corners. Default true.                               | `boolean`         | `true`     |
| `overlay`                | Render the overlay behind the panel. Default true.                 | `boolean`         | `true`     |
| `close-on-click-overlay` | Close when the overlay is clicked. Default true.                   | `boolean`         | `true`     |
| `duration`               | Transition duration in seconds. 0 disables animation. Default 0.3. | `number`          | `0.3`      |
| `overlay-style`          | Overlay color; defaults to --kt-overlay-color.                     | `string`          | `''`       |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app x 样式隔离 2.0 的 `externalClass`）。

## Events

| 事件         | 回调参数                    | 说明                                          |
| ------------ | --------------------------- | --------------------------------------------- |
| update:show  | (value: boolean) =&gt; void | v-model:show 更新                             |
| open         | () =&gt; void               | 开始打开                                      |
| opened       | () =&gt; void               | 打开动画结束                                  |
| close        | () =&gt; void               | 开始关闭                                      |
| closed       | () =&gt; void               | 关闭动画结束                                  |
| clickOverlay | () =&gt; void               | 点击遮罩（close-on-click-overlay 为 true 时） |

## Slots

| 名称    | 说明     |
| ------- | -------- |
| default | 弹层内容 |

## 方法

| 方法    | 说明                          |
| ------- | ----------------------------- |
| open()  | 打开弹层（不改变 props.show） |
| close() | 关闭弹层（不改变 props.show） |

## CSS 变量

| 变量              | 默认值 | 说明                                   |
| ----------------- | ------ | -------------------------------------- |
| --kt-popup-radius | 16px   | bottom / top / left / right 弹层的圆角 |

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                      |
| -------------- | ---------------------- | ---------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | fixed 全屏层级、transform 位移动效、遮罩点击与安全区逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | fixed 全屏层级、transform 位移动效、遮罩点击与安全区逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | fixed 全屏层级、transform 位移动效、遮罩点击与安全区逐端真机验证 |
| Web / H5       | 代码已实现，待真机验收 | fixed 全屏层级、transform 位移动效、遮罩点击与安全区逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | fixed 全屏层级、transform 位移动效、遮罩点击与安全区逐端真机验证 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
