---
demoRoute: display
demoGroup: text
---

# Typography Text

Text component with semantic colors, weights, size scale and single-line ellipsis.

Tags: `<kt-text>` · Group: Display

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
<kt-text type="secondary" text="次要文本" />
<kt-text type="strong" size="xl" text="强调标题" />
<kt-text ellipsis text="很长很长的一段单行省略文本" />
```

## Demos {#demos}

### Type and style {#demo-text-basic}

type supports default / primary / success / warning / danger / secondary / plain / strong / italic.

<KtDemo title="Type and style" route="display" group="text" block="text-basic">

```vue
<kt-text type="primary" text="primary 主色文本" />
<kt-text type="secondary" text="secondary 次要文本" />
<kt-text type="strong" size="xl" text="strong 强调标题" />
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

`ellipsis` truncates one line; multiple lines wrap as-is.

<KtDemo title="Single-line ellipsis" route="display" group="text" block="text-clamp">

```vue
<kt-text ellipsis text="这是一段很长很长很长很长很长很长的文本，用于验证单行省略号效果" />
```

</KtDemo>

### Disabled {#demo-text-disabled}

`type=disabled` uses --kt-text-color-4.

<KtDemo title="Disabled" route="display" group="text" block="text-disabled">

```vue
<kt-text type="disabled" text="disabled 禁用文本" />
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop       | Description                                                                                                              | Type         | Default     |
| ---------- | ------------------------------------------------------------------------------------------------------------------------ | ------------ | ----------- |
| `type`     | Semantic color/weight: default primary success warning danger secondary plain disabled strong italic. Default "default". | `KtTextType` | `'default'` |
| `size`     | Size token bucket (xs..display) or a number in px. Default "md" (14px).                                                  | `KtTextSize` | `'md'`      |
| `ellipsis` | Single-line ellipsis. Multi-line line-clamp is not supported in v1.                                                      | `boolean`    | `false`     |
| `text`     | Text content (alternative to the default slot).                                                                          | `string`     | `''`        |

All components also accept `custom-class` and `custom-style` (prefer uni-app X style isolation 2.0 `externalClass` for style extensions).

### Events {#events}

_None_

### Slots {#slots}

| Name      | Scope                                              | Description |
| --------- | -------------------------------------------------- | ----------- |
| `default` | Text content (takes precedence over the text prop) |

### Methods {#methods}

_None_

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

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Before device acceptance every platform uses the same status label; never write "passed".

| Platform            | Status                                 | Differences / Notes                                                                                |
| ------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Only single-line ellipsis in phase 1; multiple lines wrap as-is; italic needs device verification. |
| iOS                 | Implemented, pending device acceptance | Only single-line ellipsis in phase 1; multiple lines wrap as-is; italic needs device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | Only single-line ellipsis in phase 1; multiple lines wrap as-is; italic needs device verification. |
| Web / H5            | Implemented, pending device acceptance | Only single-line ellipsis in phase 1; multiple lines wrap as-is; italic needs device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | Only single-line ellipsis in phase 1; multiple lines wrap as-is; italic needs device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description |
| --- | ----------- |
| #9  |             |

## FAQ {#faq}

### Does `kt-text` support multi-line line-clamp? {#faq-1}

No. Phase 1 only supports single-line `ellipsis`; multi-line text wraps as-is (Vant TextEllipsis has no direct Kite equivalent).

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
