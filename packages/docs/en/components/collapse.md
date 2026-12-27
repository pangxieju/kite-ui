---
demoRoute: collapse
demoGroup: collapse
---

# Collapse

Tags: `<kt-collapse>` · `<kt-collapse-item>` · Group: Display

Collapse panels with accordion (array v-model or single-value v-model:active), multiple-open, disabled items and custom title slots.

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
<kt-collapse v-model="active">
  <kt-collapse-item name="1" title="Collapse title" value="Content">
    <text>Collapse content area</text>
  </kt-collapse-item>
</kt-collapse>
```

## Demos {#demos}

### Basic usage {#demo-basic}

v-model is a string[]; click a title to toggle.

<KtDemo title="Basic usage" route="collapse" group="collapse" block="basic">

```vue
<kt-collapse v-model="active">
  <kt-collapse-item name="1" title="Title one" value="Content">Content</kt-collapse-item>
  <kt-collapse-item name="2" title="With description" label="Description">Content</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

### Default open {#demo-default-open}

Initialize v-model with `['1']` to open an item.

<KtDemo title="Default open" route="collapse" group="collapse" block="default-open">

```vue
<kt-collapse v-model="activeDefault">
  <kt-collapse-item name="1" title="Default expanded item" value="Content">Expanded initially</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

### Disabled {#demo-disabled}

Disabled items use 0.5 opacity and ignore clicks.

<KtDemo title="Disabled" route="collapse" group="collapse" block="disabled">

```vue
<kt-collapse-item name="d1" title="Disabled item" disabled>will not expand</kt-collapse-item>
```

</KtDemo>

### Accordion {#demo-accordion}

`accordion` keeps a single item open (v-model stays an array).

<KtDemo title="Accordion" route="collapse" group="collapse" block="accordion">

```vue
<kt-collapse v-model="active2" accordion>
  <kt-collapse-item name="a" title="Accordion 1">Content</kt-collapse-item>
  <kt-collapse-item name="b" title="Accordion 2">Content</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

### Accordion single value {#demo-accordion-active}

`v-model:active` binds a single string directly; the array v-model still works (empty string closes all).

<KtDemo title="Accordion single value" route="collapse" group="collapse" block="accordion-active">

```vue
<kt-collapse v-model:active="activeName" accordion>
  <kt-collapse-item name="a" title="Accordion 1">Content</kt-collapse-item>
  <kt-collapse-item name="b" title="Accordion 2">Content</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

### Multiple, borderless, icon {#demo-multi}

border=false, with a leading icon per item.

<KtDemo title="Multiple, borderless, icon" route="collapse" group="collapse" block="multi">

```vue
<kt-collapse v-model="active3" :border="false">
  <kt-collapse-item name="a" title="item A" icon="setting">A Content</kt-collapse-item>
  <kt-collapse-item name="b" title="item B" icon="user">B Content</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop          | Description                                                                                                                                                                      | Type       | Default                |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ---------------------- |
| `model-value` | Active item names, supports v-model. Always an array; in accordion mode only one name is kept.                                                                                   | `string[]` | `() => [] as string[]` |
| `active`      | Active item name in accordion mode, supports `v-model:active`. Kept separate from the array v-model to avoid a union type; when non-empty it takes precedence over `modelValue`. | `string`   | `''`                   |
| `accordion`   | Accordion mode: only one item open at a time. Default false.                                                                                                                     | `boolean`  | `false`                |
| `border`      | Draw separators (top border on the container, bottom border on each item). Default true.                                                                                         | `boolean`  | `true`                 |
| `name`        | Unique name of this item (required).                                                                                                                                             | `string`   | `''`                   |
| `title`       | Title text.                                                                                                                                                                      | `string`   | `''`                   |
| `label`       | Secondary label under the title.                                                                                                                                                 | `string`   | `''`                   |
| `value`       | Right-side value text.                                                                                                                                                           | `string`   | `''`                   |
| `icon`        | Left icon name.                                                                                                                                                                  | `string`   | `''`                   |
| `is-link`     | Show the expand arrow. Default true.                                                                                                                                             | `boolean`  | `true`                 |
| `disabled`    | Disable toggling: opacity 0.5, no events.                                                                                                                                        | `boolean`  | `false`                |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event               | Callback params                           | Description                                                                  |
| ------------------- | ----------------------------------------- | ---------------------------------------------------------------------------- |
| `update:modelValue` | `(value: string[]) => void`               | kt-collapse: v-model (always an array)                                       |
| `update:active`     | `(name: string) => void`                  | kt-collapse: accordion single-value v-model:active (empty string closes all) |
| `change`            | `(name: string, active: boolean) => void` | kt-collapse: expand state changed                                            |
| `open`              | `(name: string) => void`                  | kt-collapse: an item opened                                                  |
| `close`             | `(name: string) => void`                  | kt-collapse: an item closed                                                  |
| `clickTitle`        | `(name: string) => void`                  | kt-collapse-item: title clicked                                              |

### Slots {#slots}

| Name      | Scope | Description                               |
| --------- | ----- | ----------------------------------------- |
| `default` | -     | kt-collapse-item: collapse content        |
| `title`   | -     | kt-collapse-item: title slot              |
| `value`   | -     | kt-collapse-item: value slot on the right |

### Methods {#methods}

None

### Type definitions {#types}

| Type                  | Source file                 |
| --------------------- | --------------------------- |
| `KtCollapseProps`     | `kt-collapse/types.ts`      |
| `KtCollapseItemProps` | `kt-collapse-item/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                                         | Differences / Notes                                                                                                                                                                                                     |
| ------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance                         | No height animation: arrow rotate(180deg) and a 0.2s content fade need device verification; accordion single-value v-model:active coexists with the array v-model (non-empty active wins) and needs no DOM measurement. |
| iOS                 | Implemented, pending device acceptance                         | No height animation: arrow rotate(180deg) and a 0.2s content fade need device verification; accordion single-value v-model:active coexists with the array v-model (non-empty active wins) and needs no DOM measurement. |
| HarmonyOS next      | Implemented, pending device acceptance                         | No height animation: arrow rotate(180deg) and a 0.2s content fade need device verification; accordion single-value v-model:active coexists with the array v-model (non-empty active wins) and needs no DOM measurement. |
| Web / H5            | Accepted A (87fcdb4 baseline); P2 additions pending acceptance | P2 addition (#22) accordion single-value v-model:active was not re-accepted with the 87fcdb4 baseline; treated as implemented pending acceptance; other differences as above.                                           |
| WeChat Mini Program | Implemented, pending device acceptance                         | No height animation: arrow rotate(180deg) and a 0.2s content fade need device verification; accordion single-value v-model:active coexists with the array v-model (non-empty active wins) and needs no DOM measurement. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description |
| --- | ----------- |
| #1  |             |

## FAQ {#faq}

### How do I bind a single value in accordion mode? {#faq-1}

Use `v-model:active` (`active` / `update:active`) to bind a single string; the array `v-model` remains supported and stays in sync. The two are never combined into a union type. An empty string closes all items.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
