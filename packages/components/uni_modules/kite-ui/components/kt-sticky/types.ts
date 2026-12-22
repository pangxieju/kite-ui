export interface KtStickyProps {
  /** Stick offset from the top in px. Default 0. */
  offsetTop?: number
  /** Stacking order while stuck. Default 99. */
  zIndex?: number
  /** Optional opaque background color applied while the sticky container scrolls. */
  background?: string
  customClass?: string
  customStyle?: string
}
