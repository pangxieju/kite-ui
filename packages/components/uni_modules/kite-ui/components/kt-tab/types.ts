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

/** Structural copy of the meta type from kt-tabs (kept local so kt-tab has no cross-component type import). */
export interface KtTabItemMeta {
  name: string
  title: string
  disabled: boolean
  dot: boolean
}
