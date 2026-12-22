export interface KtNavBarProps {
  /** Centered title text. */
  title?: string
  /** Left text next to the back arrow. */
  leftText?: string
  /** Show the left arrow. Default true. */
  leftArrow?: boolean
  /** Left icon name (defaults to arrow-left). */
  leftIcon?: string
  /** Right text. */
  rightText?: string
  /** Right icon name. */
  rightIcon?: string
  /** Fix the bar to the top of the page. Default false. */
  fixed?: boolean
  /** When fixed, render a placeholder to keep the layout height. Default true. */
  placeholder?: boolean
  /** Bottom 1px border. Default true. */
  border?: boolean
  /** Add the top safe-area inset as padding. Default false. */
  safeAreaInsetTop?: boolean
  /** Background color; defaults to --kt-background. */
  background?: string
  /** z-index while fixed. Default 100. */
  zIndex?: number
  customClass?: string
  customStyle?: string
}
