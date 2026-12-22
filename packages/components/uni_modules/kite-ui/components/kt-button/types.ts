export type KtButtonType = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'text'
export type KtButtonSize = 'mini' | 'small' | 'default' | 'large'

export interface KtButtonProps {
  /** Button style type. Default "default". */
  type?: KtButtonType
  /** Height/typography bucket: mini 24px, small 32px, default 44px, large 56px. */
  size?: KtButtonSize
  /** Outline style: transparent background with a colored 1px border. */
  plain?: boolean
  /** Pill radius (--kt-radius-max). */
  round?: boolean
  /** No radius. */
  square?: boolean
  /** Full width. */
  block?: boolean
  /** Icon-only square button (no text, no default slot). */
  iconOnly?: boolean
  /** Leading icon name from the Kite UI icon set. */
  icon?: string
  /** Text content; the default slot takes precedence when provided. */
  text?: string
  /** Show a loading indicator and ignore clicks. */
  loading?: boolean
  /** Text shown while loading (defaults to `text`). */
  loadingText?: string
  /** Disabled state: opacity 0.5, no click event. */
  disabled?: boolean
  customClass?: string
  customStyle?: string
}
