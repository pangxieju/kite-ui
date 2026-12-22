# Toast 轻提示

轻提示，支持文字、加载中、成功、失败与顶部/居中/底部位置，提供函数式 API。

标签：`<kt-toast>` · 分组：反馈组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

## 代码演示

<KtDemo title="基础用法" route="toast" block="basic" desc="页面挂载 &lt;kt-toast&gt; 宿主后调用函数式 API；默认 2000ms 自动关闭。">

```vue
import { showToast } from '@/uni_modules/kite-ui/index' showToast({ message: '这是一条文字提示' })
showToast({ message: '3 秒后关闭', duration: 3000 })
```

</KtDemo>

<KtDemo title="位置" route="toast" block="position" desc="position 支持 center（默认）/ top / bottom（各距边 10% 屏高）。">

```vue
showToast({ message: '顶部提示', position: 'top' }) showToast({ message: '底部提示', position:
'bottom' })
```

</KtDemo>

<KtDemo title="状态" route="toast" block="status" desc="loading / success / fail；加载态默认不自动关闭且拦截点击。">

```vue
showLoadingToast({ message: '加载中...', forbidClick: true, duration: 0 }) showSuccessToast({
message: '成功' }) showFailToast({ message: '失败' }) closeToast()
```

</KtDemo>

<KtDemo title="禁止点击与时长" route="toast" block="options" desc="forbidClick 期间拦截底层点击；新提示替换旧提示并重置计时。">

```vue
showToast({ message: '期间拦截点击', forbidClick: true, duration: 1500 })
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

_无_

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

_无_

### Slots

_无_

### 方法

| 方法                                               | 说明                                     |
| -------------------------------------------------- | ---------------------------------------- |
| showToast(options)                                 | 显示文字提示（默认 2000ms 自动关闭）     |
| showLoadingToast(options)                          | 显示加载提示（默认不自动关闭、拦截点击） |
| showSuccessToast(options) / showFailToast(options) | 显示成功 / 失败提示                      |
| closeToast()                                       | 关闭当前提示                             |
| &lt;kt-toast&gt; 实例 show(options) / close()      | 组件方法，等价于上述函数                 |

### CSS 变量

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
