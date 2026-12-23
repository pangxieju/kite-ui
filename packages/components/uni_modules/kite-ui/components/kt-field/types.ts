// kt-field public types (issue #7). Rules are pure data (no functions / RegExp
// objects / union-typed fields); custom validation lives in dedicated
// `validator` / `asyncValidator` props so no `boolean | string` unions are used.

export type KtFieldSize = 'normal' | 'large'
export type KtFieldLabelAlign = 'left' | 'center' | 'right' | 'top'
export type KtFieldTextAlign = 'left' | 'center' | 'right'
export type KtFieldClearTrigger = 'always' | 'focus'
export type KtFieldValidateTrigger = 'onChange' | 'onBlur' | 'onSubmit' | 'all'
export type KtFieldType =
  | 'text'
  | 'number'
  | 'digit'
  | 'tel'
  | 'password'
  | 'textarea'
  | 'email'
  | 'url'
  | 'search'
export type KtFieldValidateStatus = 'unvalidated' | 'passed' | 'failed'

/** Pure data rule: no functions, no RegExp objects, no union-typed fields. */
export interface KtFieldRule {
  /** Value must be non-empty. */
  required?: boolean
  /** RegExp source string; compiled with `new RegExp(pattern)` (no flags). */
  pattern?: string
  /** Message shown when `required` / `pattern` fails; provide it when a message is needed. */
  message?: string
  /** Auto-trigger timing; '' / unset inherits the Form `validate-trigger`. */
  trigger?: KtFieldValidateTrigger | ''
  /** When true, a non-required rule still validates empty values (default: skipped on empty, matching Vant). */
  validateEmpty?: boolean
}

export interface KtFieldValidateError {
  /** '' for unnamed fields */
  name: string
  message: string
}

/** Sync validator: return '' to pass, a non-empty string as the error message. */
export type KtFieldValidator = (value: string) => string
/** Async validator: resolves '' to pass, a non-empty string as the error message. */
export type KtFieldAsyncValidator = (value: string) => Promise<string>

export interface KtFieldProps {
  /** Input value (v-model). Always a string. */
  modelValue?: string
  /** Field name: key for validation errors / submit values. */
  name?: string
  /** Left label text (or the #label slot). */
  label?: string
  /** Label width; '' inherits the Form (default '87px'). Number = px, string accepts px / em. */
  labelWidth?: string | number
  /** Label alignment; '' inherits the Form. `top` gives the label full width + 4px bottom margin. */
  labelAlign?: KtFieldLabelAlign | ''
  /** Show the required asterisk (effective = field | form | a required rule); does not replace validation. */
  required?: boolean
  /** Pure data validation rules (factory returns a fresh array). */
  rules?: KtFieldRule[]
  /** Sync custom validator: '' passes, a non-empty string fails (runs after rules pass). */
  validator?: KtFieldValidator
  /** Async custom validator: Promise<string>, '' passes (runs after rules + validator). */
  asyncValidator?: KtFieldAsyncValidator
  /** Input type: text / number / digit / tel / password / textarea / email / url / search. */
  type?: KtFieldType
  /** Placeholder text (turns danger color in the error state). */
  placeholder?: string
  /** Max length; -1 = unlimited; word limit shows n/maxlength when > 0. */
  maxlength?: number
  /** Show a word-count (n/maxlength) under the input. */
  showWordLimit?: boolean
  /** Show the clear icon. */
  clearable?: boolean
  /** focus = clear icon appears when focused and non-empty; always = whenever non-empty. */
  clearTrigger?: KtFieldClearTrigger
  /** Clear icon name from the Kite icon set (phase 1 default 'close'). */
  clearIcon?: string
  /** Left icon name (18px, inherits the input text color). */
  leftIcon?: string
  /** Right icon name (18px, text-2 color). */
  rightIcon?: string
  /** Bottom 1px divider (indented 16px from the content start). */
  border?: boolean
  /** Size bucket: normal / large (padding 12, 16px font, 22 line-height). */
  size?: KtFieldSize
  /** Disabled (effective = field OR form); color-only, not validated / no error shown. */
  disabled?: boolean
  /** Readonly (effective = field OR form); normal appearance, not validated / no error shown. */
  readonly?: boolean
  /** Input text alignment; '' inherits the Form (default left). */
  inputAlign?: KtFieldTextAlign | ''
  /** Textarea auto-height; ignored for non-textarea. */
  autosize?: boolean
  /** Textarea auto-height min height (px); 0 uses min-height 60. */
  autosizeMinHeight?: number
  /** Textarea auto-height max height (px); 0 = unlimited. */
  autosizeMaxHeight?: number
  /** Textarea initial rows; 0 uses the component default (min-height 60). */
  rows?: number
  /** Pass-through H5 native autocapitalize (none/sentences/words/characters); ignored elsewhere. */
  autocapitalize?: string
  /** Controlled error state (red input/placeholder + message; not limited by form.showError). */
  error?: boolean
  /** Manual error message (takes precedence over the validation message). */
  errorMessage?: string
  /** Error message alignment; '' inherits the Form (default left). */
  errorMessageAlign?: KtFieldTextAlign | ''
  /** AND-ed with Form.showErrorMessage; false hides this field's error message. */
  showErrorMessage?: boolean
  customClass?: string
  customStyle?: string
}
