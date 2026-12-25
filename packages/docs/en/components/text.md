---
demoRoute: display
demoGroup: text
---

# Typography Text

Tags: `<kt-text>` · Group: Display

Text component with semantic colors, weights, size scale and single/multi-line ellipsis.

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
<kt-text type="secondary" text="Secondary text" />
<kt-text type="strong" size="xl" text="Emphasis title" />
<kt-text ellipsis text="very long single-line ellipsis text" />
<kt-text ellipsis :rows="2" text="very long two-line ellipsis text" />
```

## Demos {#demos}

### Type and style {#demo-text-basic}

type supports default / primary / success / warning / danger / secondary / plain / strong / italic.

<KtDemo title="Type and style" route="display" group="text" block="text-basic">

```vue
<kt-text type="primary" text="primary Primary text" />
<kt-text type="secondary" text="secondary Secondary text" />
<kt-text type="strong" size="xl" text="strong Emphasis title" />
```

</KtDemo>

### Sizes {#demo-text-sizes}

xs..display scale or a numeric px value.

<KtDemo title="Sizes" route="display" group="text" block="text-sizes">

```vue
<kt-text size="xs" text="xs 10" />
<kt-text size="lg" text="lg 16" />
<kt-text size="xxl" text="xxl 20" />
<kt-text :size="24" text="24px" />
```

</KtDemo>

### Single-line ellipsis {#demo-text-clamp}

`ellipsis` with rows=1 (default): single-line ellipsis.

<KtDemo title="Single-line ellipsis" route="display" group="text" block="text-clamp">

```vue
<kt-text ellipsis text="This is a very long text used to verify the single-line ellipsis effect" />
```

</KtDemo>

### Two-line ellipsis {#demo-text-clamp-2}

`ellipsis` + rows=2 truncates after two lines (degrades to single-line where max-lines is unsupported).

<KtDemo title="Two-line ellipsis" route="display" group="text" block="text-clamp-2">

```vue
<kt-text
  ellipsis
  :rows="2"
  text="Two-line ellipsis: a very long text used to verify the two-line ellipsis effect"
/>
```

</KtDemo>

### Three-line ellipsis {#demo-text-clamp-3}

`ellipsis` + rows=3 truncates after three lines (degrades to single-line where max-lines is unsupported).

<KtDemo title="Three-line ellipsis" route="display" group="text" block="text-clamp-3">

```vue
<kt-text
  ellipsis
  :rows="3"
  text="Three-line ellipsis: a very long text used to verify the three-line ellipsis effect"
/>
```

</KtDemo>

### Disabled {#demo-text-disabled}

`type=disabled` uses --kt-text-color-4.

<KtDemo title="Disabled" route="display" group="text" block="text-disabled">

```vue
<kt-text type="disabled" text="disabled Disabled text" />
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop       | Description                                                                                                              | Type         | Default     |
| ---------- | ------------------------------------------------------------------------------------------------------------------------ | ------------ | ----------- |
| `type`     | Semantic color/weight: default primary success warning danger secondary plain disabled strong italic. Default "default". | `KtTextType` | `'default'` |
| `size`     | Size token bucket (xs..display) or a number in px. Default "md" (14px).                                                  | `KtTextSize` | `'md'`      |
| `ellipsis` | Single-line ellipsis by default. When true and rows &gt; 1, truncate after rows lines.                                   | `boolean`    | `false`     |
| `rows`     | Number of lines before the ellipsis when ellipsis is true. Default 1. Invalid values fall back to 1.                     | `number`     | `1`         |
| `text`     | Text content (alternative to the default slot).                                                                          | `string`     | `''`        |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

None

### Slots {#slots}

| Name      | Scope | Description                                        |
| --------- | ----- | -------------------------------------------------- |
| `default` | -     | Text content (takes precedence over the text prop) |

### Methods {#methods}

None

### Type definitions {#types}

| Type          | Source file        |
| ------------- | ------------------ |
| `KtTextType`  | `kt-text/types.ts` |
| `KtTextSize`  | `kt-text/types.ts` |
| `KtTextProps` | `kt-text/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                                                               |
| ------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Multi-line ellipsis relies on the native text max-lines attribute; platforms where it is unavailable degrade to single-line ellipsis (B level); italic needs device verification. |
| iOS                 | Implemented, pending device acceptance | Multi-line ellipsis relies on the native text max-lines attribute; platforms where it is unavailable degrade to single-line ellipsis (B level); italic needs device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | Multi-line ellipsis relies on the native text max-lines attribute; platforms where it is unavailable degrade to single-line ellipsis (B level); italic needs device verification. |
| Web / H5            | Accepted A (87fcdb4)                   | Multi-line ellipsis relies on the native text max-lines attribute; platforms where it is unavailable degrade to single-line ellipsis (B level); italic needs device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | Multi-line ellipsis relies on the native text max-lines attribute; platforms where it is unavailable degrade to single-line ellipsis (B level); italic needs device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                                                                                                                 |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #9  | Supports single-line `ellipsis` and rows&gt;1 multi-line ellipsis via native `max-lines`; unsupported platforms degrade to single-line (B level); `type` is a single value. |

## FAQ {#faq}

### Does `kt-text` support multi-line ellipsis? {#faq-1}

Yes. Set `ellipsis` with `rows` (e.g. `:rows="2"`). If a platform/device does not support native `max-lines`, it degrades to single-line ellipsis (B-level difference) and never expands the full text.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
