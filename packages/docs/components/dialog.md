# Dialog 弹出框

模态对话框，支持组件式 v-model:show 与函数式 showDialog / showConfirmDialog、异步 beforeClose 加载态。

标签：`<kt-dialog>` · 分组：反馈组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。[查看验收口径](/compatibility)

## 代码演示

<KtDemo title="函数式调用" route="dialog" block="functional" desc="showDialog 提示框（仅确认）、showConfirmDialog 确认框（取消 + 确认），返回 Promise&lt;'confirm' \| 'cancel'&gt;。">

```vue
import { showDialog, showConfirmDialog } from '@/uni_modules/kite-ui/index' showDialog({ title:
'标题', message: '这是一段弹窗内容' }) showConfirmDialog({ title: '确认操作', message:
'确定要执行该操作吗？' }).then((action) => {})
```

</KtDemo>

<KtDemo title="异步关闭 beforeClose" route="dialog" block="before-close" desc="返回 Promise 时确认按钮进入加载态并禁止重复点击。">

```vue
showConfirmDialog({ title: '异步拦截', message: '点击确认后 1 秒才关闭', beforeClose: (action) =>
new Promise((resolve) => setTimeout(() => resolve(true), 1000)), })
```

</KtDemo>

<KtDemo title="组件式调用" route="dialog" block="component" desc="v-model:show 控制显隐，支持 title / message / show-cancel-button 与 confirm / cancel 事件。">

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

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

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

### Events

| 事件           | 回调参数                       | 说明                   |
| -------------- | ------------------------------ | ---------------------- |
| update:show    | (value: boolean) =&gt; void    | v-model:show 更新      |
| confirm        | (action: 'confirm') =&gt; void | 确认                   |
| cancel         | (action: 'cancel') =&gt; void  | 取消（取消按钮或遮罩） |
| open / opened  | () =&gt; void                  | 打开开始 / 结束        |
| close / closed | () =&gt; void                  | 关闭开始 / 结束        |

### Slots

| 名称    | 说明                           |
| ------- | ------------------------------ |
| default | 正文内容（message 为空时渲染） |
| title   | 标题插槽                       |

### 方法

| 方法                                             | 说明                                                  |
| ------------------------------------------------ | ----------------------------------------------------- |
| confirm() / cancel()                             | 组件实例方法，等价点击确认/取消                       |
| showDialog(options) / showConfirmDialog(options) | 函数式 API，返回 Promise&lt;'confirm' \| 'cancel'&gt; |
| closeDialog(action?)                             | 函数式模式下主动关闭                                  |

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                                                                                            |
| -------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-dialog&gt;&lt;/kt-dialog&gt;；beforeClose 返回 Promise 时确认按钮进入加载态；层级与遮罩逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-dialog&gt;&lt;/kt-dialog&gt;；beforeClose 返回 Promise 时确认按钮进入加载态；层级与遮罩逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-dialog&gt;&lt;/kt-dialog&gt;；beforeClose 返回 Promise 时确认按钮进入加载态；层级与遮罩逐端真机验证 |
| Web / H5       | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-dialog&gt;&lt;/kt-dialog&gt;；beforeClose 返回 Promise 时确认按钮进入加载态；层级与遮罩逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-dialog&gt;&lt;/kt-dialog&gt;；beforeClose 返回 Promise 时确认按钮进入加载态；层级与遮罩逐端真机验证 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
