---
demoRoute: display
demoGroup: tag
---

# Tag

Tags: `<kt-tag>` · Group: Display

Tags for marking and classification; supports type, plain, round, large and closeable.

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
<kt-tag type="primary" text="primary" />
<kt-tag type="primary" plain round text="plain round" />
<kt-tag type="success" closeable text="closeable" @close="onClose" />
```

## Demos {#demos}

### Types and plain {#demo-tag-types}

default / primary / success / warning / danger; solid and plain variants.

<KtDemo title="Types and plain" route="display" group="tag" block="tag-types">

```vue
<kt-tag text="default" />
<kt-tag type="primary" text="primary" />
<kt-tag type="primary" plain text="plain primary" />
<kt-tag type="danger" plain text="plain danger" />
```

</KtDemo>

### Sizes {#demo-tag-sizes}

large: 32px high, 14px font size.

<KtDemo title="Sizes" route="display" group="tag" block="tag-sizes">

```vue
<kt-tag type="success" size="large" text="large" />
```

</KtDemo>

### Round {#demo-tag-round}

`round` uses --kt-radius-max.

<KtDemo title="Round" route="display" group="tag" block="tag-round">

```vue
<kt-tag type="primary" round text="round" />
```

</KtDemo>

### Closeable {#demo-tag-closeable}

`closeable` shows a 12px close icon and emits close.

<KtDemo title="Closeable" route="display" group="tag" block="tag-closeable">

```vue
<kt-tag type="primary" closeable text="closeable" @close="onClose" />
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop        | Description                                                                 | Type        | Default     |
| ----------- | --------------------------------------------------------------------------- | ----------- | ----------- |
| `type`      | Color type. Default "default".                                              | `KtTagType` | `'default'` |
| `size`      | Size: default height 20px, large height 32px. Default "default".            | `KtTagSize` | `'default'` |
| `plain`     | Outline style: transparent background, 1px colored border and colored text. | `boolean`   | `false`     |
| `round`     | Pill radius.                                                                | `boolean`   | `false`     |
| `closeable` | Show a 12px close icon; emits "close" on tap.                               | `boolean`   | `false`     |
| `clickable` | Press feedback (opacity) and click event. Default false.                    | `boolean`   | `false`     |
| `text`      | Text content alternative to the default slot.                               | `string`    | `''`        |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event   | Callback params   | Description                                        |
| ------- | ----------------- | -------------------------------------------------- |
| `click` | `(event) => void` | Emitted on click when clickable is true            |
| `close` | `(event) => void` | Emitted when the close icon is clicked (closeable) |

### Slots {#slots}

| Name      | Scope | Description                                    |
| --------- | ----- | ---------------------------------------------- |
| `default` | -     | Tag text (takes precedence over the text prop) |

### Methods {#methods}

None

### Type definitions {#types}

| Type         | Source file       |
| ------------ | ----------------- |
| `KtTagType`  | `kt-tag/types.ts` |
| `KtTagSize`  | `kt-tag/types.ts` |
| `KtTagProps` | `kt-tag/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes |
| ------------------- | -------------------------------------- | ------------------- |
| Android             | Implemented, pending device acceptance | —                   |
| iOS                 | Implemented, pending device acceptance | —                   |
| HarmonyOS next      | Implemented, pending device acceptance | —                   |
| Web / H5            | Accepted A (87fcdb4)                   | —                   |
| WeChat Mini Program | Implemented, pending device acceptance | —                   |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

This component has no component-specific differences beyond the shared phase-1 list; see [API differences vs Vant 4](/en/guide/api-differences).

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
