---
demoRoute: business
demoGroup: area
---

# Area

Tags: `<kt-area>` · Group: Business

Three-level province/city/district picker: bottom popup with three scrolling columns, bundled common region data, replaceable via area-list.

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
<kt-area v-model:show="show" v-model="area" @confirm="onConfirm" />
```

## Demos {#demos}

### Area picker {#demo-area}

Bottom popup with three columns; v-model returns { province, city, district }.

<KtDemo title="Area picker" route="business" group="area" block="area">

```vue
<kt-area v-model:show="areaShow" v-model="area" @confirm="onAreaConfirm" />
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                     | Description                                                                       | Type             | Default                                            |
| ------------------------ | --------------------------------------------------------------------------------- | ---------------- | -------------------------------------------------- |
| `show`                   | Visibility, supports v-model:show.                                                | `boolean`        | `false`                                            |
| `model-value`            | Selected value, supports v-model.                                                 | `KtAreaValue`    | `() => ({ province: '', city: '', district: '' })` |
| `area-list`              | Region tree; defaults to the bundled common province/city/district data.          | `KtAreaOption[]` | `() => KT_AREA_DATA`                               |
| `title`                  | Title shown in the popup header; empty falls back to the localized default title. | `string`         | `''`                                               |
| `confirm-button-text`    | Confirm button text; empty falls back to the locale "confirm".                    | `string`         | `''`                                               |
| `cancel-button-text`     | Cancel button text; empty falls back to the locale "cancel".                      | `string`         | `''`                                               |
| `overlay`                | Render the overlay behind the panel. Default true.                                | `boolean`        | `true`                                             |
| `close-on-click-overlay` | Close when the overlay is clicked. Default true.                                  | `boolean`        | `true`                                             |
| `round`                  | Rounded panel corners. Default true.                                              | `boolean`        | `true`                                             |
| `safe-area-inset-bottom` | Safe area padding at the panel bottom. Default true.                              | `boolean`        | `true`                                             |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event               | Callback params                | Description                                          |
| ------------------- | ------------------------------ | ---------------------------------------------------- |
| `update:modelValue` | `(value: KtAreaValue) => void` | Updates the selection after confirm                  |
| `update:show`       | `(value: boolean) => void`     | v-model:show update                                  |
| `confirm`           | `(value: KtAreaValue) => void` | Confirm tapped; returns { province, city, district } |
| `cancel`            | `() => void`                   | Cancel tapped or overlay closed                      |
| `open / opened`     | `() => void`                   | Open starts / ends                                   |
| `close / closed`    | `() => void`                   | Close starts / ends                                  |
| `clickOverlay`      | `() => void`                   | Overlay tapped (when close-on-click-overlay is true) |

### Slots {#slots}

None

### Methods {#methods}

| Method    | Type | Description                       |
| --------- | ---- | --------------------------------- |
| `open()`  | -    | Request open (emits update:show)  |
| `close()` | -    | Request close (emits update:show) |

### Type definitions {#types}

| Type           | Source file        |
| -------------- | ------------------ |
| `KtAreaValue`  | `kt-area/types.ts` |
| `KtAreaOption` | `kt-area/types.ts` |
| `KtAreaProps`  | `kt-area/types.ts` |
| `KtAreaExpose` | `kt-area/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                            |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------ |
| Android             | Implemented, pending device acceptance | —                                                                              |
| iOS                 | Implemented, pending device acceptance | —                                                                              |
| HarmonyOS next      | Implemented, pending device acceptance | —                                                                              |
| Web / H5            | Accepted A (87fcdb4)                   | —                                                                              |
| WeChat Mini Program | Implemented, pending device acceptance | Three nested scroll-view columns; inertia scrolling needs device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences {#api-diff}

Deliberate phase-1 API decisions are maintained in the repository (`packages/components/README.md`, section "API differences (phase 1)"). Component pages only reference the entry numbers.

This component has no component-specific differences beyond the shared phase-1 list; see [API differences](/en/guide/api-differences).

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
