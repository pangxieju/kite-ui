export interface KtCouponProps {
  /** Coupon title. */
  title?: string
  /** Coupon description line under the title. */
  description?: string
  /** Reason line shown when the coupon is disabled/unusable. */
  reason?: string
  /** Discount amount displayed in the left money block. */
  value?: number
  /** Currency unit before the value. Default "¥". */
  unit?: string
  /** Condition line above the value, e.g. "Orders over 100". */
  condition?: string
  /** Whether the coupon is usable. Default true. */
  usable?: boolean
  /** Selected state for use in a coupon list. Default false. */
  selected?: boolean
  /** Show the select icon on the right (list selection mode). Default false. */
  showSelect?: boolean
  /** Extra class/style for the card. */
  customClass?: string
  customStyle?: string
}
