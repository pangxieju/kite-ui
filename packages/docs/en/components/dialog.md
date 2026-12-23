---
demoRoute: dialog
demoGroup: dialog
---

# Dialog

Tags: `<kt-dialog>` · Group: Feedback

Modal dialog with component v-model:show, functional showDialog / showConfirmDialog and async beforeClose loading.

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
<kt-dialog v-model:show="show" title="Title" message="Content" show-cancel-button />
// Functional import { showConfirmDialog } from '@/uni_modules/kite-ui/index' showConfirmDialog({
title: 'Confirm action', message: 'Are you sure you want to proceed?' }).then((action) => {})
```

## Demos {#demos}

### Functional API {#demo-functional}

showDialog shows an alert; showConfirmDialog shows cancel + confirm and resolves to 'confirm' | 'cancel'.

<KtDemo title="Functional API" route="dialog" group="dialog" block="functional">

```vue
import { showDialog, showConfirmDialog } from '@/uni_modules/kite-ui/index' showDialog({ title:
'Title', message: 'This is dialog content' }) showConfirmDialog({ title: 'Confirm action', message:
'Are you sure you want to proceed?' }).then((action) => {})
```

</KtDemo>

### Async beforeClose {#demo-before-close}

Returning a Promise puts the confirm button into a loading state and prevents double clicks.

<KtDemo title="Async beforeClose" route="dialog" group="dialog" block="before-close">

```vue
showConfirmDialog({ title: 'Async intercept', message: 'After clicking confirm 1 seconds before
closing', beforeClose: (action) => new Promise((resolve) => setTimeout(() => resolve(true), 1000)),
})
```

</KtDemo>

### Component usage {#demo-component}

Control visibility with v-model:show; supports title / message / show-cancel-button and confirm / cancel events.

<KtDemo title="Component usage" route="dialog" group="dialog" block="component">

```vue
<kt-dialog
  v-model:show="show"
  title="Component-based Dialog"
  message="via props and event control"
  show-cancel-button
  @confirm="onConfirm"
  @cancel="onCancel"
/>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                     | Description                                                               | Type                                                               | Default     |
| ------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------- |
| `show`                   | Visibility, supports v-model:show.                                        | `boolean`                                                          | `false`     |
| `title`                  | —                                                                         | `string`                                                           | `''`        |
| `message`                | —                                                                         | `string`                                                           | `''`        |
| `message-align`          | Message text alignment: left \| center \| right. Default center.          | `'left' \| 'center' \| 'right'`                                    | `'center'`  |
| `show-cancel-button`     | —                                                                         | `boolean`                                                          | `false`     |
| `show-confirm-button`    | —                                                                         | `boolean`                                                          | `true`      |
| `confirm-button-text`    | —                                                                         | `string`                                                           | `''`        |
| `cancel-button-text`     | —                                                                         | `string`                                                           | `''`        |
| `confirm-button-color`   | —                                                                         | `string`                                                           | `''`        |
| `cancel-button-color`    | —                                                                         | `string`                                                           | `''`        |
| `close-on-click-overlay` | Close when the overlay is clicked. Default false.                         | `boolean`                                                          | `false`     |
| `before-close`           | Intercept close: return false (or resolve false) to keep the dialog open. | `(action: KtDialogAction) =&gt; boolean \| Promise&lt;boolean&gt;` | `undefined` |

All components also accept `custom-class` and `custom-style` (prefer uni-app X style isolation 2.0 `externalClass` for style extensions).

### Events {#events}

| Event            | Callback params                  | Description                          |
| ---------------- | -------------------------------- | ------------------------------------ |
| `update:show`    | `(value: boolean) =&gt; void`    | v-model:show update                  |
| `confirm`        | `(action: 'confirm') =&gt; void` | Confirmed                            |
| `cancel`         | `(action: 'cancel') =&gt; void`  | Cancelled (cancel button or overlay) |
| `open / opened`  | `() =&gt; void`                  | Opening starts / finishes            |
| `close / closed` | `() =&gt; void`                  | Closing starts / finishes            |

### Slots {#slots}

| Name      | Scope                                        | Description |
| --------- | -------------------------------------------- | ----------- |
| `default` | Dialog body (rendered when message is empty) |
| `title`   | Title slot                                   |

### Methods {#methods}

| Method                                             | Type                                                              | Description |
| -------------------------------------------------- | ----------------------------------------------------------------- | ----------- |
| `confirm() / cancel()`                             | Component instance methods, equivalent to clicking confirm/cancel |
| `showDialog(options) / showConfirmDialog(options)` | Functional API returning Promise&lt;'confirm' \| 'cancel'&gt;     |
| `closeDialog(action?)`                             | Close the dialog from the functional API                          |

### Type definitions {#types}

| Type             | Source file          |
| ---------------- | -------------------- |
| `KtDialogAction` | `kt-dialog/types.ts` |
| `KtDialogProps`  | `kt-dialog/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                                                                                        |
| ------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Functional API needs &lt;kt-dialog&gt;&lt;/kt-dialog&gt; mounted on the current page; beforeClose returning a Promise puts the confirm button into loading; layering and overlay need device verification. |
| iOS                 | Implemented, pending device acceptance | Functional API needs &lt;kt-dialog&gt;&lt;/kt-dialog&gt; mounted on the current page; beforeClose returning a Promise puts the confirm button into loading; layering and overlay need device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | Functional API needs &lt;kt-dialog&gt;&lt;/kt-dialog&gt; mounted on the current page; beforeClose returning a Promise puts the confirm button into loading; layering and overlay need device verification. |
| Web / H5            | Accepted A (87fcdb4)                   | Functional API needs &lt;kt-dialog&gt;&lt;/kt-dialog&gt; mounted on the current page; beforeClose returning a Promise puts the confirm button into loading; layering and overlay need device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | Functional API needs &lt;kt-dialog&gt;&lt;/kt-dialog&gt; mounted on the current page; beforeClose returning a Promise puts the confirm button into loading; layering and overlay need device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

This component has no component-specific differences beyond the shared phase-1 list; see [API differences vs Vant 4](/en/guide/api-differences).

## FAQ {#faq}

### How do I close the dialog asynchronously? {#faq-1}

Pass `beforeClose` to `showConfirmDialog`; return a Promise. The confirm button shows a loading state until it resolves, and `false` keeps the dialog open.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
