---
demoRoute: button
demoGroup: button
---

# Button

Tags: `<kt-button>` · Group: Basic

Buttons trigger actions; supports type, size, plain, round, loading and disabled.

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
<kt-button type="primary" @click="onClick">Primary button</kt-button>
<kt-button type="primary" plain round>Plain rounded</kt-button>
<kt-button type="primary" :loading="loading" loading-text="Submitting">Submit</kt-button>
```

## Demos {#demos}

### Button types {#demo-types}

`type` accepts default / primary / success / warning / danger / text.

<KtDemo title="Button types" route="button" group="button" block="types">

```vue
<kt-button type="default">Default</kt-button>
<kt-button type="primary">Primary</kt-button>
<kt-button type="success">Success</kt-button>
<kt-button type="warning">Warning</kt-button>
<kt-button type="danger">Danger</kt-button>
<kt-button type="text">Text</kt-button>
```

</KtDemo>

### Plain button {#demo-plain}

`plain`: transparent background with type-colored border and text.

<KtDemo title="Plain button" route="button" group="button" block="plain">

```vue
<kt-button type="primary" plain>Primary</kt-button>
<kt-button type="success" plain>Success</kt-button>
<kt-button type="danger" plain>Danger</kt-button>
```

</KtDemo>

### Button sizes {#demo-sizes}

large 50 / default 44 / small 32 / mini 24.

<KtDemo title="Button sizes" route="button" group="button" block="sizes">

```vue
<kt-button type="primary" size="large">Large</kt-button>
<kt-button type="primary">Default</kt-button>
<kt-button type="primary" size="small">Small</kt-button>
<kt-button type="primary" size="mini">Mini</kt-button>
```

</KtDemo>

### Shape and icon buttons {#demo-shape}

`round` pill, `square` right angles, `block` full width, `icon-only` icon-only button.

<KtDemo title="Shape and icon buttons" route="button" group="button" block="shape">

```vue
<kt-button type="primary" round>Round</kt-button>
<kt-button type="primary" square>Square</kt-button>
<kt-button type="primary" icon-only icon="search" />
<kt-button type="primary" block>Block button</kt-button>
```

</KtDemo>

### Icon and loading {#demo-icon-loading}

`icon` renders a leading icon; a loading button shows a spinner and does not emit click.

<KtDemo title="Icon and loading" route="button" group="button" block="icon-loading">

```vue
<kt-button type="primary" icon="search">Search</kt-button>
<kt-button type="primary" :loading="loading" loading-text="Submitting">Submit</kt-button>
```

</KtDemo>

### Disabled {#demo-disabled-block}

`disabled`: 0.5 opacity and no click event.

<KtDemo title="Disabled" route="button" group="button" block="disabled-block">

```vue
<kt-button type="primary" disabled>Disabled</kt-button>
<kt-button type="primary" plain disabled>Plain Disabled</kt-button>
```

</KtDemo>

### Custom color {#demo-color}

Phase 1 has no `color` prop; override the background with `custom-style` (see the Vant difference entry).

<KtDemo title="Custom color" route="button" group="button" block="color">

```vue
<kt-button
  type="primary"
  custom-style="background-color: var(--kt-warning-color);"
>Warning Background</kt-button>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop           | Description                                                                | Type           | Default     |
| -------------- | -------------------------------------------------------------------------- | -------------- | ----------- |
| `type`         | Button style type. Default "default".                                      | `KtButtonType` | `'default'` |
| `size`         | Height/typography bucket: mini 24px, small 32px, default 44px, large 50px. | `KtButtonSize` | `'default'` |
| `plain`        | Outline style: transparent background with a colored 1px border.           | `boolean`      | `false`     |
| `round`        | Pill radius (--kt-radius-max).                                             | `boolean`      | `false`     |
| `square`       | No radius.                                                                 | `boolean`      | `false`     |
| `block`        | Full width.                                                                | `boolean`      | `false`     |
| `icon-only`    | Icon-only square button (no text, no default slot).                        | `boolean`      | `false`     |
| `icon`         | Leading icon name from the Kite UI icon set.                               | `string`       | `''`        |
| `text`         | Text content; the default slot takes precedence when provided.             | `string`       | `''`        |
| `loading`      | Show a loading indicator and ignore clicks.                                | `boolean`      | `false`     |
| `loading-text` | Text shown while loading (defaults to `text`).                             | `string`       | `''`        |
| `disabled`     | Disabled state: opacity 0.5, no click event.                               | `boolean`      | `false`     |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event   | Callback params   | Description                                               |
| ------- | ----------------- | --------------------------------------------------------- |
| `click` | `(event) => void` | Emitted on click; disabled or loading buttons do not emit |

### Slots {#slots}

| Name      | Scope | Description                                          |
| --------- | ----- | ---------------------------------------------------- |
| `default` | -     | Button content (takes precedence over the text prop) |

### Methods {#methods}

None

### Type definitions {#types}

| Type            | Source file          |
| --------------- | -------------------- |
| `KtButtonType`  | `kt-button/types.ts` |
| `KtButtonSize`  | `kt-button/types.ts` |
| `KtButtonProps` | `kt-button/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                             |
| ------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Loading spinner relies on transform animation; restricted platforms fall back to a static ring. |
| iOS                 | Implemented, pending device acceptance | Loading spinner relies on transform animation; restricted platforms fall back to a static ring. |
| HarmonyOS next      | Implemented, pending device acceptance | Loading spinner relies on transform animation; restricted platforms fall back to a static ring. |
| Web / H5            | Accepted A (87fcdb4)                   | Loading spinner relies on transform animation; restricted platforms fall back to a static ring. |
| WeChat Mini Program | Implemented, pending device acceptance | Loading spinner relies on transform animation; restricted platforms fall back to a static ring. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

This component has no component-specific differences beyond the shared phase-1 list; see [API differences vs Vant 4](/en/guide/api-differences).

## FAQ {#faq}

### How do I customize the button color? {#faq-1}

Phase 1 has no `color` prop. Pass `custom-style="background-color: ..."` or override `--kt-primary-color` on a container.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
