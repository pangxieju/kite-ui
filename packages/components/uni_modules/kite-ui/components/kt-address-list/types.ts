import type { KtAddressInfo } from '../kt-address-edit/types'

export interface KtAddressListProps {
  /** Address items to render. */
  list?: KtAddressInfo[]
  /** Index of the currently chosen item; -1 means none. Default -1. */
  selectable?: boolean
  /** Show the edit icon per item. Default true. */
  showEdit?: boolean
  /** Show the delete icon per item. Default false. */
  showDelete?: boolean
  /** Show "add address" row at the bottom. Default true. */
  showAddButton?: boolean
  /** Add button text; empty falls back to the locale "confirm". */
  addButtonText?: string
  /** Extra class/style. */
  customClass?: string
  customStyle?: string
}
