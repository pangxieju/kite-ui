---
demoRoute: notify
demoGroup: notify
---

# Notify 消息通知

标签：`<kt-notify>` · 分组：反馈组件

顶部/底部消息通知条，支持 primary / success / danger / warning、自定义颜色背景、时长与函数式调用，与 Toast 共用页面宿主挂载机制。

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
<kt-notify></kt-notify>
import { showNotify, closeNotify } from '@/uni_modules/kite-ui/index' showNotify({ type: 'success',
message: '保存成功' }) showNotify({ message: '自定义颜色', color: '#ad0000', background: '#ffe1e1'
})
```

## 代码演示 {#demos}

### 通知类型 {#demo-type}

primary / success / danger（默认）/ warning，showNotify 支持字符串或选项对象。

<KtDemo title="通知类型" route="notify" group="notify" block="type">

```vue
<kt-notify></kt-notify>
import { showNotify } from '@/uni_modules/kite-ui/index' showNotify({ type: 'primary', message:
'通知消息示例' }) showNotify({ type: 'success', message: '通知消息示例' }) showNotify({ type:
'danger', message: '通知消息示例' }) showNotify({ type: 'warning', message: '通知消息示例' })
```

</KtDemo>

### 位置与时长 {#demo-position}

position=bottom 从底部滑入；duration 控制自动关闭毫秒数，0 常驻需手动 closeNotify。

<KtDemo title="位置与时长" route="notify" group="notify" block="position">

```vue
<kt-notify></kt-notify>
showNotify({ position: 'bottom', message: '通知消息示例', duration: 2000 }) showNotify({ type:
'success', message: '通知消息示例', duration: 0 }) closeNotify()
```

</KtDemo>

### 自定义颜色 {#demo-custom}

color 控制文字颜色，background 覆盖类型背景色。

<KtDemo title="自定义颜色" route="notify" group="notify" block="custom">

```vue
showNotify({ message: '通知消息示例', color: '#ad0000', background: '#ffe1e1', duration: 2000 })
```

</KtDemo>

### 组件式与安全区 {#demo-component}

v-model:show 控制显隐；safe-area-inset-top 在顶部增加安全区内边距，overlay 打开遮罩。

<KtDemo title="组件式与安全区" route="notify" group="notify" block="component">

```vue
<kt-notify
  v-model:show="show"
  type="primary"
  message="通知消息示例"
  :duration="0"
  :safe-area-inset-top="true"
  :overlay="true"
></kt-notify>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数                     | 说明                                                  | 类型               | 默认值     |
| ------------------------ | ----------------------------------------------------- | ------------------ | ---------- |
| `show`                   | 是否显示，支持 v-model:show                           | `boolean`          | `false`    |
| `type`                   | 通知类型：primary / success / danger（默认）/ warning | `KtNotifyType`     | `'danger'` |
| `message`                | 通知文案；提供默认插槽时以插槽为准                    | `string`           | `''`       |
| `background`             | 背景色；设置后覆盖类型背景色                          | `string`           | `''`       |
| `color`                  | 文字颜色，默认 --kt-notify-text-color                 | `string`           | `''`       |
| `duration`               | 自动关闭毫秒数，0 常驻需手动关闭，默认 3000           | `number`           | `3000`     |
| `position`               | 显示位置：top（默认）/ bottom                         | `KtNotifyPosition` | `'top'`    |
| `safe-area-inset-top`    | position=top 时顶部增加安全区内边距，默认 false       | `boolean`          | `false`    |
| `overlay`                | 显示全屏遮罩，默认 false                              | `boolean`          | `false`    |
| `close-on-click-overlay` | 点击遮罩是否关闭，默认 true                           | `boolean`          | `true`     |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名           | 回调参数                   | 说明                                               |
| ---------------- | -------------------------- | -------------------------------------------------- |
| `update:show`    | `(value: boolean) => void` | v-model:show 更新                                  |
| `click`          | `(event: any) => void`     | 点击通知面板                                       |
| `open / opened`  | `() => void`               | 打开开始 / 结束                                    |
| `close / closed` | `() => void`               | 关闭开始 / 结束                                    |
| `clickOverlay`   | `() => void`               | 点击遮罩（overlay=true 且 close-on-click-overlay） |

### Slots {#slots}

| 名称      | 作用域参数 | 说明                                  |
| --------- | ---------- | ------------------------------------- |
| `default` | -          | 自定义通知内容（优先于 message 属性） |

### 方法 {#methods}

| 方法名                                     | 类型 | 说明                                                     |
| ------------------------------------------ | ---- | -------------------------------------------------------- |
| `showNotify(options \| string)`            | -    | 显示通知；字符串等价于 { message }，默认 3000ms 自动关闭 |
| `closeNotify()`                            | -    | 关闭当前通知并清除计时                                   |
| `setNotifyDefaultOptions(options)`         | -    | 修改 showNotify 的默认配置                               |
| `resetNotifyDefaultOptions()`              | -    | 重置 showNotify 默认配置                                 |
| `<kt-notify> 实例 show(options) / close()` | -    | 组件方法，等价于上述函数                                 |

### 类型定义 {#types}

| 类型               | 来源文件             |
| ------------------ | -------------------- |
| `KtNotifyType`     | `kt-notify/types.ts` |
| `KtNotifyPosition` | `kt-notify/types.ts` |
| `KtNotifyOptions`  | `kt-notify/types.ts` |
| `KtNotifyState`    | `kt-notify/types.ts` |
| `KtNotifyProps`    | `kt-notify/types.ts` |
| `KtNotifyExpose`   | `kt-notify/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

| 名称                             | 默认值                                      | 说明           |
| -------------------------------- | ------------------------------------------- | -------------- |
| `--kt-notify-text-color`         | `var(--kt-white)`                           | 通知文字颜色   |
| `--kt-notify-padding`            | `var(--kt-padding-xs) var(--kt-padding-md)` | 通知内边距     |
| `--kt-notify-font-size`          | `var(--kt-font-size-md)`                    | 通知字号       |
| `--kt-notify-line-height`        | `var(--kt-line-height-md)`                  | 通知行高       |
| `--kt-notify-primary-background` | `var(--kt-primary-color)`                   | primary 背景色 |
| `--kt-notify-success-background` | `var(--kt-success-color)`                   | success 背景色 |
| `--kt-notify-danger-background`  | `var(--kt-danger-color)`                    | danger 背景色  |
| `--kt-notify-warning-background` | `var(--kt-warning-color)`                   | warning 背景色 |

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                                      |
| -------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-notify&gt;&lt;/kt-notify&gt; 宿主；安全区、遮罩与 setTimeout 计时逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-notify&gt;&lt;/kt-notify&gt; 宿主；安全区、遮罩与 setTimeout 计时逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-notify&gt;&lt;/kt-notify&gt; 宿主；安全区、遮罩与 setTimeout 计时逐端真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | 函数式 API 需在当前页面挂载 &lt;kt-notify&gt;&lt;/kt-notify&gt; 宿主；安全区、遮罩与 setTimeout 计时逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 函数式 API 需在当前页面挂载 &lt;kt-notify&gt;&lt;/kt-notify&gt; 宿主；安全区、遮罩与 setTimeout 计时逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                                                    |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #15 | Notify 函数式 API 需页面挂载 `<kt-notify></kt-notify>` 宿主；新增 `safe-area-inset-top` 与可选 `overlay`；不提供 `lock-scroll` / `teleport` / `z-index` |

## 常见问题 {#faq}

### 调用 showNotify 没有反应？ {#faq-1}

请确保当前页面挂载了唯一的 `<kt-notify></kt-notify>` 宿主。uni-app X 没有全局视图层，不存在隐式全局挂载点。

### 组件式调用为什么 3 秒后自动关闭？ {#faq-2}

duration 默认 3000ms（与函数式默认一致）；组件式如需常驻请显式传 :duration="0"，或自行控制 v-model:show。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
