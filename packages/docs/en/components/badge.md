---
demoRoute: display
demoGroup: badge
---

# Badge

Tags: `<kt-badge>` · Group: Display

Badge for numbers, dots or wrapping children with a top-right corner badge.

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
<kt-badge content="3" />
<kt-badge content="120" :max="99" />
<kt-badge dot><view class="box"><kt-icon name="cart" :size="22" /></view></kt-badge>
```

## Demos {#demos}

### Numbers and max {#demo-badge-basic}

`max` defaults to 99 (larger values render 99+); content=0 hides the badge when show-zero=false.

<KtDemo title="Numbers and max" route="display" group="badge" block="badge-basic">

```vue
<kt-badge content="3" />
<kt-badge content="120" :max="99" />
<kt-badge content="0" :show-zero="false" />
```

</KtDemo>

### Dot {#demo-badge-dot}

`dot` shows an 8×8 red dot.

<KtDemo title="Dot" route="display" group="badge" block="badge-dot">

```vue
<kt-badge dot />
```

</KtDemo>

### Color {#demo-badge-color}

`color` overrides the background (default --kt-danger-color).

<KtDemo title="Color" route="display" group="badge" block="badge-color">

```vue
<kt-badge content="new" color="var(--kt-primary-color)" />
```

</KtDemo>

### Standalone {#demo-badge-standalone}

Without children the badge renders on its own.

<KtDemo title="Standalone" route="display" group="badge" block="badge-standalone">

```vue
<kt-badge content="Standalone badge" />
<kt-badge content="99+" />
```

</KtDemo>

### Wrapped badge {#demo-badge-wrapper}

With children the badge is absolutely positioned at the top-right corner.

<KtDemo title="Wrapped badge" route="display" group="badge" block="badge-wrapper">

```vue
<kt-badge content="5"><view class="box"><kt-icon name="cart" :size="22" /></view></kt-badge>
<kt-badge dot><view class="box"><kt-icon name="user" :size="22" /></view></kt-badge>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop        | Description                                                       | Type      | Default |
| ----------- | ----------------------------------------------------------------- | --------- | ------- |
| `content`   | Badge text/number. Empty hides the badge (unless `dot` is true).  | `string`  | `''`    |
| `max`       | Max numeric value; larger values render as `${max}+`. Default 99. | `number`  | `99`    |
| `dot`       | Render an 8px red dot instead of content.                         | `boolean` | `false` |
| `color`     | Custom background color (CSS color). Default --kt-danger-color.   | `string`  | `''`    |
| `show-zero` | Show the badge when content is 0. Default true.                   | `boolean` | `true`  |
| `visible`   | Visibility switch. Default true.                                  | `boolean` | `true`  |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

None

### Slots {#slots}

| Name      | Scope | Description                                                             |
| --------- | ----- | ----------------------------------------------------------------------- |
| `default` | -     | Wrapped child element (the badge is positioned at the top-right corner) |

### Methods {#methods}

None

### Type definitions {#types}

| Type           | Source file         |
| -------------- | ------------------- |
| `KtBadgeProps` | `kt-badge/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                   |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Corner badge uses position: absolute + translate(50%, -50%); verify on each platform. |
| iOS                 | Implemented, pending device acceptance | Corner badge uses position: absolute + translate(50%, -50%); verify on each platform. |
| HarmonyOS next      | Implemented, pending device acceptance | Corner badge uses position: absolute + translate(50%, -50%); verify on each platform. |
| Web / H5            | Accepted A (87fcdb4)                   | Corner badge uses position: absolute + translate(50%, -50%); verify on each platform. |
| WeChat Mini Program | Implemented, pending device acceptance | Corner badge uses position: absolute + translate(50%, -50%); verify on each platform. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

This component has no component-specific differences beyond the shared phase-1 list; see [API differences vs Vant 4](/en/guide/api-differences).

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
