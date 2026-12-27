import type { KtAreaValue } from '../kt-area/types'

export interface KtAddressInfo {
  /** Recipient name. Empty string when unset. */
  name: string
  /** Recipient phone number. Empty string when unset. */
  tel: string
  /** Province / city / district names. */
  area: KtAreaValue
  /** Detailed street address. Empty string when unset. */
  addressDetail: string
  /** Postal code. Empty string when unset. */
  postalCode: string
  /** Whether this is the default address. Default false. */
  isDefault: boolean
}

export interface KtAddressEditProps {
  /** Editing target; v-model for the whole form. */
  modelValue?: KtAddressInfo
  /** Show the postal-code field. Default true. */
  showPostalCode?: boolean
  /** Show the set-default switch row. Default true. */
  showDefault?: boolean
  /** Show the delete button. Default false. */
  showDelete?: boolean
  /** Save button text; empty falls back to the locale "confirm". */
  saveButtonText?: string
  /** Delete button text; empty falls back to the locale "delete". */
  deleteButtonText?: string
  /** Area picker popup title; empty falls back to the localized default title. */
  areaTitle?: string
  /** Extra class/style. */
  customClass?: string
  customStyle?: string
}

export interface KtAddressEditExpose {
  /** Programmatic save (does not change props). */
  save: () => void
  /** Programmatic delete (does not change props). */
  remove: () => void
}
