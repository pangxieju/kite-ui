export type KtTagType = 'default' | 'primary' | 'success' | 'warning' | 'danger'
export type KtTagSize = 'default' | 'large'

export interface KtTagProps {
  /** Color type. Default "default". */
  type?: KtTagType
  /** Size: default height 20px, large height 32px. Default "default". */
  size?: KtTagSize
  /** Outline style: transparent background, 1px colored border and colored text. */
  plain?: boolean
  /** Pill radius. */
  round?: boolean
  /** Show a 12px close icon; emits "close" on tap. */
  closeable?: boolean
  /** Press feedback (opacity) and click event. Default false. */
  clickable?: boolean
  /** Text content alternative to the default slot. */
  text?: string
  customClass?: string
  customStyle?: string
}
