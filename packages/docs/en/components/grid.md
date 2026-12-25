---
demoRoute: grid
demoGroup: grid
---

# Grid

Tags: `<kt-grid>` · `<kt-grid-item>` · Group: Navigation

Grid entries with column count, gutter, borders, pressed state, square mode and icon badges.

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
<kt-grid :column-num="4" clickable>
  <kt-grid-item icon="home" text="Home" badge="3" />
  <kt-grid-item icon="cart" text="Cart" />
</kt-grid>
```

## Demos {#demos}

### Basic usage {#demo-basic}

4-column grid with borders.

<KtDemo title="Basic usage" route="grid" group="grid" block="basic">

```vue
<kt-grid :column-num="4">
  <kt-grid-item icon="home" text="Home" />
  <kt-grid-item icon="cart" text="Cart" />
  <kt-grid-item icon="user" text="Mine" />
  <kt-grid-item icon="setting" text="Settings" />
</kt-grid>
```

</KtDemo>

### Clickable and badge {#demo-clickable}

`clickable` makes every item clickable; items support `badge` and `dot`.

<KtDemo title="Clickable and badge" route="grid" group="grid" block="clickable">

```vue
<kt-grid :column-num="4" clickable>
  <kt-grid-item icon="cart" text="Cart" badge="3" />
  <kt-grid-item icon="user" text="Mine" dot />
  <kt-grid-item icon="star" text="Favorite" badge="99+" />
  <kt-grid-item icon="setting" text="Settings" />
</kt-grid>
```

</KtDemo>

### Column count {#demo-column-num}

`column-num` supports any count such as 3 or 5.

<KtDemo title="Column count" route="grid" group="grid" block="column-num">

```vue
<kt-grid :column-num="3">...</kt-grid>
<kt-grid :column-num="5" :border="false">...</kt-grid>
```

</KtDemo>

### Gutter {#demo-gutter}

`gutter` is the horizontal padding of each item.

<KtDemo title="Gutter" route="grid" group="grid" block="gutter">

```vue
<kt-grid :column-num="4" :gutter="12" :border="false">...</kt-grid>
```

</KtDemo>

### Square grid {#demo-square}

`square` keeps a fixed 1:1 cell (padding-top: 100%, min-height: 88px fallback); at narrow widths prefer icon-only to avoid vertical text overflow.

<KtDemo title="Square grid" route="grid" group="grid" block="square">

```vue
<kt-grid :column-num="4" :square="true" :border="false">
  <kt-grid-item icon="home" />
  <kt-grid-item icon="cart" />
  <kt-grid-item icon="user" />
  <kt-grid-item icon="setting" />
</kt-grid>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop         | Description                                                                                   | Type      | Default |
| ------------ | --------------------------------------------------------------------------------------------- | --------- | ------- |
| `column-num` | Number of columns. Default 4.                                                                 | `number`  | `4`     |
| `gutter`     | Horizontal gutter between items in px (applied as item side padding). Default 0.              | `number`  | `0`     |
| `border`     | Draw 1px grid lines (outer + inner). Default true.                                            | `boolean` | `true`  |
| `clickable`  | Make all items pressable by default. Default false.                                           | `boolean` | `false` |
| `square`     | Square items (height equals width). Uses percentage padding; verify on device. Default false. | `boolean` | `false` |
| `icon`       | Icon name from the Kite UI icon set.                                                          | `string`  | `''`    |
| `text`       | Text under the icon.                                                                          | `string`  | `''`    |
| `dot`        | Red dot at the icon's top right.                                                              | `boolean` | `false` |
| `badge`      | Badge content at the icon's top right.                                                        | `string`  | `''`    |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event   | Callback params   | Description                                                             |
| ------- | ----------------- | ----------------------------------------------------------------------- |
| `click` | `(event) => void` | kt-grid-item: emitted when the item is clicked (grid or item clickable) |

### Slots {#slots}

| Name      | Scope | Description                 |
| --------- | ----- | --------------------------- |
| `icon`    | -     | kt-grid-item: icon slot     |
| `default` | -     | kt-grid-item: extra content |

### Methods {#methods}

None

### Type definitions {#types}

| Type              | Source file             |
| ----------------- | ----------------------- |
| `KtGridProps`     | `kt-grid/types.ts`      |
| `KtGridItemProps` | `kt-grid-item/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                                                                                                                                                                                 |
| ------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | square uses padding-top: 100% (min-height: 88px fallback, B level); borders are the container frame plus item right/bottom borders. Square cells stay 1:1; at narrow column widths (about 70px) icon + label content can overflow vertically, same as Vant — prefer icon-only or shorten the label. |
| iOS                 | Implemented, pending device acceptance | square uses padding-top: 100% (min-height: 88px fallback, B level); borders are the container frame plus item right/bottom borders. Square cells stay 1:1; at narrow column widths (about 70px) icon + label content can overflow vertically, same as Vant — prefer icon-only or shorten the label. |
| HarmonyOS next      | Implemented, pending device acceptance | square uses padding-top: 100% (min-height: 88px fallback, B level); borders are the container frame plus item right/bottom borders. Square cells stay 1:1; at narrow column widths (about 70px) icon + label content can overflow vertically, same as Vant — prefer icon-only or shorten the label. |
| Web / H5            | Accepted A (87fcdb4)                   | square uses padding-top: 100% (min-height: 88px fallback, B level); borders are the container frame plus item right/bottom borders. Square cells stay 1:1; at narrow column widths (about 70px) icon + label content can overflow vertically, same as Vant — prefer icon-only or shorten the label. |
| WeChat Mini Program | Implemented, pending device acceptance | square uses padding-top: 100% (min-height: 88px fallback, B level); borders are the container frame plus item right/bottom borders. Square cells stay 1:1; at narrow column widths (about 70px) icon + label content can overflow vertically, same as Vant — prefer icon-only or shorten the label. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                                                                                                                                                                                         |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #7  | Grid `square` uses `padding-top: 100%` (`min-height: 88px` fallback); borders are the frame plus item borders; square cells stay 1:1, so icon + text can overflow vertically at narrow widths (same as Vant) — prefer icon-only or a shorter label. |

## FAQ {#faq}

### Why can icon + text overflow in square mode? {#faq-1}

Square cells are fixed 1:1; at narrow widths (about 70px) the vertical icon + label content can overflow the cell, same as Vant. Use icon-only items or shorten the label.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
