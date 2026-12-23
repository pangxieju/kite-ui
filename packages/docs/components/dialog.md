---
demoRoute: dialog
demoGroup: dialog
---

# Dialog 弹出框

标签：`<kt-dialog>` · 分组：反馈组件

模态对话框，支持组件式 v-model:show 与函数式 showDialog / showConfirmDialog、异步 beforeClose 加载态。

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
<kt-dialog v-model:show="show" title="标题" message="内容" show-cancel-button />
// 函数式 import { showConfirmDialog } from '@/uni_modules/kite-ui/index' showConfirmDialog({ title:
'确认操作', message: '确定要执行该操作吗？' }).then((action) => {})
```

## 代码演示 {#demos}

### 函数式调用 {#demo-functional}

showDialog 提示框（仅确认）、showConfirmDialog 确认框（取消 + 确认），返回 Promise<'confirm' | 'cancel'>。

<KtDemo title="函数式调用" route="dialog" group="dialog" block="functional">

```vue
import { showDialog, showConfirmDialog } from '@/uni_modules/kite-ui/index' showDialog({ title:
'标题', message: '这是一段弹窗内容' }) showConfirmDialog({ title: '确认操作', message:
'确定要执行该操作吗？' }).then((action) => {})
```

</KtDemo>

### 异步关闭 beforeClose {#demo-before-close}

返回 Promise 时确认按钮进入加载态并禁止重复点击。

<KtDemo title="异步关闭 beforeClose" route="dialog" group="dialog" block="before-close">

```vue
showConfirmDialog({ title: '异步拦截', message: '点击确认后 1 秒才关闭', beforeClose: (action) =>
new Promise((resolve) => setTimeout(() => resolve(true), 1000)), })
```

</KtDemo>

### 组件式调用 {#demo-component}

v-model:show 控制显隐，支持 title / message / show-cancel-button 与 confirm / cancel 事件。

<KtDemo title="组件式调用" route="dialog" group="dialog" block="component">

```vue
<kt-dialog
  v-model:show="show"
  title="组件式 Dialog"
  message="通过 props 与事件控制"
  show-cancel-button
  @confirm="onConfirm"
  @cancel="onCancel"
/>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数                     | 说明                                                                                | 类型                                                               | 默认值      |
| ------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------- |
| `show`                   | 是否显示，支持 v-model:show                                                         | `boolean`                                                          | `false`     |
| `title`                  | 标题文字；为空时不显示标题区                                                        | `string`                                                           | `''`        |
| `message`                | 正文内容；为空时渲染默认插槽                                                        | `string`                                                           | `''`        |
| `message-align`          | 正文对齐：left / center / right，默认 center                                        | `'left' \| 'center' \| 'right'`                                    | `'center'`  |
| `show-cancel-button`     | 显示取消按钮，默认 false（showConfirmDialog 下默认 true）                           | `boolean`                                                          | `false`     |
| `show-confirm-button`    | 显示确认按钮，默认 true                                                             | `boolean`                                                          | `true`      |
| `confirm-button-text`    | 确认按钮文案，默认取语言包 confirm                                                  | `string`                                                           | `''`        |
| `cancel-button-text`     | 取消按钮文案，默认取语言包 cancel                                                   | `string`                                                           | `''`        |
| `confirm-button-color`   | 确认按钮文字颜色，默认 --kt-primary-color                                           | `string`                                                           | `''`        |
| `cancel-button-color`    | 取消按钮文字颜色，默认 --kt-text-color-2                                            | `string`                                                           | `''`        |
| `close-on-click-overlay` | 点击遮罩是否可关闭，默认 false                                                      | `boolean`                                                          | `false`     |
| `before-close`           | 关闭前拦截：返回 false（或 resolve false）保持打开，支持返回 Promise 进入确认加载态 | `(action: KtDialogAction) =&gt; boolean \| Promise&lt;boolean&gt;` | `undefined` |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events {#events}

| 事件名           | 回调参数                         | 说明                   |
| ---------------- | -------------------------------- | ---------------------- |
| `update:show`    | `(value: boolean) =&gt; void`    | v-model:show 更新      |
| `confirm`        | `(action: 'confirm') =&gt; void` | 确认                   |
| `cancel`         | `(action: 'cancel') =&gt; void`  | 取消（取消按钮或遮罩） |
| `open / opened`  | `() =&gt; void`                  | 打开开始 / 结束        |
| `close / closed` | `() =&gt; void`                  | 关闭开始 / 结束        |

### Slots {#slots}

| 名称      | 作用域参数                     | 说明 |
| --------- | ------------------------------ | ---- |
| `default` | 正文内容（message 为空时渲染） |
| `title`   | 标题插槽                       |

### 方法 {#methods}

| 方法名                                             | 类型                                                  | 说明 |
| -------------------------------------------------- | ----------------------------------------------------- | ---- |
| `confirm() / cancel()`                             | 组件实例方法，等价点击确认/取消                       |
| `showDialog(options) / showConfirmDialog(options)` | 函数式 API，返回 Promise&lt;'confirm' \| 'cancel'&gt; |
| `closeDialog(action?)`                             | 函数式模式下主动关闭                                  |

### 类型定义 {#types}

| 类型             | 来源文件             |
| ---------------- | -------------------- |
| `KtDialogAction` | `kt-dialog/types.ts` |
| `KtDialogProps`  | `kt-dialog/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                                                            |
| -------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-dialog&gt;&lt;/kt-dialog&gt;；beforeClose 返回 Promise 时确认按钮进入加载态；层级与遮罩逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-dialog&gt;&lt;/kt-dialog&gt;；beforeClose 返回 Promise 时确认按钮进入加载态；层级与遮罩逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-dialog&gt;&lt;/kt-dialog&gt;；beforeClose 返回 Promise 时确认按钮进入加载态；层级与遮罩逐端真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | 函数式 API 需在当前页面挂载 &lt;kt-dialog&gt;&lt;/kt-dialog&gt;；beforeClose 返回 Promise 时确认按钮进入加载态；层级与遮罩逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-dialog&gt;&lt;/kt-dialog&gt;；beforeClose 返回 Promise 时确认按钮进入加载态；层级与遮罩逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。

## 常见问题 {#faq}

### 如何异步关闭弹窗？ {#faq-1}

给 `showConfirmDialog` 传 `beforeClose` 并返回 Promise：确认按钮进入加载态，resolve false 保持打开。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
