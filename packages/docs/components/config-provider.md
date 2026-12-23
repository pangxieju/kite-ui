---
demoRoute: undefined
demoGroup: undefined
---

# ConfigProvider 全局配置

全局配置组件：统一提供主题（亮/暗/跟随系统）、语言、主题变量覆盖与层级基准，是主题与多语言的唯一入口。

标签：`<kt-config-provider>` · 分组：基础组件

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
<kt-config-provider theme="dark" locale="en-US" :theme-vars="{ '--kt-primary-color': '#0f766e' }">
  <view class="page"><kt-cell-group><kt-cell title="Theme" value="dark" /></kt-cell-group></view>
</kt-config-provider>
```

## 代码演示 {#demos}

### 主题切换 {#demo-theme}

theme 支持 light / dark / auto；auto 跟随宿主系统主题，切换后整棵子树消费对应 --kt-* token。

<KtDemo title="主题切换" route="config-provider" block="theme">

```vue
<kt-config-provider theme="dark">
  <view class="page">
    <kt-cell-group><kt-cell title="Theme" value="dark" /></kt-cell-group>
  </view>
</kt-config-provider>
```

</KtDemo>

### 语言切换 {#demo-locale}

locale 动态切换当前语言；语言包需先用 Locale.use(lang, messages) 注册（内置 zh-CN）。

<KtDemo title="语言切换" route="config-provider" block="locale">

```vue
import { Locale } from '@/uni_modules/kite-ui/index' import enUS from
'@/uni_modules/kite-ui/locale/lang/en-US' Locale.use('en-US', enUS)

<kt-config-provider locale="en-US">
  <kt-empty />
</kt-config-provider>
```

</KtDemo>

### 主题变量覆盖 {#demo-theme-vars}

theme-vars 覆盖任意 --kt-* token（键可带或不带 --kt- 前缀），只作用于 ConfigProvider 子树。

<KtDemo title="主题变量覆盖" route="config-provider" block="theme-vars">

```vue
<kt-config-provider :theme-vars="{ '--kt-primary-color': '#0f766e', '--kt-radius-lg': '12px' }">
  <kt-button type="primary">Brand color</kt-button>
</kt-config-provider>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数           | 说明                                                                                                                                              | 类型                           | 默认值                                          |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------------------------------------------- |
| `theme`        | Theme mode. "auto" follows the host system theme. Default "auto".                                                                                 | `KtConfigTheme`                | `'auto'`                                        |
| `color-scheme` | Alias for `theme`; when non-empty it takes precedence over `theme` (uni-app x H5 workaround for the staticized `theme` prop binding). Default "". | `KtConfigTheme \| ''`          | `''`                                            |
| `locale`       | Locale key, "zh-CN" or "en-US". Default "zh-CN".                                                                                                  | `string`                       | `'zh-CN'`                                       |
| `theme-vars`   | Override any --kt-* token, e.g. { "--kt-primary-color": "#0f766e" } or { "primary-color": "#0f766e" }.                                            | `Record&lt;string, string&gt;` | `() =&gt; ({} as Record&lt;string, string&gt;)` |
| `z-index-base` | Base offset added to every Kite UI layer z-index. Default 0.                                                                                      | `number`                       | `0`                                             |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events {#events}

_None_

### Slots {#slots}

| 名称      | 作用域参数 | 说明 |
| --------- | ---------- | ---- |
| `default` | 页面内容   |

### 方法 {#methods}

_None_

### 类型定义 {#types}

| 类型                    | 来源文件                      |
| ----------------------- | ----------------------------- |
| `KtConfigTheme`         | `kt-config-provider/types.ts` |
| `KtConfigProviderProps` | `kt-config-provider/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                          |
| -------------- | ---------------------- | ---------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 主题切换依赖系统主题事件（onAppThemeChange / onHostThemeChange），不支持端只保持 light/dark 显式切换 |
| iOS            | 代码已实现，待真机验收 | 主题切换依赖系统主题事件（onAppThemeChange / onHostThemeChange），不支持端只保持 light/dark 显式切换 |
| HarmonyOS next | 代码已实现，待真机验收 | 主题切换依赖系统主题事件（onAppThemeChange / onHostThemeChange），不支持端只保持 light/dark 显式切换 |
| Web / H5       | 已验收 A（87fcdb4）    | 主题切换依赖系统主题事件（onAppThemeChange / onHostThemeChange），不支持端只保持 light/dark 显式切换 |
| 微信小程序     | 代码已实现，待真机验收 | 主题切换依赖系统主题事件（onAppThemeChange / onHostThemeChange），不支持端只保持 light/dark 显式切换 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。

## 常见问题 {#faq}

### ConfigProvider 应该放在哪里？ {#faq-1}

放在应用或页面根节点，并且只放一个，包裹全部 Kite UI 组件，以保证主题、语言与层级同步。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
