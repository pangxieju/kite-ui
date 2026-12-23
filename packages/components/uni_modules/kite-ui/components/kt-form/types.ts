// kt-form public types (issue #7). Imports Field types (type-only) so the
// provider / handle contract stays in sync with kt-field without runtime coupling.

import type {
  KtFieldLabelAlign,
  KtFieldTextAlign,
  KtFieldValidateTrigger,
  KtFieldValidateStatus,
  KtFieldValidateError
} from '../kt-field/types'

export type KtFormValues = Record<string, string>

export interface KtFormValidateResult {
  valid: boolean
  errors: KtFieldValidateError[]
}

export interface KtFormFailedPayload {
  values: KtFormValues
  errors: KtFieldValidateError[]
}

export interface KtFormProps {
  /** Disable every field (OR-ed with field.disabled); validation is skipped. */
  disabled?: boolean
  /** Readonly every field (OR-ed with field.readonly); validation is skipped. */
  readonly?: boolean
  /** Show the required asterisk on every field (does not replace rule validation). */
  required?: boolean
  /** Default label width '87px' (6.2em @14); number = px, string px / em. Field may override. */
  labelWidth?: string | number
  /** Default label alignment; Field may override. */
  labelAlign?: KtFieldLabelAlign
  /** Inherited input text alignment; Field may override. */
  inputAlign?: KtFieldTextAlign
  /** Inherited error message alignment; Field may override. */
  errorMessageAlign?: KtFieldTextAlign
  /** When true, show the red input/message on validation failure; false still blocks submit silently. */
  showError?: boolean
  /** When false, never render any field error message (AND-ed with field.showErrorMessage). */
  showErrorMessage?: boolean
  /** On failed submit, scroll to the first error field leaving 12px at the top (best-effort, async). */
  scrollToError?: boolean
  /** Auto-validation timing; `all` = onChange + onBlur (submit / manual validate always run everything). */
  validateTrigger?: KtFieldValidateTrigger
  /** When true, validate fields serially in registration order and stop at the first failure. */
  validateFirst?: boolean
  customClass?: string
  customStyle?: string
}

/** Internal handle contract a kt-field registers with a kt-form. */
export interface KtFieldHandle {
  id: number
  getName: () => string
  validate: () => Promise<KtFieldValidateError | undefined>
  resetValidation: () => void
  getValue: () => string
  getStatus: () => KtFieldValidateStatus
  getElementId: () => string
}

/** Shape provided by kt-form and injected by kt-field. */
export interface KtFormContext {
  formProps: {
    value: {
      disabled: boolean
      readonly: boolean
      required: boolean
      labelWidth: string | number
      labelAlign: KtFieldLabelAlign
      inputAlign: KtFieldTextAlign
      errorMessageAlign: KtFieldTextAlign
      showError: boolean
      showErrorMessage: boolean
      scrollToError: boolean
      validateTrigger: KtFieldValidateTrigger
      validateFirst: boolean
    }
  }
  register: (handle: KtFieldHandle) => void
  unregister: (id: number) => void
}
