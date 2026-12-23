---
demoRoute: tabs
demoGroup: tabs
---

# Tabs

Tags: `<kt-tabs>` · `<kt-tab>` · Group: Navigation

Tabs with equal-width labels, lazy rendering, disabled/dot, custom color and sticky.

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
<kt-tabs v-model="active" @change="onChange">
  <kt-tab name="1" title="Option 1"><text>Content 1</text></kt-tab>
  <kt-tab name="2" title="Option 2" dot><text>Content 2</text></kt-tab>
</kt-tabs>
```

## Demos {#demos}

### Basic usage {#demo-basic}

v-model is a string name; lazyRender defaults to true (content renders on first activation).

<KtDemo title="Basic usage" route="tabs" group="tabs" block="basic">

```vue
<kt-tabs v-model="active">
  <kt-tab name="1" title="Tab 1">Content 1</kt-tab>
  <kt-tab name="2" title="Tab 2">Content 2</kt-tab>
</kt-tabs>
```

</KtDemo>

### Disabled and dot {#demo-disabled}

Disabled tabs cannot be clicked; `dot` shows a red dot on the title.

<KtDemo title="Disabled and dot" route="tabs" group="tabs" block="disabled">

```vue
<kt-tabs v-model="active">
  <kt-tab name="x1" title="Available">Available</kt-tab>
  <kt-tab name="x2" title="Dot label" dot>Dot label</kt-tab>
  <kt-tab name="x3" title="Disabled" disabled>will not show</kt-tab>
</kt-tabs>
```

</KtDemo>

### Borderless {#demo-border}

border=false removes the bottom divider of the tab bar.

<KtDemo title="Borderless" route="tabs" group="tabs" block="border">

```vue
<kt-tabs v-model="active" :border="false">
  <kt-tab name="a" title="Tag A">Content</kt-tab>
  <kt-tab name="b" title="Tag B">Content</kt-tab>
</kt-tabs>
```

</KtDemo>

### Custom color and sticky {#demo-custom}

color overrides the primary color; sticky + offset-top pins the tab bar. Phase 1 uses equal widths, no horizontal scrolling and no sliding indicator (B-level difference).

<KtDemo title="Custom color and sticky" route="tabs" group="tabs" block="custom">

```vue
<kt-tabs v-model="active" sticky :offset-top="0" color="var(--kt-success-color)">
  <kt-tab name="a" title="Green primary">Content</kt-tab>
  <kt-tab name="b" title="Tag B">Content</kt-tab>
</kt-tabs>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop          | Description                                                            | Type      | Default |
| ------------- | ---------------------------------------------------------------------- | --------- | ------- |
| `model-value` | Active tab name, supports v-model. Names are strings.                  | `string`  | `''`    |
| `border`      | Bottom border under the nav bar. Default true.                         | `boolean` | `true`  |
| `sticky`      | Stick the nav bar to the top while scrolling. Default false.           | `boolean` | `false` |
| `offset-top`  | Sticky offset from top in px (only with sticky). Default 0.            | `number`  | `0`     |
| `lazy-render` | Only render a tab's content after it was activated once. Default true. | `boolean` | `true`  |
| `color`       | Active color; defaults to --kt-primary-color.                          | `string`  | `''`    |
| `background`  | Nav background color; defaults to --kt-background.                     | `string`  | `''`    |
| `name`        | Unique tab name (required, must match the v-model value).              | `string`  | `''`    |
| `title`       | Nav label text.                                                        | `string`  | `''`    |
| `disabled`    | Disable tapping this tab.                                              | `boolean` | `false` |
| `dot`         | Red dot on the nav label.                                              | `boolean` | `false` |

All components also accept `custom-class` and `custom-style` (prefer uni-app X style isolation 2.0 `externalClass` for style extensions).

### Events {#events}

| Event               | Callback params             | Description    |
| ------------------- | --------------------------- | -------------- |
| `update:modelValue` | `(name: string) =&gt; void` | v-model switch |
| `change`            | `(name: string) =&gt; void` | Tab changed    |

### Slots {#slots}

| Name      | Scope                                                           | Description |
| --------- | --------------------------------------------------------------- | ----------- |
| `default` | kt-tab instances; the default slot of kt-tab is the tab content |

### Methods {#methods}

_None_

### Type definitions {#types}

| Type            | Source file        |
| --------------- | ------------------ |
| `KtTabsProps`   | `kt-tabs/types.ts` |
| `KtTabProps`    | `kt-tabs/types.ts` |
| `KtTabItemMeta` | `kt-tabs/types.ts` |
| `KtTabProps`    | `kt-tab/types.ts`  |
| `KtTabItemMeta` | `kt-tab/types.ts`  |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                                               |
| ------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Phase 1 uses equal widths, no horizontal scrolling and no sliding indicator (0.2s opacity fade), no swipeable gesture (B level); keep &lt;= 5 tabs on one screen. |
| iOS                 | Implemented, pending device acceptance | Phase 1 uses equal widths, no horizontal scrolling and no sliding indicator (0.2s opacity fade), no swipeable gesture (B level); keep &lt;= 5 tabs on one screen. |
| HarmonyOS next      | Implemented, pending device acceptance | Phase 1 uses equal widths, no horizontal scrolling and no sliding indicator (0.2s opacity fade), no swipeable gesture (B level); keep &lt;= 5 tabs on one screen. |
| Web / H5            | Accepted A (87fcdb4)                   | Phase 1 uses equal widths, no horizontal scrolling and no sliding indicator (0.2s opacity fade), no swipeable gesture (B level); keep &lt;= 5 tabs on one screen. |
| WeChat Mini Program | Implemented, pending device acceptance | Phase 1 uses equal widths, no horizontal scrolling and no sliding indicator (0.2s opacity fade), no swipeable gesture (B level); keep &lt;= 5 tabs on one screen. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                         |
| --- | ----------------------------------------------------------------------------------- |
| #2  | `v-model` is a string name (Vant accepts number \| string).                         |
| #3  | Equal-width layout, no horizontal scrolling, no sliding indicator; line style only. |
| #11 | No swipeable / animated gesture switching in phase 1.                               |

## FAQ {#faq}

### Can I scroll many tabs horizontally? {#faq-1}

No. Phase 1 divides the available width equally and does not scroll; keep the tab count small or use a Grid entry.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
