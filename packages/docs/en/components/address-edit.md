---
demoRoute: business
demoGroup: address-edit
---

# AddressEdit

Tags: `<kt-address-edit>` · Group: Business

Address edit form: name / tel / area / detail / postal code / default switch, composed from kt-field, kt-cell and kt-area.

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
<kt-address-edit v-model="address" :show-delete="true" @save="onSave" @remove="onRemove" />
```

## Demos {#demos}

### Address edit {#demo-address-edit}

Name / tel / area / detail / postal code / default switch with save and delete events.

<KtDemo title="Address edit" route="business" group="address-edit" block="address-edit">

```vue
<kt-address-edit
  v-model="address"
  :show-delete="true"
  @save="onAddressSave"
  @remove="onAddressRemove"
/>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                 | Description                                                               | Type            | Default    |
| -------------------- | ------------------------------------------------------------------------- | --------------- | ---------- |
| `model-value`        | Editing target; v-model for the whole form.                               | `KtAddressInfo` | `() => ({` |
| `show-postal-code`   | Show the postal-code field. Default true.                                 | `boolean`       | `true`     |
| `show-default`       | Show the set-default switch row. Default true.                            | `boolean`       | `true`     |
| `show-delete`        | Show the delete button. Default false.                                    | `boolean`       | `false`    |
| `save-button-text`   | Save button text; empty falls back to the locale "confirm".               | `string`        | `''`       |
| `delete-button-text` | Delete button text; empty falls back to the locale "delete".              | `string`        | `''`       |
| `area-title`         | Area picker popup title; empty falls back to the localized default title. | `string`        | `''`       |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event               | Callback params                  | Description                                                   |
| ------------------- | -------------------------------- | ------------------------------------------------------------- |
| `update:modelValue` | `(value: KtAddressInfo) => void` | Updates the full form value on any field change               |
| `change`            | `(value: KtAddressInfo) => void` | Field change notification (same payload as update:modelValue) |
| `save`              | `(value: KtAddressInfo) => void` | Save tapped                                                   |
| `remove`            | `(value: KtAddressInfo) => void` | Delete tapped (when show-delete is true)                      |

### Slots {#slots}

None

### Methods {#methods}

| Method     | Type | Description                                        |
| ---------- | ---- | -------------------------------------------------- |
| `save()`   | -    | Trigger save (same as tapping the save button)     |
| `remove()` | -    | Trigger remove (same as tapping the delete button) |

### Type definitions {#types}

| Type                  | Source file                |
| --------------------- | -------------------------- |
| `KtAddressInfo`       | `kt-address-edit/types.ts` |
| `KtAddressEditProps`  | `kt-address-edit/types.ts` |
| `KtAddressEditExpose` | `kt-address-edit/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                           |
| ------------------- | -------------------------------------- | ----------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | —                                                                             |
| iOS                 | Implemented, pending device acceptance | —                                                                             |
| HarmonyOS next      | Implemented, pending device acceptance | —                                                                             |
| Web / H5            | Accepted A (87fcdb4)                   | —                                                                             |
| WeChat Mini Program | Implemented, pending device acceptance | Nested kt-area popup layering inside the form area needs device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences {#api-diff}

Deliberate phase-1 API decisions are maintained in the repository (`packages/components/README.md`, section "API differences (phase 1)"). Component pages only reference the entry numbers.

This component has no component-specific differences beyond the shared phase-1 list; see [API differences](/en/guide/api-differences).

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
