---
demoRoute: media
demoGroup: image
---

# Image

Tags: `<kt-image>` · Group: Basic

Image component with fit modes, radius/circle, lazy loading and loading/error placeholders.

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
<kt-image src="/static/demo-image.png" :width="120" :height="80" radius="8" />
<kt-image src="/static/demo-image.png" :width="80" :height="80" round fit="cover" />
<kt-image src="/static/not-exists.png" :width="100" :height="100" @error="onError" />
```

## Demos {#demos}

### Basic and fit {#demo-image-basic}

fit supports fill / contain / cover (none and scale-down map to uni image modes).

<KtDemo title="Basic and fit" route="media" group="image" block="image-basic">

```vue
<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="fill" radius="4" />
<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="contain" radius="4" />
<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="cover" radius="4" />
```

</KtDemo>

### Radius and circle {#demo-image-round}

`radius` sets pixel/px radius; `round` renders a 50% circle.

<KtDemo title="Radius and circle" route="media" group="image" block="image-round">

```vue
<kt-image src="/static/demo-image.png" :width="120" :height="80" radius="8" />
<kt-image src="/static/demo-image.png" :width="80" :height="80" round />
```

</KtDemo>

### Loading and error placeholders {#demo-image-loading-error}

Shows a loading placeholder, a failure placeholder and emits error; `lazy-load` only works inside page / scroll-view.

<KtDemo title="Loading and error placeholders" route="media" group="image" block="image-loading-error">

```vue
<kt-image src="/static/not-exists.png" :width="100" :height="100" @error="onError" />
<kt-image src="/static/demo-image.png" :width="120" :height="80" :lazy-load="true" />
```

</KtDemo>

### Custom slots {#demo-image-slots}

`#error` customizes the failure placeholder (no `#loading` slot in phase 1).

<KtDemo title="Custom slots" route="media" group="image" block="image-slots">

```vue
<kt-image src="/static/not-exists.png" :width="100" :height="100">
  <template v-slot:error><text>Load failed</text></template>
</kt-image>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop           | Description                                                                                                        | Type               | Default   |
| -------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------ | --------- |
| `src`          | Image URL.                                                                                                         | `string`           | `''`      |
| `width`        | Width: number (px) or CSS length. Default 100%.                                                                    | `string \| number` | `'100%'`  |
| `height`       | Height: number (px) or CSS length. Default 160px.                                                                  | `string \| number` | `'160px'` |
| `fit`          | Object-fit equivalent. Default "fill". Note: none / scale-down are mapped to uni image modes (center / aspectFit). | `KtImageFit`       | `'fill'`  |
| `radius`       | Corner radius: number (px) or CSS length, or "max" for a pill. Default 0.                                          | `string \| number` | `0`       |
| `round`        | Circular image (50% radius).                                                                                       | `boolean`          | `false`   |
| `lazy-load`    | Lazy load (only effective inside page / scroll-view on supported platforms).                                       | `boolean`          | `false`   |
| `show-loading` | Show a loading indicator while the image loads. Default true.                                                      | `boolean`          | `true`    |
| `show-error`   | Show the error state when loading fails. Default true.                                                             | `boolean`          | `true`    |
| `alt`          | Accessibility text (used as alt where supported).                                                                  | `string`           | `''`      |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event   | Callback params   | Description          |
| ------- | ----------------- | -------------------- |
| `load`  | `(event) => void` | Image loaded         |
| `error` | `(event) => void` | Image failed to load |
| `click` | `(event) => void` | Image clicked        |

### Slots {#slots}

| Name    | Scope | Description                                 |
| ------- | ----- | ------------------------------------------- |
| `error` | -     | Custom placeholder shown when loading fails |

### Methods {#methods}

None

### Type definitions {#types}

| Type           | Source file         |
| -------------- | ------------------- |
| `KtImageFit`   | `kt-image/types.ts` |
| `KtImageProps` | `kt-image/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                      |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Android             | Implemented, pending device acceptance | fit maps to the uni image mode (none→center, scale-down→aspectFit); @load/@error and lazy-load need device verification. |
| iOS                 | Implemented, pending device acceptance | fit maps to the uni image mode (none→center, scale-down→aspectFit); @load/@error and lazy-load need device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | fit maps to the uni image mode (none→center, scale-down→aspectFit); @load/@error and lazy-load need device verification. |
| Web / H5            | Accepted A (87fcdb4)                   | fit maps to the uni image mode (none→center, scale-down→aspectFit); @load/@error and lazy-load need device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | fit maps to the uni image mode (none→center, scale-down→aspectFit); @load/@error and lazy-load need device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

This component has no component-specific differences beyond the shared phase-1 list; see [API differences vs Vant 4](/en/guide/api-differences).

## FAQ {#faq}

### Why does a local image not render in the playground? {#faq-1}

The H5 playground only serves files under its own static directory; use a network URL or copy the asset into the demo project `static/` folder.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
