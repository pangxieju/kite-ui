export type KtSpaceDirection = 'row' | 'column'
export type KtSpaceSize = 'small' | 'middle' | 'default' | 'large' | number
export type KtSpaceAlign = 'start' | 'center' | 'end' | 'baseline'

export interface KtSpaceProps {
  /** Layout direction. Default "row". */
  direction?: KtSpaceDirection
  /** Gap between children: small 4px, default 8px, large 12px, or a number in px. Default 8. */
  size?: KtSpaceSize
  /** Cross-axis alignment. Default "center". */
  align?: KtSpaceAlign
  /** Allow wrapping (row direction). Default false. */
  wrap?: boolean
  customClass?: string
  customStyle?: string
}
