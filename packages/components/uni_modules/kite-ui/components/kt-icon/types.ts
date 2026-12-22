export type KtIconName =
  | 'arrow-left'
  | 'arrow-right'
  | 'arrow-up'
  | 'arrow-down'
  | 'close'
  | 'check'
  | 'plus'
  | 'minus'
  | 'more'
  | 'search'
  | 'delete'
  | 'edit'
  | 'refresh'
  | 'setting'
  | 'success'
  | 'fail'
  | 'warn'
  | 'info'
  | 'loading'
  | 'clock'
  | 'star'
  | 'star-filled'
  | 'like'
  | 'like-filled'
  | 'eye'
  | 'eye-close'
  | 'image'
  | 'home'
  | 'cart'
  | 'user'

export interface KtIconProps {
  /** One of the 30 first-stage icon names, e.g. "arrow-right". */
  name: KtIconName
  /** Any CSS color; defaults to inheriting the current text color. */
  color?: string
  /** Number (px) or CSS length; default 16. Design buckets: 12 / 16 / 22 / 28 / 32. */
  size?: string | number
  /** Show a red dot on the top-right corner. */
  dot?: boolean
  /** Image fallback used when the icon font is unavailable or the name is unknown. */
  src?: string
  customClass?: string
  customStyle?: string
}
