---
demoRoute: nav
demoGroup: sticky
---

# Sticky

Tags: `<kt-sticky>` · Group: Display

Sticky container based on position: sticky with top offset, z-index and background color.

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
<kt-sticky :offset-top="0" background="var(--kt-background)">
  <view>I am a sticky bar</view>
</kt-sticky>
```

## Demos {#demos}

### Sticky {#demo-sticky-basic}

Based on position: sticky, z-index 99; set an opaque background.

<KtDemo title="Sticky" route="nav" group="sticky" block="sticky-basic">

```vue
<kt-sticky :offset-top="0" :z-index="99" background="var(--kt-background)">
  <view>I am a sticky bar</view>
</kt-sticky>
```

</KtDemo>

### Top offset {#demo-sticky-offset}

`offset-top` sets the sticky distance from the top in px.

<KtDemo title="Top offset" route="nav" group="sticky" block="sticky-offset">

```vue
<kt-sticky :offset-top="8" background="var(--kt-background)">
  <view>offset-top = 8</view>
</kt-sticky>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop         | Description                                                                  | Type     | Default |
| ------------ | ---------------------------------------------------------------------------- | -------- | ------- |
| `offset-top` | Stick offset from the top in px. Default 0.                                  | `number` | `0`     |
| `z-index`    | Stacking order while stuck. Default 99.                                      | `number` | `99`    |
| `background` | Optional opaque background color applied while the sticky container scrolls. | `string` | `''`    |

All components also accept `custom-class` and `custom-style` (prefer uni-app X style isolation 2.0 `externalClass` for style extensions).

### Events {#events}

_None_

### Slots {#slots}

| Name      | Scope          | Description |
| --------- | -------------- | ----------- |
| `default` | Sticky content |

### Methods {#methods}

_None_

### Type definitions {#types}

| Type            | Source file          |
| --------------- | -------------------- |
| `KtStickyProps` | `kt-sticky/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                      |
| ------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Depends on position: sticky; platforms without support degrade to normal flow (B level). |
| iOS                 | Implemented, pending device acceptance | Depends on position: sticky; platforms without support degrade to normal flow (B level). |
| HarmonyOS next      | Implemented, pending device acceptance | Depends on position: sticky; platforms without support degrade to normal flow (B level). |
| Web / H5            | Accepted A (87fcdb4)                   | Depends on position: sticky; platforms without support degrade to normal flow (B level). |
| WeChat Mini Program | Implemented, pending device acceptance | Depends on position: sticky; platforms without support degrade to normal flow (B level). |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                   |
| --- | ----------------------------------------------------------------------------- |
| #6  | Sticky uses `position: sticky`; unsupported platforms degrade to normal flow. |

## FAQ {#faq}

### The sticky container does not stick — why? {#faq-1}

The parent scroll container clips it or the platform lacks `position: sticky`. Kite UI falls back to normal flow; use a fixed NavBar instead.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
