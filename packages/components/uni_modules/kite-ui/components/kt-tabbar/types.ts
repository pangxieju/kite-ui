export interface KtTabbarProps {
  /** Active item name, supports v-model. Names are strings. */
  modelValue?: string
  /** Top 1px border. Default true. */
  border?: boolean
  /** Fix the bar to the bottom of the screen. Default true. */
  fixed?: boolean
  /** When fixed, render a placeholder to keep layout height. Default true. */
  placeholder?: boolean
  /** Add bottom safe-area inset padding. Default true. */
  safeAreaInsetBottom?: boolean
  /** z-index while fixed. Default 200. */
  zIndex?: number
  /** Active icon/text color; defaults to --kt-primary-color. */
  activeColor?: string
  /** Inactive icon/text color; defaults to --kt-text-color-3. */
  inactiveColor?: string
  /** Intercept switching: return false (or resolve false) to cancel the change. */
  beforeChange?: (name: string) => boolean | Promise<boolean>
  customClass?: string
  customStyle?: string
}

export interface KtTabbarItemProps {
  /** Unique item name (required). */
  name: string
  /** Icon name from the Kite UI icon set. */
  icon?: string
  /** Label text. */
  text?: string
  /** Red dot on the icon. */
  dot?: boolean
  /** Badge content on the icon. */
  badge?: string
  customClass?: string
  customStyle?: string
}
