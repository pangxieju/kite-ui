---
demoRoute: tabbar
demoGroup: tabbar
---

# Tabbar

Tags: `<kt-tabbar>` · `<kt-tabbar-item>` · Group: Navigation

Custom bottom tab bar with controlled switching, fixed placement and placeholder, bottom safe area, badges and beforeChange.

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
<kt-tabbar v-model="active">
  <kt-tabbar-item name="home" icon="home" text="Home" />
  <kt-tabbar-item name="cart" icon="cart" text="Cart" badge="3" />
</kt-tabbar>
```

## Demos {#demos}

### Basic usage (fixed) {#demo-basic}

v-model controlled; fixed and placeholder default to true and the bottom safe area is enabled.

<KtDemo title="Basic usage (fixed)" route="tabbar" group="tabbar" block="basic">

```vue
<kt-tabbar v-model="active">
  <kt-tabbar-item name="home" icon="home" text="Home" />
  <kt-tabbar-item name="cart" icon="cart" text="Cart" />
  <kt-tabbar-item name="message" icon="like" text="Message" />
  <kt-tabbar-item name="user" icon="user" text="Mine" />
</kt-tabbar>
```

</KtDemo>

### Badge and dot {#demo-badge}

`badge` shows a number badge, `dot` shows a red dot.

<KtDemo title="Badge and dot" route="tabbar" group="tabbar" block="badge">

```vue
<kt-tabbar v-model="active" :fixed="false">
  <kt-tabbar-item name="home" icon="home" text="Home" badge="2" />
  <kt-tabbar-item name="cart" icon="cart" text="Cart" />
  <kt-tabbar-item name="user" icon="user" text="Mine" dot />
</kt-tabbar>
```

</KtDemo>

### Non-fixed {#demo-non-fixed}

fixed=false keeps the tabbar in the document flow.

<KtDemo title="Non-fixed" route="tabbar" group="tabbar" block="non-fixed">

```vue
<kt-tabbar v-model="active" :fixed="false" :safe-area-inset-bottom="false">
  <kt-tabbar-item name="home" icon="home" text="Home" />
  <kt-tabbar-item name="cart" icon="cart" text="Cart" />
</kt-tabbar>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                     | Description                                                                | Type                                                     | Default     |
| ------------------------ | -------------------------------------------------------------------------- | -------------------------------------------------------- | ----------- |
| `model-value`            | Active item name, supports v-model. Names are strings.                     | `string`                                                 | `''`        |
| `border`                 | Top 1px border. Default true.                                              | `boolean`                                                | `true`      |
| `fixed`                  | Fix the bar to the bottom of the screen. Default true.                     | `boolean`                                                | `true`      |
| `placeholder`            | When fixed, render a placeholder to keep layout height. Default true.      | `boolean`                                                | `true`      |
| `safe-area-inset-bottom` | Add bottom safe-area inset padding. Default true.                          | `boolean`                                                | `true`      |
| `z-index`                | z-index while fixed. Default 200.                                          | `number`                                                 | `200`       |
| `active-color`           | Active icon/text color; defaults to --kt-primary-color.                    | `string`                                                 | `''`        |
| `inactive-color`         | Inactive icon/text color; defaults to --kt-text-color.                     | `string`                                                 | `''`        |
| `before-change`          | Intercept switching: return false (or resolve false) to cancel the change. | `(name: string) =&gt; boolean \| Promise&lt;boolean&gt;` | `undefined` |
| `name`                   | Unique item name (required).                                               | `string`                                                 | `''`        |
| `icon`                   | Icon name from the Kite UI icon set.                                       | `string`                                                 | `''`        |
| `text`                   | Label text.                                                                | `string`                                                 | `''`        |
| `dot`                    | Red dot on the icon.                                                       | `boolean`                                                | `false`     |
| `badge`                  | Badge content on the icon.                                                 | `string`                                                 | `''`        |

All components also accept `custom-class` and `custom-style` (prefer uni-app X style isolation 2.0 `externalClass` for style extensions).

### Events {#events}

| Event               | Callback params             | Description                             |
| ------------------- | --------------------------- | --------------------------------------- |
| `update:modelValue` | `(name: string) =&gt; void` | v-model switch                          |
| `change`            | `(name: string) =&gt; void` | Tab changed (after beforeChange passes) |

### Slots {#slots}

| Name      | Scope                             | Description |
| --------- | --------------------------------- | ----------- |
| `default` | kt-tabbar: list of kt-tabbar-item |
| `icon`    | kt-tabbar-item: icon slot         |
| `default` | kt-tabbar-item: text slot         |

### Methods {#methods}

_None_

### Type definitions {#types}

| Type                | Source file               |
| ------------------- | ------------------------- |
| `KtTabbarProps`     | `kt-tabbar/types.ts`      |
| `KtTabbarItemProps` | `kt-tabbar/types.ts`      |
| `KtTabbarItemProps` | `kt-tabbar-item/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                             |
| ------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | fixed defaults to true with a placeholder (50px + --kt-safe-area-bottom); no route mode (B level); badge positioning needs device verification. |
| iOS                 | Implemented, pending device acceptance | fixed defaults to true with a placeholder (50px + --kt-safe-area-bottom); no route mode (B level); badge positioning needs device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | fixed defaults to true with a placeholder (50px + --kt-safe-area-bottom); no route mode (B level); badge positioning needs device verification. |
| Web / H5            | Accepted A (87fcdb4)                   | fixed defaults to true with a placeholder (50px + --kt-safe-area-bottom); no route mode (B level); badge positioning needs device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | fixed defaults to true with a placeholder (50px + --kt-safe-area-bottom); no route mode (B level); badge positioning needs device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                       |
| --- | ----------------------------------------------------------------- |
| #2  |                                                                   |
| #4  | Tabbar is controlled by `v-model` only; there is no `route` mode. |

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
