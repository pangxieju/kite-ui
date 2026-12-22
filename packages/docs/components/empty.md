# Empty 空状态

> 状态：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

空状态占位，内置 120×120 亮/暗双套插画，可按主题切换，支持替换图片与底部操作插槽。

标签：`<kt-empty>` · 分组：展示组件

## 基础用法

```vue
<kt-empty />
<kt-empty description="没有搜索结果" :image-size="120">
  <kt-button type="primary" size="small">刷新重试</kt-button>
</kt-empty>
<kt-empty image="/static/custom-empty.png" />
```

多端演示：见 demo 工程 `packages/demo` 的 `/pages/media/index`（H5 / App / 微信小程序五端运行入口）；真机截图在验收后补充。

## Props

| 参数          | 说明                                                                                        | 类型               | 默认值 |
| ------------- | ------------------------------------------------------------------------------------------- | ------------------ | ------ |
| `description` | Description text under the illustration. Empty falls back to the localized "empty" message. | `string`           | `''`   |
| `image`       | Custom illustration image URL; replaces the built-in light/dark illustration completely.    | `string`           | `''`   |
| `image-size`  | Illustration box size: number (px) or CSS length. Default 120.                              | `string \| number` | `120`  |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app x 样式隔离 2.0 的 `externalClass`）。

## Events

_无_

## Slots

| 名称    | 说明                                      |
| ------- | ----------------------------------------- |
| image   | 自定义插画（优先于 image 属性与默认插画） |
| default | 底部操作区（如按钮）                      |

## 方法

_无_

## CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                                                                                 |
| -------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 默认插画按 ConfigProvider 解析后的亮/暗主题切换 static/empty/empty-{light,dark}@3x.png，uni_modules static 路径逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | 默认插画按 ConfigProvider 解析后的亮/暗主题切换 static/empty/empty-{light,dark}@3x.png，uni_modules static 路径逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 默认插画按 ConfigProvider 解析后的亮/暗主题切换 static/empty/empty-{light,dark}@3x.png，uni_modules static 路径逐端真机验证 |
| Web / H5       | 代码已实现，待真机验收 | 默认插画按 ConfigProvider 解析后的亮/暗主题切换 static/empty/empty-{light,dark}@3x.png，uni_modules static 路径逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 默认插画按 ConfigProvider 解析后的亮/暗主题切换 static/empty/empty-{light,dark}@3x.png，uni_modules static 路径逐端真机验证 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
