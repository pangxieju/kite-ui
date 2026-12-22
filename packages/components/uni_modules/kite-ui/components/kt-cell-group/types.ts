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
