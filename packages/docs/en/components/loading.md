---
demoRoute: loading
demoGroup: loading
---

# Loading

Loading indicator with circular / spinner / dots, size and color, text and vertical layout, dark mode ready.

Tags: `<kt-loading>` · Group: Feedback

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
<kt-loading></kt-loading>
<kt-loading type="spinner" text="加载中..."></kt-loading>
<kt-loading type="dots" :size="40" color="var(--kt-primary-color)"></kt-loading>
```

## Demos {#demos}

### Loading types {#demo-type}

circular (default, reuses the kt-icon ring style) / spinner (12 lines) / dots (Kite extension).

<KtDemo title="Loading types" route="loading" group="loading" block="type">

```vue
<kt-loading text="默认 circular"></kt-loading>
<kt-loading type="spinner" text="spinner 12 线条"></kt-loading>
<kt-loading type="dots" text="dots 三点"></kt-loading>
```

</KtDemo>

### Text and layout {#demo-text}

Use the text prop or the default slot; vertical stacks the spinner above the text.

<KtDemo title="Text and layout" route="loading" group="loading" block="text">

```vue
<kt-loading text="加载中..."></kt-loading>
<kt-loading type="spinner" vertical text="垂直排列"></kt-loading>
```

</KtDemo>

### Size and color {#demo-color}

size sets width and height; color overrides the spinner, text-color controls the text separately.

<KtDemo title="Size and color" route="loading" group="loading" block="color">

```vue
<kt-loading color="var(--kt-primary-color)" text="自定义颜色"></kt-loading>
<kt-loading
  type="spinner"
  :size="40"
  color="var(--kt-success-color)"
  text-color="var(--kt-success-color)"
  text="大尺寸"
></kt-loading>
<kt-loading type="dots" :size="40" color="var(--kt-warning-color)"></kt-loading>
```

</KtDemo>

### Inline usage {#demo-usage}

Drop it inside buttons, lists or pages; dark mode follows the --kt-* tokens automatically.

<KtDemo title="Inline usage" route="loading" group="loading" block="usage">

```vue
<kt-button type="primary" :loading="true" text="按钮内加载"></kt-button>
<kt-loading type="spinner" :size="18" text="加载中..."></kt-loading>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop         | Description                                                         | Type               | Default      |
| ------------ | ------------------------------------------------------------------- | ------------------ | ------------ |
| `type`       | Loading style: circular (default) \| spinner \| dots.               | `KtLoadingType`    | `'circular'` |
| `size`       | Spinner width/height. Number is px; default 30.                     | `string \| number` | `30`         |
| `color`      | Spinner color; defaults to --kt-loading-spinner-color.              | `string`           | `''`         |
| `text`       | Text next to the spinner. The default slot takes precedence.        | `string`           | `''`         |
| `text-color` | Text color; defaults to --kt-loading-text-color, or color when set. | `string`           | `''`         |
| `text-size`  | Text font size. Number is px; default 14.                           | `string \| number` | `14`         |
| `vertical`   | Stack the spinner above the text. Default false.                    | `boolean`          | `false`      |

All components also accept `custom-class` and `custom-style` (prefer uni-app X style isolation 2.0 `externalClass` for style extensions).

### Events {#events}

_None_

### Slots {#slots}

| Name      | Scope                                              | Description |
| --------- | -------------------------------------------------- | ----------- |
| `default` | Loading text (takes precedence over the text prop) |
| `icon`    | Custom loading icon                                |

### Methods {#methods}

_None_

### Type definitions {#types}

| Type             | Source file           |
| ---------------- | --------------------- |
| `KtLoadingType`  | `kt-loading/types.ts` |
| `KtLoadingProps` | `kt-loading/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

| Name                            | Default                  | Description               |
| ------------------------------- | ------------------------ | ------------------------- |
| `--kt-loading-text-color`       | `var(--kt-text-color-2)` | Text color                |
| `--kt-loading-text-font-size`   | `var(--kt-font-size-md)` | Text font size            |
| `--kt-loading-spinner-color`    | `var(--kt-gray-5)`       | Spinner color             |
| `--kt-loading-spinner-size`     | `30px`                   | Spinner size              |
| `--kt-loading-spinner-duration` | `0.8s`                   | Spinner rotation duration |

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Before device acceptance every platform uses the same status label; never write "passed".

| Platform            | Status                                 | Differences / Notes                                                                                               |
| ------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | CSS rotation/opacity motion and dark mode tokens need per-platform device verification; dots is a Kite extension. |
| iOS                 | Implemented, pending device acceptance | CSS rotation/opacity motion and dark mode tokens need per-platform device verification; dots is a Kite extension. |
| HarmonyOS next      | Implemented, pending device acceptance | CSS rotation/opacity motion and dark mode tokens need per-platform device verification; dots is a Kite extension. |
| Web / H5            | Implemented, pending device acceptance | CSS rotation/opacity motion and dark mode tokens need per-platform device verification; dots is a Kite extension. |
| WeChat Mini Program | Implemented, pending device acceptance | CSS rotation/opacity motion and dark mode tokens need per-platform device verification; dots is a Kite extension. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                                               |
| --- | --------------------------------------------------------------------------------------------------------- |
| #12 | Adds a `dots` type and a `text` prop; `circular` reuses the kt-icon ring style (border rotation, no SVG). |

## FAQ {#faq}

### Why does circular not use an SVG ring? {#faq-1}

For consistent rendering across all five platforms, circular reuses the kt-icon spinner border ring (width/height 100%, currentColor border with a transparent top edge) instead of SVG; size and stroke adapt to the size prop.

### Is dots a Vant 4 type? {#faq-2}

No. dots is a Kite extension added for issue #1; Vant 4.10.2 only provides circular and spinner.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
