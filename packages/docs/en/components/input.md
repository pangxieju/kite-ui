---
demoRoute: form
demoGroup: input
---

# Input

Tags: `<kt-input>` · Group: Form

Thin kt-field wrapper: forwards a subset of input props plus update:modelValue / focus / blur / clear / left-right icon clicks; no label / rules / validation / error.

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
<kt-input v-model="keyword" placeholder="Search content" left-icon="search" clearable />
```

## Demos {#demos}

### kt-input {#demo-input}

kt-input is a thin kt-field wrapper with no label / validation / error.

<KtDemo title="kt-input" route="form" group="input" block="input">

```vue
<kt-input v-model="keyword" placeholder="Search content" left-icon="search" clearable />
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                  | Description                                                                 | Type                  | Default    |
| --------------------- | --------------------------------------------------------------------------- | --------------------- | ---------- |
| `model-value`         | Input value (v-model). Always a string.                                     | `string`              | `''`       |
| `type`                | Input type: text / number / digit / tel / password / textarea.              | `KtInputType`         | `'text'`   |
| `placeholder`         | Placeholder text.                                                           | `string`              | `''`       |
| `maxlength`           | Max length; -1 = unlimited.                                                 | `number`              | `-1`       |
| `show-word-limit`     | Show a word-count (n/maxlength) under the input.                            | `boolean`             | `false`    |
| `clearable`           | Show the clear icon.                                                        | `boolean`             | `false`    |
| `clear-trigger`       | focus = clear icon when focused and non-empty; always = whenever non-empty. | `KtInputClearTrigger` | `'focus'`  |
| `clear-icon`          | Clear icon name from the Kite icon set (default 'close').                   | `string`              | `'close'`  |
| `left-icon`           | Left icon name (18px, inherits the input text color).                       | `string`              | `''`       |
| `right-icon`          | Right icon name (18px, text-2 color).                                       | `string`              | `''`       |
| `border`              | Bottom 1px divider (default true).                                          | `boolean`             | `true`     |
| `size`                | Size bucket: normal / large.                                                | `KtInputSize`         | `'normal'` |
| `disabled`            | Disabled.                                                                   | `boolean`             | `false`    |
| `readonly`            | Readonly.                                                                   | `boolean`             | `false`    |
| `input-align`         | Input text alignment (default left).                                        | `KtFieldTextAlign`    | `'left'`   |
| `autosize`            | Textarea auto-height; ignored for non-textarea.                             | `boolean`             | `false`    |
| `autosize-min-height` | Textarea auto-height min height (px); 0 uses min-height 60.                 | `number`              | `0`        |
| `autosize-max-height` | Textarea auto-height max height (px); 0 = unlimited.                        | `number`              | `0`        |
| `rows`                | Textarea initial rows; 0 uses the component default.                        | `number`              | `0`        |
| `autocapitalize`      | Pass-through H5 native autocapitalize; ignored elsewhere.                   | `string`              | `''`       |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event               | Callback params           | Description                     |
| ------------------- | ------------------------- | ------------------------------- |
| `update:modelValue` | `(value: string) => void` | Emitted on input change / clear |
| `focus`             | `(value: string) => void` | Focus                           |
| `blur`              | `(value: string) => void` | Blur                            |
| `clear`             | `() => void`              | Clear icon clicked              |
| `clickLeftIcon`     | `(value: string) => void` | Left icon clicked               |
| `clickRightIcon`    | `(value: string) => void` | Right icon clicked              |

### Slots {#slots}

None

### Methods {#methods}

None

### Type definitions {#types}

| Type                  | Source file         |
| --------------------- | ------------------- |
| `KtInputType`         | `kt-input/types.ts` |
| `KtInputSize`         | `kt-input/types.ts` |
| `KtInputClearTrigger` | `kt-input/types.ts` |
| `KtInputProps`        | `kt-input/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. This is a newly added component; all five platforms are "implemented, pending device acceptance" and must not be marked accepted before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                        |
| ------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Reuses the kt-field native input; keyboard types and the clear icon need per-platform device verification. |
| iOS                 | Implemented, pending device acceptance | Reuses the kt-field native input; keyboard types and the clear icon need per-platform device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | Reuses the kt-field native input; keyboard types and the clear icon need per-platform device verification. |
| Web / H5            | Implemented, pending device acceptance | Reuses the kt-field native input; keyboard types and the clear icon need per-platform device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | Reuses the kt-field native input; keyboard types and the clear icon need per-platform device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                                                                                                                                                                                      |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| #22 | Input is a thin kt-field wrapper (no label / rules / validation / error), forwarding only a subset of input props and update:modelValue / focus / blur / clear / left-right icon clicks; it exposes no name / label / rules / error / validator. |

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
