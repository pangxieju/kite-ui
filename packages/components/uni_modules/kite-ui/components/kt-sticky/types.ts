export interface KtStickyProps {
  /** Stick offset from the top in px. Default 0. */
  offsetTop?: number
  /** Stacking order while stuck. Default 99. */
  zIndex?: number
  /** Optional opaque background color applied to the sticky bar. */
  background?: string
  customClass?: string
  customStyle?: string
}

/** Payload of the throttled `scroll` event emitted while the sticky bar is mounted. */
export interface KtStickyScrollPayload {
  /** Current vertical scroll offset of the page (px), read through a throttled async selectorQuery poll (~200ms). */
  scrollTop: number
  /** Whether the sticky bar is currently pinned at the top, computed by an async createIntersectionObserver sentinel. */
  isFixed: boolean
}
