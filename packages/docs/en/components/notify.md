---
demoRoute: notify
demoGroup: notify
---

# Notify

Top/bottom notification bar with types, color, background, duration and functional API; mounted with a page host like Toast.

Tags: `<kt-notify>` · Group: Feedback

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
<kt-notify></kt-notify>
import { showNotify, closeNotify } from '@/uni_modules/kite-ui/index' showNotify({ type: 'success',
message: '保存成功' }) showNotify({ message: '自定义颜色', color: '#ad0000', background: '#ffe1e1'
})
```

## Demos {#demos}

### Notify types {#demo-type}

primary / success / danger (default) / warning; showNotify accepts a string or an options object.

<KtDemo title="Notify types" route="notify" group="notify" block="type">

```vue
<kt-notify></kt-notify>
import { showNotify } from '@/uni_modules/kite-ui/index' showNotify({ type: 'primary', message:
'通知消息示例' }) showNotify({ type: 'success', message: '通知消息示例' }) showNotify({ type:
'danger', message: '通知消息示例' }) showNotify({ type: 'warning', message: '通知消息示例' })
```

</KtDemo>

### Position and duration {#demo-position}

position=bottom slides in from the bottom; duration sets auto-close ms, 0 stays open until closeNotify.

<KtDemo title="Position and duration" route="notify" group="notify" block="position">

```vue
<kt-notify></kt-notify>
showNotify({ position: 'bottom', message: '通知消息示例', duration: 2000 }) showNotify({ type:
'success', message: '通知消息示例', duration: 0 }) closeNotify()
```

</KtDemo>

### Custom color {#demo-custom}

color sets the text color; background overrides the type background.

<KtDemo title="Custom color" route="notify" group="notify" block="custom">

```vue
showNotify({ message: '通知消息示例', color: '#ad0000', background: '#ffe1e1', duration: 2000 })
```

</KtDemo>

### Component mode and safe area {#demo-component}

v-model:show controls visibility; safe-area-inset-top adds top safe-area padding, overlay dims the page.

<KtDemo title="Component mode and safe area" route="notify" group="notify" block="component">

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

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                     | Description                                                                 | Type               | Default    |
| ------------------------ | --------------------------------------------------------------------------- | ------------------ | ---------- |
| `show`                   | Visibility, supports v-model:show.                                          | `boolean`          | `false`    |
| `type`                   | Visual type: primary \| success \| danger (default) \| warning.             | `KtNotifyType`     | `'danger'` |
| `message`                | Text content; the default slot takes precedence when provided.              | `string`           | `''`       |
| `background`             | Background color; overrides the type background when set.                   | `string`           | `''`       |
| `color`                  | Text color; defaults to --kt-notify-text-color.                             | `string`           | `''`       |
| `duration`               | Auto close delay in ms. 0 keeps it open. Default 3000.                      | `number`           | `3000`     |
| `position`               | Vertical position: top (default) \| bottom.                                 | `KtNotifyPosition` | `'top'`    |
| `safe-area-inset-top`    | Add the top safe-area inset as padding when position is top. Default false. | `boolean`          | `false`    |
| `overlay`                | Render a full-screen overlay behind the notify. Default false.              | `boolean`          | `false`    |
| `close-on-click-overlay` | Close when the overlay is clicked. Default true.                            | `boolean`          | `true`     |

All components also accept `custom-class` and `custom-style` (prefer uni-app X style isolation 2.0 `externalClass` for style extensions).

### Events {#events}

| Event            | Callback params               | Description                                               |
| ---------------- | ----------------------------- | --------------------------------------------------------- |
| `update:show`    | `(value: boolean) =&gt; void` | v-model:show update                                       |
| `click`          | `(event: any) =&gt; void`     | Notify panel clicked                                      |
| `open / opened`  | `() =&gt; void`               | Opening starts / finishes                                 |
| `close / closed` | `() =&gt; void`               | Closing starts / finishes                                 |
| `clickOverlay`   | `() =&gt; void`               | Overlay clicked (overlay=true and close-on-click-overlay) |

### Slots {#slots}

| Name      | Scope                                                 | Description |
| --------- | ----------------------------------------------------- | ----------- |
| `default` | Custom notify content (takes precedence over message) |

### Methods {#methods}

| Method                                           | Type                                                                             | Description |
| ------------------------------------------------ | -------------------------------------------------------------------------------- | ----------- |
| `showNotify(options \| string)`                  | Show a notify; a string maps to { message }; auto closes after 3000ms by default |
| `closeNotify()`                                  | Close the current notify and clear the timer                                     |
| `setNotifyDefaultOptions(options)`               | Modify the defaults used by showNotify                                           |
| `resetNotifyDefaultOptions()`                    | Reset the defaults used by showNotify                                            |
| `&lt;kt-notify&gt; 实例 show(options) / close()` | Component methods equivalent to the functional API                               |

### Type definitions {#types}

| Type               | Source file          |
| ------------------ | -------------------- |
| `KtNotifyType`     | `kt-notify/types.ts` |
| `KtNotifyPosition` | `kt-notify/types.ts` |
| `KtNotifyOptions`  | `kt-notify/types.ts` |
| `KtNotifyState`    | `kt-notify/types.ts` |
| `KtNotifyProps`    | `kt-notify/types.ts` |
| `KtNotifyExpose`   | `kt-notify/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

| Name                             | Default                                     | Description        |
| -------------------------------- | ------------------------------------------- | ------------------ |
| `--kt-notify-text-color`         | `var(--kt-white)`                           | Notify text color  |
| `--kt-notify-padding`            | `var(--kt-padding-xs) var(--kt-padding-md)` | Notify padding     |
| `--kt-notify-font-size`          | `var(--kt-font-size-md)`                    | Notify font size   |
| `--kt-notify-line-height`        | `var(--kt-line-height-md)`                  | Notify line height |
| `--kt-notify-primary-background` | `var(--kt-primary-color)`                   | primary background |
| `--kt-notify-success-background` | `var(--kt-success-color)`                   | success background |
| `--kt-notify-danger-background`  | `var(--kt-danger-color)`                    | danger background  |
| `--kt-notify-warning-background` | `var(--kt-warning-color)`                   | warning background |

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Before device acceptance every platform uses the same status label; never write "passed".

| Platform            | Status                                 | Differences / Notes                                                                                                                                                          |
| ------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Functional API needs a &lt;kt-notify&gt;&lt;/kt-notify&gt; host mounted on the current page; safe area, overlay and setTimeout timing need per-platform device verification. |
| iOS                 | Implemented, pending device acceptance | Functional API needs a &lt;kt-notify&gt;&lt;/kt-notify&gt; host mounted on the current page; safe area, overlay and setTimeout timing need per-platform device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | Functional API needs a &lt;kt-notify&gt;&lt;/kt-notify&gt; host mounted on the current page; safe area, overlay and setTimeout timing need per-platform device verification. |
| Web / H5            | Implemented, pending device acceptance | Functional API needs a &lt;kt-notify&gt;&lt;/kt-notify&gt; host mounted on the current page; safe area, overlay and setTimeout timing need per-platform device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | Functional API needs a &lt;kt-notify&gt;&lt;/kt-notify&gt; host mounted on the current page; safe area, overlay and setTimeout timing need per-platform device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                                                                                                                              |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #14 | Notify's functional API needs a `&lt;kt-notify&gt;&lt;/kt-notify&gt;` host on the page; adds `safe-area-inset-top` and an optional `overlay`; no `lock-scroll` / `teleport` / `z-index`. |

## FAQ {#faq}

### Why does showNotify do nothing? {#faq-1}

Mount exactly one `<kt-notify></kt-notify>` host on the current page. uni-app X has no app-wide view layer, so there is no implicit global mount point.

### Why does component mode auto close after 3 seconds? {#faq-2}

duration defaults to 3000ms (same as the functional default); pass `:duration="0"` in component mode to keep it open, or control v-model:show yourself.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
