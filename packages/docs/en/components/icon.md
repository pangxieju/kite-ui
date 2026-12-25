---
demoRoute: icon
demoGroup: icon
---

# Icon

Tags: `<kt-icon>` · Group: Basic

Icon font based (30 icons in phase 1), colorable, with loading ring and image fallback.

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
<kt-icon name="star-filled" :size="22" color="var(--kt-warning-color)" />
<kt-icon name="loading" :size="22" />
<kt-icon name="image" src="/static/fallback.png" />
```

## Demos {#demos}

### All icons {#demo-basic}

30 semantic icons in phase 1, 16px by default; color inherits the surrounding text color.

<KtDemo title="All icons" route="icon" group="icon" block="basic">

```vue
<kt-icon name="star-filled" :size="22" color="var(--kt-warning-color)" />
<kt-icon name="success" :size="22" color="var(--kt-success-color)" />
<kt-icon name="loading" :size="22" />
```

</KtDemo>

### Size scale {#demo-sizes}

12 / 16 / 22 / 28 / 32.

<KtDemo title="Size scale" route="icon" group="icon" block="sizes">

```vue
<kt-icon name="star-filled" :size="12" />
<kt-icon name="star-filled" :size="16" />
<kt-icon name="star-filled" :size="22" />
<kt-icon name="star-filled" :size="28" />
<kt-icon name="star-filled" :size="32" />
```

</KtDemo>

### Color and dot {#demo-color-badge}

`color` accepts any CSS color; `dot` shows an 8px red dot.

<KtDemo title="Color and dot" route="icon" group="icon" block="color-badge">

```vue
<kt-icon name="fail" :size="22" color="var(--kt-danger-color)" />
<kt-icon name="cart" :size="22" dot color="var(--kt-text-color)" />
```

</KtDemo>

### Image fallback {#demo-src}

When the icon name is unknown or the font is unavailable, render the `src` image.

<KtDemo title="Image fallback" route="icon" group="icon" block="src">

```vue
<kt-icon name="custom" src="/static/demo-image.png" :size="28" />
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop    | Description                                                                    | Type               | Default         |
| ------- | ------------------------------------------------------------------------------ | ------------------ | --------------- |
| `name`  | One of the 30 first-stage icon names, e.g. "arrow-right".                      | `KtIconName`       | `'arrow-right'` |
| `color` | Any CSS color; defaults to inheriting the current text color.                  | `string`           | `''`            |
| `size`  | Number (px) or CSS length; default 16. Design buckets: 12 / 16 / 22 / 28 / 32. | `string \| number` | `16`            |
| `dot`   | Show a red dot on the top-right corner.                                        | `boolean`          | `false`         |
| `src`   | Image fallback used when the icon font is unavailable or the name is unknown.  | `string`           | `''`            |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

None

### Slots {#slots}

None

### Methods {#methods}

None

### Type definitions {#types}

| Type          | Source file        |
| ------------- | ------------------ |
| `KtIconName`  | `kt-icon/types.ts` |
| `KtIconProps` | `kt-icon/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                  |
| ------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | —                                                                                                    |
| iOS                 | Implemented, pending device acceptance | —                                                                                                    |
| HarmonyOS next      | Implemented, pending device acceptance | Icon font loading needs device verification.                                                         |
| Web / H5            | Accepted A (87fcdb4)                   | —                                                                                                    |
| WeChat Mini Program | Implemented, pending device acceptance | Icon font loads through uni.loadFontFace(base64 ttf); verify on device, use `src` image as fallback. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

This component has no component-specific differences beyond the shared phase-1 list; see [API differences vs Vant 4](/en/guide/api-differences).

## FAQ {#faq}

### The icon renders as a blank square — why? {#faq-1}

The icon font may not be loaded on that platform. Call `loadKtIconFont()` early (ConfigProvider does it) or pass `src` to render an image instead.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
