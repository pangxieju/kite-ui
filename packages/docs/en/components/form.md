---
demoRoute: form
demoGroup: form
---

# Form

Tags: `<kt-form>` · Group: Form

Form container: provides context, registers fields, and unifies validate / resetValidation / submit / getValues / scrollToField; emits submit / failed.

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
<kt-form ref="formRef" :show-error="true" @submit="onSubmit" @failed="onFailed">
  <kt-field v-model="name" name="name" label="Username" :rules="nameRules" />
  <kt-field v-model="phone" name="phone" label="Phone" :rules="phoneRules" />
</kt-form>
<kt-button type="primary" @click="submit">Submit</kt-button>
```

## Demos {#demos}

### Basic usage {#demo-basic}

v-model two-way binding with label / placeholder / clearable.

<KtDemo title="Basic usage" route="form" group="form" block="basic">

```vue
<kt-field v-model="basic" label="Username" placeholder="Enter your username" clearable />
<text>Current input: {{ basic }}</text>
```

</KtDemo>

### Form validation {#demo-rules}

kt-form + rules: required / pattern; a passing submit emits submit, a failing one emits failed.

<KtDemo title="Form validation" route="form" group="form" block="rules">

```vue
<kt-form ref="formRef" :show-error="true" @submit="onSubmit" @failed="onFailed">
  <kt-field v-model="name" name="name" label="Username" placeholder="Enter your username" :rules="nameRules" />
  <kt-field v-model="phone" name="phone" label="Phone" placeholder="Enter phone number" :rules="phoneRules" />
  <kt-button type="primary" size="small" @click="submitForm">Submit</kt-button>
  <kt-button size="small" @click="resetForm">Reset</kt-button>
</kt-form>
```

</KtDemo>

### Password {#demo-password}

type=password with a right-side clear icon.

<KtDemo title="Password" route="form" group="form" block="password">

```vue
<kt-field
  v-model="password"
  type="password"
  label="Password"
  placeholder="Enter your password"
  clearable
/>
```

</KtDemo>

### Textarea and word limit {#demo-textarea}

type=textarea with maxlength=50, show-word-limit word count and autosize auto-height.

<KtDemo title="Textarea and word limit" route="form" group="form" block="textarea">

```vue
<kt-field
  v-model="remark"
  type="textarea"
  label="Remark"
  placeholder="Enter a remark"
  :maxlength="50"
  show-word-limit
  :autosize="true"
/>
```

</KtDemo>

### Error state {#demo-error}

Controlled error state: the input turns red and shows error-message.

<KtDemo title="Error state" route="form" group="form" block="error">

```vue
<kt-field
  v-model="email"
  label="Email"
  placeholder="Enter your email"
  error
  error-message="Invalid email address"
/>
```

</KtDemo>

### Extra slot {#demo-extra}

The #extra slot appends an action (e.g. send code) at the row end without squeezing the input.

<KtDemo title="Extra slot" route="form" group="form" block="extra">

```vue
<kt-field v-model="code" label="Code" placeholder="Enter the code">
  <template v-slot:extra>
    <kt-button type="primary" size="small" @click="sendCode">Send</kt-button>
  </template>
</kt-field>
```

</KtDemo>

### kt-input {#demo-input}

kt-input is a thin kt-field wrapper with no label / validation / error.

<KtDemo title="kt-input" route="form" group="form" block="input">

```vue
<kt-input v-model="keyword" placeholder="Search content" left-icon="search" clearable />
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                  | Description                                                                                         | Type                     | Default      |
| --------------------- | --------------------------------------------------------------------------------------------------- | ------------------------ | ------------ |
| `disabled`            | Disable every field (OR-ed with field.disabled); validation is skipped.                             | `boolean`                | `false`      |
| `readonly`            | Readonly every field (OR-ed with field.readonly); validation is skipped.                            | `boolean`                | `false`      |
| `required`            | Show the required asterisk on every field (does not replace rule validation).                       | `boolean`                | `false`      |
| `label-width`         | Default label width '87px' (6.2em @14); number = px, string px / em. Field may override.            | `string \| number`       | `'87px'`     |
| `label-align`         | Default label alignment; Field may override.                                                        | `KtFieldLabelAlign`      | `'left'`     |
| `input-align`         | Inherited input text alignment; Field may override.                                                 | `KtFieldTextAlign`       | `'left'`     |
| `error-message-align` | Inherited error message alignment; Field may override.                                              | `KtFieldTextAlign`       | `'left'`     |
| `show-error`          | When true, show the red input/message on validation failure; false still blocks submit silently.    | `boolean`                | `false`      |
| `show-error-message`  | When false, never render any field error message (AND-ed with field.showErrorMessage).              | `boolean`                | `true`       |
| `scroll-to-error`     | On failed submit, scroll to the first error field leaving 12px at the top (best-effort, async).     | `boolean`                | `false`      |
| `validate-trigger`    | Auto-validation timing; `all` = onChange + onBlur (submit / manual validate always run everything). | `KtFieldValidateTrigger` | `'onChange'` |
| `validate-first`      | When true, validate fields serially in registration order and stop at the first failure.            | `boolean`                | `false`      |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event    | Callback params                            | Description                                                      |
| -------- | ------------------------------------------ | ---------------------------------------------------------------- |
| `submit` | `(values: Record<string, string>) => void` | Emitted after all fields pass; values only contains named fields |
| `failed` | `(payload: { values, errors }) => void`    | Emitted when validation fails; errors follow registration order  |

### Slots {#slots}

| Name      | Scope | Description                                                         |
| --------- | ----- | ------------------------------------------------------------------- |
| `default` | -     | Place kt-field and other children (Form renders no extra container) |

### Methods {#methods}

| Method                                          | Type | Description                                                  |
| ----------------------------------------------- | ---- | ------------------------------------------------------------ |
| `validate(name?): Promise<{ valid, errors }>`   | -    | Validate all fields or the one matching name (never rejects) |
| `resetValidation(name?): void`                  | -    | Clear validation state and errors for the given / all fields |
| `submit(): Promise<void>`                       | -    | Collect values then validate and emit submit / failed        |
| `getValues(): Record<string, string>`           | -    | Current value of every named field                           |
| `scrollToField(name): void`                     | -    | Scroll to a field (async, no-op where unsupported)           |
| `getValidationStatus(): Record<string, string>` | -    | Validation status keyed by name                              |

### Type definitions {#types}

| Type                   | Source file        |
| ---------------------- | ------------------ |
| `KtFormValues`         | `kt-form/types.ts` |
| `KtFormValidateResult` | `kt-form/types.ts` |
| `KtFormFailedPayload`  | `kt-form/types.ts` |
| `KtFormProps`          | `kt-form/types.ts` |
| `KtFieldHandle`        | `kt-form/types.ts` |
| `KtFormContext`        | `kt-form/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. This is a newly added component; all five platforms are "implemented, pending device acceptance" and must not be marked accepted before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Android             | Implemented, pending device acceptance | Async validation promises and scrollToField's selector query / pageScrollTo need per-platform device verification. |
| iOS                 | Implemented, pending device acceptance | Async validation promises and scrollToField's selector query / pageScrollTo need per-platform device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | Async validation promises and scrollToField's selector query / pageScrollTo need per-platform device verification. |
| Web / H5            | Implemented, pending device acceptance | Async validation promises and scrollToField's selector query / pageScrollTo need per-platform device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | Async validation promises and scrollToField's selector query / pageScrollTo need per-platform device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                                                                                                                                                                                                                    |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| #19 | validate(name?) returns Promise&lt;{ valid, errors }&gt; and never rejects; name accepts a single string only; no colon / scrollToErrorPosition / submitOnEnter; required is boolean only (asterisk derives from rules.required); scrollToError keeps a fixed 12px top margin. |

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
