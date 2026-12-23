// kt-input public types (issue #8). A thin wrapper over kt-field: it forwards a
// subset of input props / events and exposes no label, rules, validation or error.

import type { KtFieldTextAlign } from '../kt-field/types'

export type KtInputType = 'text' | 'number' | 'digit' | 'tel' | 'password' | 'textarea'
export type KtInputSize = 'normal' | 'large'
export type KtInputClearTrigger = 'always' | 'focus'

export interface KtInputProps {
  /** Input value (v-model). Always a string. */
  modelValue?: string
  /** Input type: text / number / digit / tel / password / textarea. */
  type?: KtInputType
  /** Placeholder text. */
  placeholder?: string
  /** Max length; -1 = unlimited. */
  maxlength?: number
  /** Show a word-count (n/maxlength) under the input. */
  showWordLimit?: boolean
  /** Show the clear icon. */
  clearable?: boolean
  /** focus = clear icon when focused and non-empty; always = whenever non-empty. */
  clearTrigger?: KtInputClearTrigger
  /** Clear icon name from the Kite icon set (default 'close'). */
  clearIcon?: string
  /** Left icon name (18px, inherits the input text color). */
  leftIcon?: string
  /** Right icon name (18px, text-2 color). */
  rightIcon?: string
  /** Bottom 1px divider (default true). */
  border?: boolean
  /** Size bucket: normal / large. */
  size?: KtInputSize
  /** Disabled. */
  disabled?: boolean
  /** Readonly. */
  readonly?: boolean
  /** Input text alignment (default left). */
  inputAlign?: KtFieldTextAlign
  /** Textarea auto-height; ignored for non-textarea. */
  autosize?: boolean
  /** Textarea auto-height min height (px); 0 uses min-height 60. */
  autosizeMinHeight?: number
  /** Textarea auto-height max height (px); 0 = unlimited. */
  autosizeMaxHeight?: number
  /** Textarea initial rows; 0 uses the component default. */
  rows?: number
  /** Pass-through H5 native autocapitalize; ignored elsewhere. */
  autocapitalize?: string
  customClass?: string
  customStyle?: string
}
