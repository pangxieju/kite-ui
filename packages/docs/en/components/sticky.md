---
demoRoute: nav
demoGroup: sticky
---

# Sticky

Tags: `<kt-sticky>` · Group: Display

Sticky container based on position: sticky with top offset, z-index and background color, plus an async IntersectionObserver fixed state and a throttled scroll event.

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
<kt-sticky :offset-top="0" background="var(--kt-background)" @scroll="onStickyScroll">
  <view>{{ isFixed ? 'Fixed' : 'Not fixed' }} · scrollTop = {{ scrollTop }}</view>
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

### Sticky state event {#demo-sticky-event}

The throttled `scroll` event (~200ms) carries `{ scrollTop, isFixed }`; `isFixed` is computed only by an async `uni.createIntersectionObserver` sentinel (1px + relativeToViewport), while `scrollTop` comes from a throttled async selectorQuery poll. Platforms without these APIs keep `isFixed=false` and emit nothing (grade B).

<KtDemo title="Sticky state event" route="nav" group="sticky" block="sticky-event">

```vue
<kt-sticky :offset-top="0" background="var(--kt-background)" @scroll="onStickyScroll">
  <view>{{ fixed ? 'Fixed' : 'Not fixed' }} · scrollTop = {{ scrollTop }}</view>
</kt-sticky>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop         | Description                                                 | Type     | Default |
| ------------ | ----------------------------------------------------------- | -------- | ------- |
| `offset-top` | Stick offset from the top in px. Default 0.                 | `number` | `0`     |
| `z-index`    | Stacking order while stuck. Default 99.                     | `number` | `99`    |
| `background` | Optional opaque background color applied to the sticky bar. | `string` | `''`    |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event    | Callback params                                              | Description                                                 |
| -------- | ------------------------------------------------------------ | ----------------------------------------------------------- |
| `scroll` | `(payload: { scrollTop: number; isFixed: boolean }) => void` | Throttled scroll event (~200ms) with { scrollTop, isFixed } |

### Slots {#slots}

| Name      | Scope | Description    |
| --------- | ----- | -------------- |
| `default` | -     | Sticky content |

### Methods {#methods}

None

### Type definitions {#types}

| Type                    | Source file          |
| ----------------------- | -------------------- |
| `KtStickyProps`         | `kt-sticky/types.ts` |
| `KtStickyScrollPayload` | `kt-sticky/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                                         | Differences / Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance                         | Depends on position: sticky; platforms without support degrade to normal flow. Any `overflow: hidden/auto/scroll` on the page or an ancestor breaks `position: sticky` (the scroll container must not clip it). isFixed is computed only by an async createIntersectionObserver (1px sentinel + relativeToViewport); scrollTop is read through a ~200ms throttled async selectorQuery.scrollOffset poll; platforms without these APIs keep isFixed=false and emit no scroll (grade B, verify per platform). |
| iOS                 | Implemented, pending device acceptance                         | Depends on position: sticky; platforms without support degrade to normal flow. Any `overflow: hidden/auto/scroll` on the page or an ancestor breaks `position: sticky` (the scroll container must not clip it). isFixed is computed only by an async createIntersectionObserver (1px sentinel + relativeToViewport); scrollTop is read through a ~200ms throttled async selectorQuery.scrollOffset poll; platforms without these APIs keep isFixed=false and emit no scroll (grade B, verify per platform). |
| HarmonyOS next      | Implemented, pending device acceptance                         | Depends on position: sticky; platforms without support degrade to normal flow. Any `overflow: hidden/auto/scroll` on the page or an ancestor breaks `position: sticky` (the scroll container must not clip it). isFixed is computed only by an async createIntersectionObserver (1px sentinel + relativeToViewport); scrollTop is read through a ~200ms throttled async selectorQuery.scrollOffset poll; platforms without these APIs keep isFixed=false and emit no scroll (grade B, verify per platform). |
| Web / H5            | Accepted A (87fcdb4 baseline); P2 additions pending acceptance | P2 addition (#22) isFixed / scroll event was not re-accepted with the 87fcdb4 baseline; treated as implemented pending acceptance; page/ancestor overflow:hidden breaks position:sticky (the scroll container must not clip); other differences as above.                                                                                                                                                                                                                                                   |
| WeChat Mini Program | Implemented, pending device acceptance                         | Depends on position: sticky; platforms without support degrade to normal flow. Any `overflow: hidden/auto/scroll` on the page or an ancestor breaks `position: sticky` (the scroll container must not clip it). isFixed is computed only by an async createIntersectionObserver (1px sentinel + relativeToViewport); scrollTop is read through a ~200ms throttled async selectorQuery.scrollOffset poll; platforms without these APIs keep isFixed=false and emit no scroll (grade B, verify per platform). |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                                                                                                                                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #6  | Sticky uses `position: sticky` and degrades to normal flow where unsupported; adds an `isFixed` state and a throttled `scroll` event (isFixed only from async createIntersectionObserver; scrollTop from a ~200ms throttled selectViewport.scrollOffset poll; not emitted where the APIs are unavailable, grade B). |

## FAQ {#faq}

### The sticky container does not stick — why? {#faq-1}

The scroll container clips it or the platform lacks `position: sticky`. `position: sticky` only works when every ancestor between it and the scroll container has `overflow: visible`; setting `overflow: hidden/auto/scroll` on the page or any ancestor (uni-app H5's base style gives every `uni-view` `overflow: hidden`) disables it. Keep containers on the scroll path at `overflow: visible`, or use page-level scrolling with a non-clipping container. On platforms without sticky support Kite UI degrades to normal flow; use a fixed NavBar instead.

### What are the cross-platform risks of the isFixed / scroll event? {#faq-2}

`isFixed` comes only from the async `uni.createIntersectionObserver` (1px sentinel + `relativeToViewport`); `scrollTop` comes from a ~200ms throttled async `selectorQuery.scrollOffset` poll that is cleaned up on unmount. Platforms without these APIs keep `isFixed=false` and emit no `scroll` (grade B); rely on the visual stickiness rather than the event for critical logic.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
