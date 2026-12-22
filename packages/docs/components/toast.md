# Toast 轻提示

> 状态：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

轻提示，支持文字、加载中、成功、失败与顶部/居中/底部位置，提供函数式 API。

标签：`<kt-toast>` · 分组：反馈组件

## 基础用法

```vue
// 页面挂载宿主：
<kt-toast></kt-toast>
import { showToast, showSuccessToast, showLoadingToast, closeToast } from
'@/uni_modules/kite-ui/index' showToast({ message: '这是一条文字提示' }) showSuccessToast({ message:
'成功' }) showLoadingToast({ message: '加载中...', forbidClick: true, duration: 0 })
```

多端演示：见 demo 工程 `packages/demo` 的 `/pages/toast/index`（H5 / App / 微信小程序五端运行入口）；真机截图在验收后补充。

## Props

_无_

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app x 样式隔离 2.0 的 `externalClass`）。

## Events

_无_

## Slots

_无_

## 方法

| 方法                                               | 说明                                     |
| -------------------------------------------------- | ---------------------------------------- |
| showToast(options)                                 | 显示文字提示（默认 2000ms 自动关闭）     |
| showLoadingToast(options)                          | 显示加载提示（默认不自动关闭、拦截点击） |
| showSuccessToast(options) / showFailToast(options) | 显示成功 / 失败提示                      |
| closeToast()                                       | 关闭当前提示                             |
| &lt;kt-toast&gt; 实例 show(options) / close()      | 组件方法，等价于上述函数                 |

## CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                                                                                  |
| -------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-toast&gt;&lt;/kt-toast&gt;（无全局视图挂载点）；setTimeout 计时在后台页面的行为待真机验证 |
| iOS            | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-toast&gt;&lt;/kt-toast&gt;（无全局视图挂载点）；setTimeout 计时在后台页面的行为待真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-toast&gt;&lt;/kt-toast&gt;（无全局视图挂载点）；setTimeout 计时在后台页面的行为待真机验证 |
| Web / H5       | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-toast&gt;&lt;/kt-toast&gt;（无全局视图挂载点）；setTimeout 计时在后台页面的行为待真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-toast&gt;&lt;/kt-toast&gt;（无全局视图挂载点）；setTimeout 计时在后台页面的行为待真机验证 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
