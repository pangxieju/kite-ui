---
demoRoute: form
demoGroup: field
---

# Field

Tags: `<kt-field>` · Group: Form

Form input row: native input/textarea with label / required / clear / word limit / error / rules validation; ref exposes validate / resetValidation; #extra slot at the row end.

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
<kt-field v-model="username" label="Username" placeholder="Enter your username" clearable />
<kt-field
  v-model="remark"
  type="textarea"
  label="Remark"
  :maxlength="50"
  show-word-limit
  :autosize="true"
/>
```

## Demos {#demos}

### Basic usage {#demo-basic}

v-model two-way binding with label / placeholder / clearable.

<KtDemo title="Basic usage" route="form" group="field" block="basic">

```vue
<kt-field v-model="basic" label="Username" placeholder="Enter your username" clearable />
<text>Current input: {{ basic }}</text>
```

</KtDemo>

### Form validation {#demo-rules}

kt-form + rules: required / pattern; a passing submit emits submit, a failing one emits failed.

<KtDemo title="Form validation" route="form" group="field" block="rules">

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

<KtDemo title="Password" route="form" group="field" block="password">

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

<KtDemo title="Textarea and word limit" route="form" group="field" block="textarea">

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

<KtDemo title="Error state" route="form" group="field" block="error">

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

<KtDemo title="Extra slot" route="form" group="field" block="extra">

```vue
<kt-field v-model="code" label="Code" placeholder="Enter the code">
  <template v-slot:extra>
    <kt-button type="primary" size="small" @click="sendCode">Send</kt-button>
  </template>
</kt-field>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                  | Description                                                                                             | Type                      | Default    |
| --------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------- | ---------- |
| `model-value`         | Input value (v-model). Always a string.                                                                 | `string`                  | `''`       |
| `name`                | Field name: key for validation errors / submit values.                                                  | `string`                  | `''`       |
| `label`               | Left label text (or the #label slot).                                                                   | `string`                  | `''`       |
| `label-width`         | Label width; '' inherits the Form (default '87px'). Number = px, string accepts px / em.                | `string \| number`        | `''`       |
| `label-align`         | Label alignment; '' inherits the Form. `top` gives the label full width + 4px bottom margin.            | `KtFieldLabelAlign \| ''` | `''`       |
| `required`            | Show the required asterisk (effective = field \| form \| a required rule); does not replace validation. | `boolean`                 | `false`    |
| `rules`               | Pure data validation rules (factory returns a fresh array).                                             | `KtFieldRule[]`           | `() => []` |
| `validator`           | Sync custom validator: '' passes, a non-empty string fails (runs after rules pass).                     | `KtFieldValidator`        | `—`        |
| `async-validator`     | Async custom validator: Promise&lt;string&gt;, '' passes (runs after rules + validator).                | `KtFieldAsyncValidator`   | `—`        |
| `type`                | Input type: text / number / digit / tel / password / textarea / email / url / search.                   | `KtFieldType`             | `'text'`   |
| `placeholder`         | Placeholder text (turns danger color in the error state).                                               | `string`                  | `''`       |
| `maxlength`           | Max length; -1 = unlimited; word limit shows n/maxlength when &gt; 0.                                   | `number`                  | `-1`       |
| `show-word-limit`     | Show a word-count (n/maxlength) under the input.                                                        | `boolean`                 | `false`    |
| `clearable`           | Show the clear icon.                                                                                    | `boolean`                 | `false`    |
| `clear-trigger`       | focus = clear icon appears when focused and non-empty; always = whenever non-empty.                     | `KtFieldClearTrigger`     | `'focus'`  |
| `clear-icon`          | Clear icon name from the Kite icon set (phase 1 default 'close').                                       | `string`                  | `'close'`  |
| `left-icon`           | Left icon name (18px, inherits the input text color).                                                   | `string`                  | `''`       |
| `right-icon`          | Right icon name (18px, text-2 color).                                                                   | `string`                  | `''`       |
| `border`              | Bottom 1px divider (indented 16px from the content start).                                              | `boolean`                 | `true`     |
| `size`                | Size bucket: normal / large (padding 12, 16px font, 22 line-height).                                    | `KtFieldSize`             | `'normal'` |
| `disabled`            | Disabled (effective = field OR form); color-only, not validated / no error shown.                       | `boolean`                 | `false`    |
| `readonly`            | Readonly (effective = field OR form); normal appearance, not validated / no error shown.                | `boolean`                 | `false`    |
| `input-align`         | Input text alignment; '' inherits the Form (default left).                                              | `KtFieldTextAlign \| ''`  | `''`       |
| `autosize`            | Textarea auto-height; ignored for non-textarea.                                                         | `boolean`                 | `false`    |
| `autosize-min-height` | Textarea auto-height min height (px); 0 uses min-height 60.                                             | `number`                  | `0`        |
| `autosize-max-height` | Textarea auto-height max height (px); 0 = unlimited.                                                    | `number`                  | `0`        |
| `rows`                | Textarea initial rows; 0 uses the component default (min-height 60).                                    | `number`                  | `0`        |
| `autocapitalize`      | Pass-through H5 native autocapitalize (none/sentences/words/characters); ignored elsewhere.             | `string`                  | `''`       |
| `error`               | Controlled error state (red input/placeholder + message; not limited by form.showError).                | `boolean`                 | `false`    |
| `error-message`       | Manual error message (takes precedence over the validation message).                                    | `string`                  | `''`       |
| `error-message-align` | Error message alignment; '' inherits the Form (default left).                                           | `KtFieldTextAlign \| ''`  | `''`       |
| `show-error-message`  | AND-ed with Form.showErrorMessage; false hides this field's error message.                              | `boolean`                 | `true`     |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event               | Callback params           | Description                             |
| ------------------- | ------------------------- | --------------------------------------- |
| `update:modelValue` | `(value: string) => void` | Emitted on input change / clear         |
| `focus`             | `(value: string) => void` | Focus (passes the current value)        |
| `blur`              | `(value: string) => void` | Blur (passes the current value)         |
| `clear`             | `() => void`              | Emitted after the clear icon is clicked |
| `clickLeftIcon`     | `(value: string) => void` | Left icon clicked                       |
| `clickRightIcon`    | `(value: string) => void` | Right icon clicked                      |

### Slots {#slots}

| Name         | Scope | Description                                                                                    |
| ------------ | ----- | ---------------------------------------------------------------------------------------------- |
| `label`      | -     | Replace the label content                                                                      |
| `input`      | -     | Replace the default input control (14/24 size and error color are the caller's responsibility) |
| `left-icon`  | -     | Custom left icon area                                                                          |
| `right-icon` | -     | Custom right icon area                                                                         |
| `button`     | -     | Button on the right of the input area (8px left padding)                                       |
| `extra`      | -     | Row-end area after the value column, vertically centered, 8px from it                          |

### Methods {#methods}

| Method                                         | Type | Description                                                               |
| ---------------------------------------------- | ---- | ------------------------------------------------------------------------- |
| `validate(rules?): Promise<string>`            | -    | Run rules/validator/asyncValidator; returns the error message ('' passes) |
| `resetValidation(): void`                      | -    | Clear validation state and error                                          |
| `getValidationStatus(): KtFieldValidateStatus` | -    | Current status: unvalidated / passed / failed                             |
| `getValue(): string`                           | -    | Current value                                                             |

### Type definitions {#types}

| Type                     | Source file         |
| ------------------------ | ------------------- |
| `KtFieldSize`            | `kt-field/types.ts` |
| `KtFieldLabelAlign`      | `kt-field/types.ts` |
| `KtFieldTextAlign`       | `kt-field/types.ts` |
| `KtFieldClearTrigger`    | `kt-field/types.ts` |
| `KtFieldValidateTrigger` | `kt-field/types.ts` |
| `KtFieldType`            | `kt-field/types.ts` |
| `KtFieldValidateStatus`  | `kt-field/types.ts` |
| `KtFieldRule`            | `kt-field/types.ts` |
| `KtFieldValidateError`   | `kt-field/types.ts` |
| `KtFieldValidator`       | `kt-field/types.ts` |
| `KtFieldAsyncValidator`  | `kt-field/types.ts` |
| `KtFieldProps`           | `kt-field/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. This is a newly added component; all five platforms are "implemented, pending device acceptance" and must not be marked accepted before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                    |
| ------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Native input/textarea keyboard types, placeholder error color and asyncValidator (Promise prop) need per-platform device verification. |
| iOS                 | Implemented, pending device acceptance | Native input/textarea keyboard types, placeholder error color and asyncValidator (Promise prop) need per-platform device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | Native input/textarea keyboard types, placeholder error color and asyncValidator (Promise prop) need per-platform device verification. |
| Web / H5            | Implemented, pending device acceptance | Native input/textarea keyboard types, placeholder error color and asyncValidator (Promise prop) need per-platform device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | Native input/textarea keyboard types, placeholder error color and asyncValidator (Promise prop) need per-platform device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                                                                                                                                                                                                                                                                                                    |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #20 | rules are pure data: pattern is a string (no flags), message is a string only, trigger is a single enum or 'all', no formatter; custom validation uses separate validator (sync string→string) and asyncValidator (Promise&lt;string&gt;) props returning '' to pass / a non-empty message to fail; disabled/readonly OR with the Form, showErrorMessage ANDs. |
| #21 | modelValue is always a string; autosize is boolean only plus autosizeMinHeight / autosizeMaxHeight; focus/blur emit the current string value instead of a native Event; clearIcon defaults to close (Vant's clear is a round ×, close is overridable); no keypress / startValidate / endValidate / clickInput.                                                 |

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
