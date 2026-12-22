export interface KtGridProps {
  /** Number of columns. Default 4. */
  columnNum?: number
  /** Horizontal gutter between items in px (applied as item side padding). Default 0. */
  gutter?: number
  /** Draw 1px grid lines (outer + inner). Default true. */
  border?: boolean
  /** Make all items pressable by default. Default false. */
  clickable?: boolean
  /** Square items (height equals width). Uses percentage padding; verify on device. Default false. */
  square?: boolean
  customClass?: string
  customStyle?: string
}
