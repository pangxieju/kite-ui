export type KtPullRefreshStatus = 'normal' | 'pulling' | 'loosing' | 'loading' | 'success'

export interface KtPullRefreshProps {
  /** Loading state, supports v-model. Set false from the parent to finish a refresh. */
  modelValue?: boolean
  /** Text shown while pulling but before the threshold is reached. */
  pullingText?: string
  /** Text shown once the pull passes the threshold (release to refresh). */
  loosingText?: string
  /** Text shown while refreshing. */
  loadingText?: string
  /** Text shown briefly after the refresh finished. */
  successText?: string
  /** Height of the head area / resting offset in px. Default 50. */
  headHeight?: number
  /** Pull distance (px) required to trigger a refresh. Default 50. */
  threshold?: number
  /** Rebound animation duration in ms. Default 300. */
  animationDuration?: number
  /** How long the success text stays visible in ms. Default 500. */
  successDuration?: number
  /** Selector of the scroll container when used inside a <scroll-view>; when omitted the page (viewport) scroll offset is used. */
  scrollTarget?: string
  /** Disable pulling. Default false. */
  disabled?: boolean
  customClass?: string
  customStyle?: string
}

export interface KtPullRefreshExpose {
  /** Programmatically start a refresh (shows loading and emits `refresh`). */
  refresh: () => void
}
