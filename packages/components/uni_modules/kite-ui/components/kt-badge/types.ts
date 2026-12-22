export interface KtBadgeProps {
  /** Badge text/number. Empty hides the badge (unless `dot` is true). */
  content?: string
  /** Max numeric value; larger values render as `${max}+`. Default 99. */
  max?: number
  /** Render an 8px red dot instead of content. */
  dot?: boolean
  /** Custom background color (CSS color). Default --kt-danger-color. */
  color?: string
  /** Show the badge when content is 0. Default true. */
  showZero?: boolean
  /** Visibility switch. Default true. */
  visible?: boolean
  customClass?: string
  customStyle?: string
}
