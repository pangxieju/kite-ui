---
demoRoute: popup
demoGroup: popup
---

# Popup

Tags: `<kt-popup>` · Group: Basic

Overlay and popup panel with center / bottom / top / left / right positions and enter/leave transitions.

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
<kt-popup v-model:show="show" position="bottom">
  <view>Popup content</view>
</kt-popup>
```

## Demos {#demos}

### Position {#demo-position}

center / bottom / top / left / right; radius and safe area are handled automatically.

<KtDemo title="Position" route="popup" group="popup" block="position">

```vue
<kt-popup v-model:show="centerShow" position="center">Centered content</kt-popup>
<kt-popup v-model:show="bottomShow" position="bottom">Bottom content</kt-popup>
<kt-popup v-model:show="topShow" position="top">Top content</kt-popup>
```

</KtDemo>

### Round and square {#demo-round}

`round` defaults to false (square); `round=true` renders rounded corners.

<KtDemo title="Round and square" route="popup" group="popup" block="round">

```vue
<kt-popup v-model:show="show" position="center" :round="true">
  <view>Rounded popup</view>
</kt-popup>
```

</KtDemo>

### Overlay and close events {#demo-overlay}

With `close-on-click-overlay=false` only the button closes it; open / closed / clickOverlay events.

<KtDemo title="Overlay and close events" route="popup" group="popup" block="overlay">

```vue
<kt-popup
  v-model:show="show"
  position="bottom"
  :close-on-click-overlay="false"
  @open="onOpen"
  @closed="onClosed"
  @click-overlay="onClickOverlay"
>...</kt-popup>
```

</KtDemo>

### Transition duration {#demo-options}

`duration` is in seconds; 0 shows/hides immediately.

<KtDemo title="Transition duration" route="popup" group="popup" block="options">

```vue
<kt-popup v-model:show="show" :duration="0">Show immediately</kt-popup>
```

</KtDemo>

### Closeable {#demo-closeable}

`closeable` shows a 22px close icon in the top-right corner; clicking it emits close and hides the popup.

<KtDemo title="Closeable" route="popup" group="popup" block="closeable">

```vue
<kt-popup v-model:show="show" position="center" :round="true" closeable @close="onClose">
  <view>Closable popup</view>
</kt-popup>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                     | Description                                                        | Type              | Default    |
| ------------------------ | ------------------------------------------------------------------ | ----------------- | ---------- |
| `show`                   | Visibility, supports v-model:show.                                 | `boolean`         | `false`    |
| `position`               | Where the popup panel is anchored. Default "center".               | `KtPopupPosition` | `'center'` |
| `round`                  | Rounded panel corners. Default false.                              | `boolean`         | `false`    |
| `overlay`                | Render the overlay behind the panel. Default true.                 | `boolean`         | `true`     |
| `close-on-click-overlay` | Close when the overlay is clicked. Default true.                   | `boolean`         | `true`     |
| `closeable`              | Show a close icon in the top-right corner. Default false.          | `boolean`         | `false`    |
| `close-icon`             | Close icon name from the Kite UI icon set. Default "close".        | `string`          | `'close'`  |
| `duration`               | Transition duration in seconds. 0 disables animation. Default 0.3. | `number`          | `0.3`      |
| `overlay-style`          | Overlay color; defaults to --kt-overlay-color.                     | `string`          | `''`       |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event          | Callback params            | Description                                         |
| -------------- | -------------------------- | --------------------------------------------------- |
| `update:show`  | `(value: boolean) => void` | v-model:show update                                 |
| `open`         | `() => void`               | Opening starts                                      |
| `opened`       | `() => void`               | Opening animation finished                          |
| `close`        | `() => void`               | Closing starts                                      |
| `closed`       | `() => void`               | Closing animation finished                          |
| `clickOverlay` | `() => void`               | Overlay click (when close-on-click-overlay is true) |

### Slots {#slots}

| Name      | Scope | Description   |
| --------- | ----- | ------------- |
| `default` | -     | Popup content |

### Methods {#methods}

| Method    | Type | Description                                 |
| --------- | ---- | ------------------------------------------- |
| `open()`  | -    | Open the popup without changing props.show  |
| `close()` | -    | Close the popup without changing props.show |

### Type definitions {#types}

| Type              | Source file         |
| ----------------- | ------------------- |
| `KtPopupPosition` | `kt-popup/types.ts` |
| `KtPopupProps`    | `kt-popup/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

| Name                | Default | Description                                   |
| ------------------- | ------- | --------------------------------------------- |
| `--kt-popup-radius` | `16px`  | Radius for bottom / top / left / right popups |

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                      |
| ------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Full-screen fixed layering, transform transitions, overlay click and safe area need device verification. |
| iOS                 | Implemented, pending device acceptance | Full-screen fixed layering, transform transitions, overlay click and safe area need device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | Full-screen fixed layering, transform transitions, overlay click and safe area need device verification. |
| Web / H5            | Accepted A (87fcdb4)                   | Full-screen fixed layering, transform transitions, overlay click and safe area need device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | Full-screen fixed layering, transform transitions, overlay click and safe area need device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences {#api-diff}

Deliberate phase-1 API decisions are maintained in the repository (`packages/components/README.md`, section "API differences (phase 1)"). Component pages only reference the entry numbers.

| #   | Description                                                                                                                                   |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| #12 | Popup close icon is fixed to the top-right corner; close-icon-position is not provided (closeable / close-icon follow the standard behavior). |

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
