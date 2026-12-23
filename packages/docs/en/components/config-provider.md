---
demoRoute: undefined
demoGroup: undefined
---

# ConfigProvider

Global config provider: theme (light/dark/auto), locale, theme variable overrides and z-index base — the single entry for theming and i18n.

Tags: `<kt-config-provider>` · Group: Basic

> Five platforms: Implemented, pending device acceptance (documentation verified · device testing pending). [Acceptance criteria](/en/compatibility)

## Import {#import}

Kite UI is distributed as a uni_modules package; components are registered automatically through easycom.

### uni_modules (recommended) {#import-uni}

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

### easycom (pages.json) {#import-easycom}

```json
{ "easycom": { "autoscan": true } }
```

### npm (experimental) {#import-npm}

```bash
pnpm add @kite-ui/uni
```

### Usage {#import-usage}

```vue
<kt-config-provider theme="dark" locale="en-US" :theme-vars="{ '--kt-primary-color': '#0f766e' }">
  <view class="page"><kt-cell-group><kt-cell title="Theme" value="dark" /></kt-cell-group></view>
</kt-config-provider>
```

## Demos {#demos}

### Theme {#demo-theme}

theme accepts light / dark / auto; auto follows the host system theme.

<KtDemo title="Theme" route="config-provider" block="theme">

```vue
<kt-config-provider theme="dark">
  <view class="page">
    <kt-cell-group><kt-cell title="Theme" value="dark" /></kt-cell-group>
  </view>
</kt-config-provider>
```

</KtDemo>

### Locale {#demo-locale}

Switch the current language at runtime; messages come from the locale packs registered with Locale.use.

<KtDemo title="Locale" route="config-provider" block="locale">

```vue
import { Locale } from '@/uni_modules/kite-ui/index' import enUS from
'@/uni_modules/kite-ui/locale/lang/en-US' Locale.use('en-US', enUS)

<kt-config-provider locale="en-US">
  <kt-empty />
</kt-config-provider>
```

</KtDemo>

### Theme variables {#demo-theme-vars}

theme-vars overrides any --kt-* token for the subtree.

<KtDemo title="Theme variables" route="config-provider" block="theme-vars">

```vue
<kt-config-provider :theme-vars="{ '--kt-primary-color': '#0f766e', '--kt-radius-lg': '12px' }">
  <kt-button type="primary">Brand color</kt-button>
</kt-config-provider>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop           | Description                                                                                                                                       | Type                           | Default                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------------------------------------------- |
| `theme`        | Theme mode. "auto" follows the host system theme. Default "auto".                                                                                 | `KtConfigTheme`                | `'auto'`                                        |
| `color-scheme` | Alias for `theme`; when non-empty it takes precedence over `theme` (uni-app x H5 workaround for the staticized `theme` prop binding). Default "". | `KtConfigTheme \| ''`          | `''`                                            |
| `locale`       | Locale key, "zh-CN" or "en-US". Default "zh-CN".                                                                                                  | `string`                       | `'zh-CN'`                                       |
| `theme-vars`   | Override any --kt-* token, e.g. { "--kt-primary-color": "#0f766e" } or { "primary-color": "#0f766e" }.                                            | `Record&lt;string, string&gt;` | `() =&gt; ({} as Record&lt;string, string&gt;)` |
| `z-index-base` | Base offset added to every Kite UI layer z-index. Default 0.                                                                                      | `number`                       | `0`                                             |

All components also accept `custom-class` and `custom-style` (prefer uni-app X style isolation 2.0 `externalClass` for style extensions).

### Events {#events}

_None_

### Slots {#slots}

| Name      | Scope        | Description |
| --------- | ------------ | ----------- |
| `default` | Page content |

### Methods {#methods}

_None_

### Type definitions {#types}

| Type                    | Source file                   |
| ----------------------- | ----------------------------- |
| `KtConfigTheme`         | `kt-config-provider/types.ts` |
| `KtConfigProviderProps` | `kt-config-provider/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                                      |
| ------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Theme switching relies on system theme events (onAppThemeChange / onHostThemeChange); platforms without support keep explicit light/dark switching only. |
| iOS                 | Implemented, pending device acceptance | Theme switching relies on system theme events (onAppThemeChange / onHostThemeChange); platforms without support keep explicit light/dark switching only. |
| HarmonyOS next      | Implemented, pending device acceptance | Theme switching relies on system theme events (onAppThemeChange / onHostThemeChange); platforms without support keep explicit light/dark switching only. |
| Web / H5            | Accepted A (87fcdb4)                   | Theme switching relies on system theme events (onAppThemeChange / onHostThemeChange); platforms without support keep explicit light/dark switching only. |
| WeChat Mini Program | Implemented, pending device acceptance | Theme switching relies on system theme events (onAppThemeChange / onHostThemeChange); platforms without support keep explicit light/dark switching only. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

This component has no component-specific differences beyond the shared phase-1 list; see [API differences vs Vant 4](/en/guide/api-differences).

## FAQ {#faq}

### Where should I place ConfigProvider? {#faq-1}

Put exactly one `<kt-config-provider>` at the app or page root and wrap all Kite UI components, so theme, locale and z-index stay in sync.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
