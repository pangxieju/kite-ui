export interface KtCellProps {
  /** Left title text. */
  title?: string
  /** Secondary description below the title. */
  label?: string
  /** Right value text; the default slot takes precedence when provided. */
  value?: string
  /** Left icon name from the Kite UI icon set. */
  icon?: string
  /** Show the right arrow. Implied by `clickable`. */
  isLink?: boolean
  /** Make the cell pressable (press feedback + right arrow + click event). */
  clickable?: boolean
  /** Bottom divider line. Default true. */
  border?: boolean
  /** Vertically center the content. Default false (top aligned, title may wrap). */
  center?: boolean
  /** Size bucket: normal (min height 44) | large (taller padding). */
  size?: 'normal' | 'large'
  /** Disable interaction: opacity 0.5, no click event. */
  disabled?: boolean
  customClass?: string
  customStyle?: string
}

export interface KtCellGroupProps {
  /** Group title above the cells. */
  title?: string
  /** Inset card style: 16px side margin, 8px radius, clipped content. */
  inset?: boolean
  /** Divider on the last cell of the group. Default true. */
  border?: boolean
  customClass?: string
  customStyle?: string
}
