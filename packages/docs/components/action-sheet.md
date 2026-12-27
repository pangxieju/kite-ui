---
demoRoute: action-sheet
demoGroup: action-sheet
---

# ActionSheet 动作面板

标签：`<kt-action-sheet>` · 分组：反馈组件

底部动作面板，支持选项图标/描述/禁用/加载、标题描述、取消按钮、遮罩点击关闭与底部安全区，复用 kt-popup。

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
<kt-action-sheet
  v-model:show="show"
  :actions="actions"
  description="选择操作"
  cancel-text="取消"
  close-on-click-action
  @select="onSelect"
/>
```

## 代码演示 {#demos}

### 基础用法 {#demo-basic}

actions 数组渲染选项；close-on-click-action 点击选项后自动关闭，select 事件返回 action 与 index。

<KtDemo title="基础用法" route="action-sheet" group="action-sheet" block="basic">

```vue
<kt-action-sheet v-model:show="show" :actions="actions" close-on-click-action @select="onSelect" />
```

</KtDemo>

### 取消按钮与描述 {#demo-cancel}

description 显示在选项上方并带分割线；cancel-text 提供取消按钮，点击触发 cancel 事件。

<KtDemo title="取消按钮与描述" route="action-sheet" group="action-sheet" block="cancel">

```vue
<kt-action-sheet
  v-model:show="show"
  :actions="actions"
  description="描述文字"
  cancel-text="取消"
  close-on-click-action
  @select="onSelect"
  @cancel="onCancel"
/>
```

</KtDemo>

### 选项状态 {#demo-status}

支持 icon、subname、color、disabled 与 loading；禁用/加载项不触发点击。

<KtDemo title="选项状态" route="action-sheet" group="action-sheet" block="status">

```vue
<kt-action-sheet
  v-model:show="show"
  :actions="[
    { name: '分享', icon: 'star', subname: '描述文字' },
    { name: '收藏', icon: 'delete', color: 'var(--kt-danger-color)' },
    { name: '禁用选项', disabled: true },
    { name: '加载中选项', loading: true },
  ]"
  cancel-text="取消"
/>
```

</KtDemo>

### 自定义内容与圆角 {#demo-component}

title + 默认插槽可自定义面板内容；round 默认 true，safe-area-inset-bottom 适配底部安全区。

<KtDemo title="自定义内容与圆角" route="action-sheet" group="action-sheet" block="component">

```vue
<kt-action-sheet v-model:show="show" title="自定义内容" cancel-text="取消">
  <view style="padding: 16px">面板内容</view>
</kt-action-sheet>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数                     | 说明                                   | 类型                    | 默认值                              |
| ------------------------ | -------------------------------------- | ----------------------- | ----------------------------------- |
| `show`                   | 是否显示，支持 v-model:show            | `boolean`               | `false`                             |
| `title`                  | 标题；为空时不显示标题区与关闭图标     | `string`                | `''`                                |
| `description`            | 选项上方的描述文字                     | `string`                | `''`                                |
| `actions`                | 选项列表                               | `KtActionSheetAction[]` | `() => [] as KtActionSheetAction[]` |
| `cancel-text`            | 取消按钮文案；为空时不显示取消按钮     | `string`                | `''`                                |
| `closeable`              | 显示标题栏关闭图标，默认 true          | `boolean`               | `true`                              |
| `close-icon`             | 关闭图标名称（内置图标集），默认 close | `string`                | `'close'`                           |
| `round`                  | 顶部圆角，默认 true                    | `boolean`               | `true`                              |
| `overlay`                | 显示遮罩，默认 true                    | `boolean`               | `true`                              |
| `close-on-click-overlay` | 点击遮罩是否关闭，默认 true            | `boolean`               | `true`                              |
| `close-on-click-action`  | 点击选项后是否关闭，默认 false         | `boolean`               | `false`                             |
| `safe-area-inset-bottom` | 底部安全区内边距，默认 true            | `boolean`               | `true`                              |
| `duration`               | 动效时长（秒），默认 0.3               | `number`                | `0.3`                               |
| `overlay-style`          | 遮罩自定义样式                         | `string`                | `''`                                |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名           | 回调参数                                               | 说明                               |
| ---------------- | ------------------------------------------------------ | ---------------------------------- |
| `update:show`    | `(value: boolean) => void`                             | v-model:show 更新                  |
| `select`         | `(action: KtActionSheetAction, index: number) => void` | 点击选项                           |
| `cancel`         | `() => void`                                           | 点击取消按钮或关闭图标             |
| `open / opened`  | `() => void`                                           | 打开开始 / 结束                    |
| `close / closed` | `() => void`                                           | 关闭开始 / 结束                    |
| `clickOverlay`   | `() => void`                                           | 点击遮罩（close-on-click-overlay） |

### Slots {#slots}

| 名称          | 作用域参数 | 说明                                    |
| ------------- | ---------- | --------------------------------------- |
| `default`     | -          | 选项列表之后的额外面板内容              |
| `title`       | -          | 自定义标题                              |
| `description` | -          | 自定义描述                              |
| `action`      | -          | 自定义选项内容（作用域 action / index） |
| `cancel`      | -          | 自定义取消按钮内容                      |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型                  | 来源文件                   |
| --------------------- | -------------------------- |
| `KtActionSheetAction` | `kt-action-sheet/types.ts` |
| `KtActionSheetProps`  | `kt-action-sheet/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

| 名称                                         | 默认值                     | 说明                 |
| -------------------------------------------- | -------------------------- | -------------------- |
| `--kt-action-sheet-max-height`               | `80%`                      | 面板最大高度         |
| `--kt-action-sheet-header-height`            | `48px`                     | 标题栏高度           |
| `--kt-action-sheet-header-font-size`         | `var(--kt-font-size-lg)`   | 标题字号             |
| `--kt-action-sheet-description-color`        | `var(--kt-text-color-2)`   | 描述文字颜色         |
| `--kt-action-sheet-description-font-size`    | `var(--kt-font-size-md)`   | 描述字号             |
| `--kt-action-sheet-description-line-height`  | `var(--kt-line-height-md)` | 描述行高             |
| `--kt-action-sheet-item-background`          | `var(--kt-background-2)`   | 选项与取消按钮背景   |
| `--kt-action-sheet-item-font-size`           | `var(--kt-font-size-lg)`   | 选项字号             |
| `--kt-action-sheet-item-line-height`         | `var(--kt-line-height-lg)` | 选项行高             |
| `--kt-action-sheet-item-text-color`          | `var(--kt-text-color)`     | 选项文字颜色         |
| `--kt-action-sheet-item-disabled-text-color` | `var(--kt-text-color-3)`   | 禁用/加载项文字颜色  |
| `--kt-action-sheet-item-icon-size`           | `18px`                     | 选项图标尺寸         |
| `--kt-action-sheet-item-icon-margin-right`   | `var(--kt-padding-xs)`     | 选项图标右间距       |
| `--kt-action-sheet-subname-color`            | `var(--kt-text-color-2)`   | 选项副标题颜色       |
| `--kt-action-sheet-subname-font-size`        | `var(--kt-font-size-sm)`   | 选项副标题字号       |
| `--kt-action-sheet-subname-line-height`      | `var(--kt-line-height-sm)` | 选项副标题行高       |
| `--kt-action-sheet-close-icon-size`          | `22px`                     | 关闭图标尺寸         |
| `--kt-action-sheet-close-icon-color`         | `var(--kt-gray-5)`         | 关闭图标颜色         |
| `--kt-action-sheet-close-icon-padding`       | `0 var(--kt-padding-md)`   | 关闭图标左右内边距   |
| `--kt-action-sheet-cancel-text-color`        | `var(--kt-gray-7)`         | 取消按钮文字颜色     |
| `--kt-action-sheet-cancel-padding-top`       | `var(--kt-padding-xs)`     | 取消按钮上方间隙高度 |
| `--kt-action-sheet-cancel-padding-color`     | `var(--kt-background)`     | 取消按钮上方间隙背景 |
| `--kt-action-sheet-loading-icon-size`        | `22px`                     | 加载项图标尺寸       |

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                                  |
| -------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| Android        | 代码已实现，待真机验收 | 复用 kt-popup 的 fixed 层级、transform 动画、遮罩与底部安全区；scroll-view 最大高度 80% 与按压态逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | 复用 kt-popup 的 fixed 层级、transform 动画、遮罩与底部安全区；scroll-view 最大高度 80% 与按压态逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 复用 kt-popup 的 fixed 层级、transform 动画、遮罩与底部安全区；scroll-view 最大高度 80% 与按压态逐端真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | 复用 kt-popup 的 fixed 层级、transform 动画、遮罩与底部安全区；scroll-view 最大高度 80% 与按压态逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 复用 kt-popup 的 fixed 层级、transform 动画、遮罩与底部安全区；scroll-view 最大高度 80% 与按压态逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                                                                                   |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #16 | ActionSheet 复用 `<kt-popup>` 实现底部面板；不提供 `teleport` / `lock-scroll` / `close-on-popstate` / `before-close` / `z-index`；`close-icon` 默认 `close`（Kite 图标集）而非 `cross` |

## 常见问题 {#faq}

### 为什么没有显示取消按钮？ {#faq-1}

与 Vant 4 一致，只有提供 cancel-text 或 #cancel 插槽时才渲染取消按钮；取消按钮与选项之间会渲染 8px 的间隙（--kt-action-sheet-cancel-padding-color）。

### 关闭图标为什么默认是 close 而不是 cross？ {#faq-2}

Kite 内置图标集使用 close 作为关闭图标名称；可通过 close-icon 传入任意内置图标名称替换，差异见 API 差异 #16。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
