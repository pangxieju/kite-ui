export interface KtTabsProps {
  /** Active tab name, supports v-model. Names are strings. */
  modelValue?: string
  /** Nav style. `line` renders a scrollable tab bar with a sliding underline; `card` renders a bordered segmented bar. Default `line`. */
  type?: KtTabsType
  /** Bottom border under the nav bar. Default true. */
  border?: boolean
  /** Stick the nav bar to the top while scrolling. Default false. */
  sticky?: boolean
  /** Sticky offset from top in px (only with sticky). Default 0. */
  offsetTop?: number
  /** Only render a tab's content after it was activated once. Default true. */
  lazyRender?: boolean
  /** Active color; defaults to --kt-primary-color. */
  color?: string
  /** Nav background color; defaults to --kt-background. */
  background?: string
  customClass?: string
  customStyle?: string
}

/** Nav layout style: `line` (sliding underline) or `card` (segmented). */
export type KtTabsType = 'line' | 'card'

export interface KtTabProps {
  /** Unique tab name (required, must match the v-model value). */
  name: string
  /** Nav label text. */
  title?: string
  /** Disable tapping this tab. */
  disabled?: boolean
  /** Red dot on the nav label. */
  dot?: boolean
  customClass?: string
  customStyle?: string
}

export interface KtTabItemMeta {
  name: string
  title: string
  disabled: boolean
  dot: boolean
}
