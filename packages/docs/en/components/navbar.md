---
demoRoute: nav
demoGroup: navbar
---

# NavBar

Tags: `<kt-navbar>` · Group: Navigation

Top navigation bar, fixed 46px height, left/right text or icons, slots, fixed placeholder and top safe area.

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
<kt-navbar
  title="Kite UI"
  left-text="Back"
  right-text="Menu"
  @click-left="onBack"
  @click-right="onMenu"
/>
```

## Demos {#demos}

### Basic usage {#demo-navbar-basic}

title / left-text / right-text, with clickLeft and clickRight events.

<KtDemo title="Basic usage" route="nav" group="navbar" block="navbar-basic">

```vue
<kt-navbar
  title="Kite UI"
  left-text="Back"
  right-text="Menu"
  @click-left="onBack"
  @click-right="onMenu"
/>
```

</KtDemo>

### Icons {#demo-navbar-slots}

left-arrow / left-icon / right-icon.

<KtDemo title="Icons" route="nav" group="navbar" block="navbar-slots">

```vue
<kt-navbar title="Search" :left-arrow="true" right-icon="search" />
```

</KtDemo>

### Borderless {#demo-navbar-border}

border=false removes the bottom divider.

<KtDemo title="Borderless" route="nav" group="navbar" block="navbar-border">

```vue
<kt-navbar title="Borderless nav bar" :border="false" left-text="Back" right-text="Menu" />
```

</KtDemo>

### Fixed top {#demo-navbar-fixed}

fixed + placeholder; safe-area-inset-top accounts for the status bar (46px + safe area).

<KtDemo title="Fixed top" route="nav" group="navbar" block="navbar-fixed">

```vue
<kt-navbar title="Fixed nav bar" fixed :placeholder="true" :safe-area-inset-top="true" />
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                  | Description                                                               | Type      | Default        |
| --------------------- | ------------------------------------------------------------------------- | --------- | -------------- |
| `title`               | Centered title text.                                                      | `string`  | `''`           |
| `left-text`           | Left text next to the back arrow.                                         | `string`  | `''`           |
| `left-arrow`          | Show the left arrow. Default true.                                        | `boolean` | `true`         |
| `left-icon`           | Left icon name (defaults to arrow-left).                                  | `string`  | `'arrow-left'` |
| `right-text`          | Right text.                                                               | `string`  | `''`           |
| `right-icon`          | Right icon name.                                                          | `string`  | `''`           |
| `fixed`               | Fix the bar to the top of the page. Default false.                        | `boolean` | `false`        |
| `placeholder`         | When fixed, render a placeholder to keep the layout height. Default true. | `boolean` | `true`         |
| `border`              | Bottom 1px border. Default true.                                          | `boolean` | `true`         |
| `safe-area-inset-top` | Add the top safe-area inset as padding. Default false.                    | `boolean` | `false`        |
| `background`          | Background color; defaults to --kt-background.                            | `string`  | `''`           |
| `z-index`             | z-index while fixed. Default 100.                                         | `number`  | `100`          |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event        | Callback params | Description        |
| ------------ | --------------- | ------------------ |
| `clickLeft`  | `() => void`    | Left area clicked  |
| `clickRight` | `() => void`    | Right area clicked |

### Slots {#slots}

| Name    | Scope | Description |
| ------- | ----- | ----------- |
| `left`  | -     | Left slot   |
| `title` | -     | Title slot  |
| `right` | -     | Right slot  |

### Methods {#methods}

None

### Type definitions {#types}

| Type            | Source file          |
| --------------- | -------------------- |
| `KtNavBarProps` | `kt-navbar/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                        |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Android             | Implemented, pending device acceptance | When fixed, the placeholder height is 46px + --kt-safe-area-top (when safe-area-inset-top is true); no dynamic measurement or scroll fade. |
| iOS                 | Implemented, pending device acceptance | When fixed, the placeholder height is 46px + --kt-safe-area-top (when safe-area-inset-top is true); no dynamic measurement or scroll fade. |
| HarmonyOS next      | Implemented, pending device acceptance | When fixed, the placeholder height is 46px + --kt-safe-area-top (when safe-area-inset-top is true); no dynamic measurement or scroll fade. |
| Web / H5            | Accepted A (87fcdb4)                   | When fixed, the placeholder height is 46px + --kt-safe-area-top (when safe-area-inset-top is true); no dynamic measurement or scroll fade. |
| WeChat Mini Program | Implemented, pending device acceptance | When fixed, the placeholder height is 46px + --kt-safe-area-top (when safe-area-inset-top is true); no dynamic measurement or scroll fade. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                   |
| --- | ----------------------------------------------------------------------------- |
| #5  | NavBar is a fixed 46px height with no dynamic measurement or scroll gradient. |

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
