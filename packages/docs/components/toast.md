---
demoRoute: toast
demoGroup: toast
---

# Toast 轻提示

标签：`<kt-toast>` · 分组：基础组件

轻提示，支持文字、加载中、成功、失败与顶部/居中/底部位置，提供函数式 API。

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。[查看验收口径](/compatibility)

## 引入 {#import}

Kite UI 以 uni_modules 提供，组件通过 easycom 自动注册，无需手动 import。

### uni_modules（推荐） {#import-uni}

```text
your-uni-app-x-project/
  uni_modules/
    kite-ui/
      components/  # easycom auto-registers <kt-*>
      theme/       # tokens.json -> vars.scss / tokens.ts
      locale/      # 39 language packs
      index.ts
```

```vue
<style>
@import "./uni_modules/kite-ui/theme/vars.scss";
</style>
```

### easycom（pages.json） {#import-easycom}

```json
{ "easycom": { "autoscan": true } }
```

### npm（实验性） {#import-npm}

```bash
pnpm add @kite-ui/uni
```

### 使用 {#import-usage}

```vue
// 页面挂载宿主：
<kt-toast></kt-toast>
import { showToast, showSuccessToast, showLoadingToast, closeToast } from
'@/uni_modules/kite-ui/index' showToast({ message: '这是一条文字提示' }) showSuccessToast({ message:
'成功' }) showLoadingToast({ message: '加载中...', forbidClick: true, duration: 0 })
```

## 代码演示 {#demos}

### 基础用法 {#demo-basic}

页面挂载 `<kt-toast>` 宿主后调用函数式 API；默认 2000ms 自动关闭。

<KtDemo title="基础用法" route="toast" group="toast" block="basic">

```vue
import { showToast } from '@/uni_modules/kite-ui/index' showToast({ message: '这是一条文字提示' })
showToast({ message: '3 秒后关闭', duration: 3000 })
```

</KtDemo>

### 位置 {#demo-position}

position 支持 center（默认）/ top / bottom（各距边 10% 屏高）。

<KtDemo title="位置" route="toast" group="toast" block="position">

```vue
showToast({ message: '顶部提示', position: 'top' }) showToast({ message: '底部提示', position:
'bottom' })
```

</KtDemo>

### 状态 {#demo-status}

loading / success / fail；加载态默认不自动关闭且拦截点击。

<KtDemo title="状态" route="toast" group="toast" block="status">

```vue
showLoadingToast({ message: '加载中...', forbidClick: true, duration: 0 }) showSuccessToast({
message: '成功' }) showFailToast({ message: '失败' }) closeToast()
```

</KtDemo>

### 禁止点击与时长 {#demo-options}

forbidClick 期间拦截底层点击；新提示替换旧提示并重置计时。

<KtDemo title="禁止点击与时长" route="toast" group="toast" block="options">

```vue
showToast({ message: '期间拦截点击', forbidClick: true, duration: 1500 })
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

_无_

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

_无_

### Slots {#slots}

_无_

### 方法 {#methods}

| 方法名                                               | 类型 | 说明                                     |
| ---------------------------------------------------- | ---- | ---------------------------------------- |
| `showToast(options)`                                 | -    | 显示文字提示（默认 2000ms 自动关闭）     |
| `showLoadingToast(options)`                          | -    | 显示加载提示（默认不自动关闭、拦截点击） |
| `showSuccessToast(options) / showFailToast(options)` | -    | 显示成功 / 失败提示                      |
| `closeToast()`                                       | -    | 关闭当前提示                             |
| `<kt-toast> 实例 show(options) / close()`            | -    | 组件方法，等价于上述函数                 |

### 类型定义 {#types}

_无_

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                                                  |
| -------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-toast&gt;&lt;/kt-toast&gt;（无全局视图挂载点）；setTimeout 计时在后台页面的行为待真机验证 |
| iOS            | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-toast&gt;&lt;/kt-toast&gt;（无全局视图挂载点）；setTimeout 计时在后台页面的行为待真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-toast&gt;&lt;/kt-toast&gt;（无全局视图挂载点）；setTimeout 计时在后台页面的行为待真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | 函数式 API 需在当前页面挂载 &lt;kt-toast&gt;&lt;/kt-toast&gt;（无全局视图挂载点）；setTimeout 计时在后台页面的行为待真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-toast&gt;&lt;/kt-toast&gt;（无全局视图挂载点）；setTimeout 计时在后台页面的行为待真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。

## 常见问题 {#faq}

### 调用 `showToast` 没有反应？ {#faq-1}

请确保当前页面挂载了唯一的 `<kt-toast></kt-toast>`。uni-app X 没有全局视图层，不存在隐式全局挂载点。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
