---
demoRoute: swipe-cell
demoGroup: swipe-cell
---

# SwipeCell

Tags: `<kt-swipe-cell>` · Group: Feedback

Swipeable cell with left/right action slots, damped drag and rebound, before-close interception, and open/close methods and events.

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
<kt-swipe-cell name="demo" @click="onClick" @open="onOpen" @close="onClose">
  <template v-slot:right>
    <view class="action">Delete</view>
  </template>
  <kt-cell title="Swipe cell" label="Swipe left to reveal actions" />
</kt-swipe-cell>
```

## Demos {#demos}

### Basic usage {#demo-basic}

Swipe left to reveal the right action button; tapping it emits `click`.

<KtDemo title="Basic usage" route="swipe-cell" group="swipe-cell" block="basic">

```vue
<kt-swipe-cell @click="onClick" @open="onOpen" @close="onClose">
  <template v-slot:right>
    <view class="action">Delete</view>
  </template>
  <kt-cell title="Swipe cell" label="Swipe left to reveal actions" />
</kt-swipe-cell>
```

</KtDemo>

### Left and right actions {#demo-left}

Provides both the `left` and `right` named slots.

<KtDemo title="Left and right actions" route="swipe-cell" group="swipe-cell" block="left">

```vue
<kt-swipe-cell>
  <template v-slot:left><view class="action">Favorite</view></template>
  <template v-slot:right><view class="action">Delete</view></template>
  <kt-cell title="Swipe either way to reveal actions" />
</kt-swipe-cell>
```

</KtDemo>

### before-close interception {#demo-before-close}

When `before-close` returns false the panel is kept open and springs back.

<KtDemo title="before-close interception" route="swipe-cell" group="swipe-cell" block="before-close">

```vue
<kt-swipe-cell :before-close="beforeClose">
  <template v-slot:right><view class="action">Delete</view></template>
  <kt-cell title="before-close intercept example" />
</kt-swipe-cell>
```

</KtDemo>

### Control via methods {#demo-methods}

Call `open('right')` / `close()` through a ref and listen to the open / close events.

<KtDemo title="Control via methods" route="swipe-cell" group="swipe-cell" block="methods">

```vue
<kt-swipe-cell ref="cellRef" @open="onOpen" @close="onClose">
  <template v-slot:right><view class="action">Delete</view></template>
  <kt-cell title="Swipe cell" />
</kt-swipe-cell>
<kt-button @click="cellRef.open('right')">Open right</kt-button>
```

</KtDemo>

### Disabled {#demo-disabled}

When disabled the cell cannot be swiped and does not emit click.

<KtDemo title="Disabled" route="swipe-cell" group="swipe-cell" block="disabled">

```vue
<kt-swipe-cell disabled>
  <template v-slot:right><view class="action">Delete</view></template>
  <kt-cell title="Disabled swipe" />
</kt-swipe-cell>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop           | Description                                                                                                                            | Type                                                             | Default     |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ----------- |
| `name`         | Identifier echoed back through the open / close / click payloads.                                                                      | `string`                                                         | `''`        |
| `disabled`     | Disable swiping and action clicks. Default false.                                                                                      | `boolean`                                                        | `false`     |
| `left-width`   | Left action panel width in px. Auto-measured asynchronously when omitted.                                                              | `number`                                                         | `0`         |
| `right-width`  | Right action panel width in px. Auto-measured asynchronously when omitted.                                                             | `number`                                                         | `0`         |
| `before-close` | Intercept closing: return false (or resolve false) to keep the panel open. Called with the side that is about to close (left / right). | `(position: KtSwipeCellPosition) => boolean \| Promise<boolean>` | `undefined` |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event   | Callback params                                | Description                            |
| ------- | ---------------------------------------------- | -------------------------------------- |
| `open`  | `(payload: { position, name }) => void`        | A side panel opened                    |
| `close` | `(payload: { position, name }) => void`        | Panel closed (subject to before-close) |
| `click` | `(payload: { position, name, event }) => void` | Left/right action or cell body clicked |

### Slots {#slots}

| Name      | Scope | Description        |
| --------- | ----- | ------------------ |
| `default` | -     | Cell content       |
| `left`    | -     | Left action panel  |
| `right`   | -     | Right action panel |

### Methods {#methods}

| Method            | Type | Description                                       |
| ----------------- | ---- | ------------------------------------------------- |
| `open(position?)` | -    | Open the given side (default right)               |
| `close()`         | -    | Close the current panel (subject to before-close) |

### Type definitions {#types}

| Type                      | Source file              |
| ------------------------- | ------------------------ |
| `KtSwipeCellPosition`     | `kt-swipe-cell/types.ts` |
| `KtSwipeCellOpenPayload`  | `kt-swipe-cell/types.ts` |
| `KtSwipeCellClickPayload` | `kt-swipe-cell/types.ts` |
| `KtSwipeCellProps`        | `kt-swipe-cell/types.ts` |
| `KtSwipeCellExpose`       | `kt-swipe-cell/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. This is a newly added component; all five platforms are "implemented, pending device acceptance" and must not be marked accepted before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                                                                                                          |
| ------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | The gesture uses the @touchmove delta to lock direction; vertical gestures are left to page scrolling. Action widths use left-width / right-width when provided, otherwise measured asynchronously with createSelectorQuery. |
| iOS                 | Implemented, pending device acceptance | The gesture uses the @touchmove delta to lock direction; vertical gestures are left to page scrolling. Action widths use left-width / right-width when provided, otherwise measured asynchronously with createSelectorQuery. |
| HarmonyOS next      | Implemented, pending device acceptance | Touch coordinates use clientX/clientY with the same direction lock; pass left-width / right-width explicitly when async measurement is unavailable.                                                                          |
| Web / H5            | Implemented, pending device acceptance | The gesture uses the @touchmove delta to lock direction; vertical gestures are left to page scrolling. Action widths use left-width / right-width when provided, otherwise measured asynchronously with createSelectorQuery. |
| WeChat Mini Program | Implemented, pending device acceptance | Cannot stop scroll chaining, so a locked horizontal drag may slightly nudge the page (grade B).                                                                                                                              |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #17 | SwipeCell avoids synchronous DOM measurement: action widths use left-width / right-width when provided, otherwise measured asynchronously with createSelectorQuery; vertical scrolling is left to direction locking |

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
