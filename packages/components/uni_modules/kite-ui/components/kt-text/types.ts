export type KtTextType =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'secondary'
  | 'plain'
  | 'disabled'
  | 'strong'
  | 'italic'

export type KtTextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl' | 'display' | number

export interface KtTextProps {
  /** Semantic color/weight: default primary success warning danger secondary plain disabled strong italic. Default "default". */
  type?: KtTextType
  /** Size token bucket (xs..display) or a number in px. Default "md" (14px). */
  size?: KtTextSize
  /** Single-line ellipsis by default. When true and rows > 1, truncate after rows lines. */
  ellipsis?: boolean
  /** Number of lines before the ellipsis when ellipsis is true. Default 1. Invalid values fall back to 1. */
  rows?: number
  /** Text content (alternative to the default slot). */
  text?: string
  customClass?: string
  customStyle?: string
}
