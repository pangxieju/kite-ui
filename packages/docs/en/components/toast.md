---
demoRoute: toast
demoGroup: toast
---

# Toast

Tags: `<kt-toast>` · Group: Basic

Lightweight toast with text, loading, success, fail and top/center/bottom positions; functional API.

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
// Mount host on page:
<kt-toast></kt-toast>
import { showToast, showSuccessToast, showLoadingToast, closeToast } from
'@/uni_modules/kite-ui/index' showToast({ message: 'This is a text hint' }) showSuccessToast({
message: 'Success' }) showLoadingToast({ message: 'Loading...', forbidClick: true, duration: 0 })
```

## Demos {#demos}

### Basic usage {#demo-basic}

Mount the `<kt-toast>` host then call the functional API; closes after 2000ms by default.

<KtDemo title="Basic usage" route="toast" group="toast" block="basic">

```vue
import { showToast } from '@/uni_modules/kite-ui/index' showToast({ message: 'This is a text hint'
}) showToast({ message: '3 seconds later', duration: 3000 })
```

</KtDemo>

### Position {#demo-position}

position accepts center (default) / top / bottom.

<KtDemo title="Position" route="toast" group="toast" block="position">

```vue
showToast({ message: 'Top toast', position: 'top' }) showToast({ message: 'Bottom toast', position:
'bottom' })
```

</KtDemo>

### Status {#demo-status}

loading / success / fail; loading does not auto-close and blocks clicks by default.

<KtDemo title="Status" route="toast" group="toast" block="status">

```vue
showLoadingToast({ message: 'Loading...', forbidClick: true, duration: 0 }) showSuccessToast({
message: 'Success' }) showFailToast({ message: 'Failed' }) closeToast()
```

</KtDemo>

### Forbid click and duration {#demo-options}

`forbidClick` blocks the page while shown; a new toast replaces the previous one and restarts the timer.

<KtDemo title="Forbid click and duration" route="toast" group="toast" block="options">

```vue
showToast({ message: 'Block clicks during', forbidClick: true, duration: 1500 })
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

None

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

None

### Slots {#slots}

None

### Methods {#methods}

| Method                                               | Type | Description                                               |
| ---------------------------------------------------- | ---- | --------------------------------------------------------- |
| `showToast(options)`                                 | -    | Show a text toast (auto closes after 2000ms by default)   |
| `showLoadingToast(options)`                          | -    | Show a loading toast (does not auto close, blocks clicks) |
| `showSuccessToast(options) / showFailToast(options)` | -    | Show a success / fail toast                               |
| `closeToast()`                                       | -    | Close the current toast                                   |
| `<kt-toast> instance show(options) / close()`        | -    | Component methods equivalent to the functional API        |

### Type definitions {#types}

None

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                                                                  |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Android             | Implemented, pending device acceptance | Functional API needs &lt;kt-toast&gt;&lt;/kt-toast&gt; mounted on the current page (there is no global view layer); setTimeout timing in background pages needs device verification. |
| iOS                 | Implemented, pending device acceptance | Functional API needs &lt;kt-toast&gt;&lt;/kt-toast&gt; mounted on the current page (there is no global view layer); setTimeout timing in background pages needs device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | Functional API needs &lt;kt-toast&gt;&lt;/kt-toast&gt; mounted on the current page (there is no global view layer); setTimeout timing in background pages needs device verification. |
| Web / H5            | Accepted A (87fcdb4)                   | Functional API needs &lt;kt-toast&gt;&lt;/kt-toast&gt; mounted on the current page (there is no global view layer); setTimeout timing in background pages needs device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | Functional API needs &lt;kt-toast&gt;&lt;/kt-toast&gt; mounted on the current page (there is no global view layer); setTimeout timing in background pages needs device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

This component has no component-specific differences beyond the shared phase-1 list; see [API differences vs Vant 4](/en/guide/api-differences).

## FAQ {#faq}

### Why does `showToast` do nothing? {#faq-1}

Mount exactly one `<kt-toast></kt-toast>` on the current page. uni-app X has no app-wide view layer, so there is no implicit global mount point.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
