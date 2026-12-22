export type KtRowJustify = 'start' | 'center' | 'end' | 'space-around' | 'space-between'
export type KtRowAlign = 'top' | 'center' | 'bottom'

export interface KtRowProps {
  /** Column gutter in px (space between columns). Default 0. */
  gutter?: number
  /** Horizontal distribution of columns. Default "start". */
  justify?: KtRowJustify
  /** Vertical alignment of columns. Default "top". */
  align?: KtRowAlign
  /** Allow columns to wrap to multiple lines. Default true. */
  wrap?: boolean
  customClass?: string
  customStyle?: string
}
