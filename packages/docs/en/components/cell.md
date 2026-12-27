---
demoRoute: cell
demoGroup: cell
---

# Cell

Tags: `<kt-cell>` · `<kt-cell-group>` · Group: Basic

List item and group container with title, label, value, icon, arrow and pressed state.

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
<kt-cell-group title="Group title">
  <kt-cell title="Cell" value="Content" />
  <kt-cell title="Clickable" label="Description" clickable @click="onClick" />
</kt-cell-group>
```

## Demos {#demos}

### Basic usage {#demo-basic}

CellGroup provides the group title and borders; Cell supports title / label / value / icon.

<KtDemo title="Basic usage" route="cell" group="cell" block="basic">

```vue
<kt-cell-group title="Basic usage">
  <kt-cell title="Cell" value="Content" />
  <kt-cell title="Cell" value="Content" label="Description" />
  <kt-cell title="Cell" value="Content" icon="setting" is-link />
</kt-cell-group>
```

</KtDemo>

### Clickable and arrow {#demo-clickable}

`clickable` / `isLink` appends the arrow and emits click.

<KtDemo title="Clickable and arrow" route="cell" group="cell" block="clickable">

```vue
<kt-cell
  title="Clickable cell"
  label="click to trigger on the whole row click"
  clickable
  @click="onClick"
/>
<kt-cell title="Vertically centered" value="center" icon="user" center clickable />
```

</KtDemo>

### Disabled {#demo-disabled}

`disabled`: 0.5 opacity, click is not emitted.

<KtDemo title="Disabled" route="cell" group="cell" block="disabled">

```vue
<kt-cell title="Disabled cell" value="disabled" clickable disabled />
```

</KtDemo>

### Inset group and slots {#demo-inset}

`inset` rounded group, `size=large`, #title slot and the default slot.

<KtDemo title="Inset group and slots" route="cell" group="cell" block="inset">

```vue
<kt-cell-group inset title="Group title">
  <kt-cell title="Large cell" value="large" size="large" />
  <kt-cell title="Right default slot"><kt-button type="primary" size="mini">Action</kt-button></kt-cell>
</kt-cell-group>
```

</KtDemo>

### Custom value slot {#demo-value-slot}

The #value slot takes precedence over the value prop.

<KtDemo title="Custom value slot" route="cell" group="cell" block="value-slot">

```vue
<kt-cell title="Right value slot">
  <template v-slot:value><text>Value slot</text></template>
</kt-cell>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop        | Description                                                                 | Type                  | Default    |
| ----------- | --------------------------------------------------------------------------- | --------------------- | ---------- |
| `title`     | Left title text.                                                            | `string`              | `''`       |
| `label`     | Secondary description below the title.                                      | `string`              | `''`       |
| `value`     | Right value text; the default slot takes precedence when provided.          | `string`              | `''`       |
| `icon`      | Left icon name from the Kite UI icon set.                                   | `string`              | `''`       |
| `is-link`   | Show the right arrow. Implied by `clickable`.                               | `boolean`             | `false`    |
| `clickable` | Make the cell pressable (press feedback + right arrow + click event).       | `boolean`             | `false`    |
| `border`    | Bottom divider line. Default true.                                          | `boolean`             | `true`     |
| `center`    | Vertically center the content. Default false (top aligned, title may wrap). | `boolean`             | `false`    |
| `size`      | Size bucket: normal (min height 44) \| large (taller padding).              | `'normal' \| 'large'` | `'normal'` |
| `disabled`  | Disable interaction: opacity 0.5, no click event.                           | `boolean`             | `false`    |
| `inset`     | Inset card style: 16px side margin, 8px radius, clipped content.            | `boolean`             | `—`        |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event   | Callback params   | Description                                       |
| ------- | ----------------- | ------------------------------------------------- |
| `click` | `(event) => void` | kt-cell: emitted when a clickable cell is clicked |

### Slots {#slots}

| Name      | Scope | Description                                                             |
| --------- | ----- | ----------------------------------------------------------------------- |
| `default` | -     | kt-cell: value slot on the right (takes precedence over the value prop) |
| `title`   | -     | kt-cell: title slot                                                     |
| `default` | -     | kt-cell-group: cells                                                    |
| `title`   | -     | kt-cell-group: group title slot                                         |

### Methods {#methods}

None

### Type definitions {#types}

| Type               | Source file              |
| ------------------ | ------------------------ |
| `KtCellProps`      | `kt-cell/types.ts`       |
| `KtCellGroupProps` | `kt-cell/types.ts`       |
| `KtCellGroupProps` | `kt-cell-group/types.ts` |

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
