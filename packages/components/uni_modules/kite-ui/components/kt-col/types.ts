export interface KtColProps {
  /** Columns out of 24 (0..24). 0 means flex auto width. Default 0. */
  span?: number
  /** Left offset in columns (0..24). Default 0. */
  offset?: number
  customClass?: string
  customStyle?: string
}
