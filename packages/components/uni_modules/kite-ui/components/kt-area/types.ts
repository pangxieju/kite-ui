export interface KtAreaValue {
  /** Province name, e.g. "广东省". Empty string when nothing selected. */
  province: string
  /** City name, e.g. "广州市". Empty string when nothing selected. */
  city: string
  /** District/county name, e.g. "天河区". Empty string when nothing selected. */
  district: string
}

export interface KtAreaOption {
  /** Region name shown in the column. */
  name: string
  /** Child regions; empty for leaf nodes. */
  children?: KtAreaOption[]
}

export interface KtAreaProps {
  /** Visibility, supports v-model:show. */
  show?: boolean
  /** Selected value, supports v-model. */
  modelValue?: KtAreaValue
  /** Region tree; defaults to the bundled common province/city/district data. */
  areaList?: KtAreaOption[]
  /** Title shown in the popup header; empty falls back to the localized default title. */
  title?: string
  /** Confirm button text; empty falls back to the locale "confirm". */
  confirmButtonText?: string
  /** Cancel button text; empty falls back to the locale "cancel". */
  cancelButtonText?: string
  /** Render the overlay behind the panel. Default true. */
  overlay?: boolean
  /** Close when the overlay is clicked. Default true. */
  closeOnClickOverlay?: boolean
  /** Rounded panel corners. Default true. */
  round?: boolean
  /** Safe area padding at the panel bottom. Default true. */
  safeAreaInsetBottom?: boolean
  /** Extra class/style for the panel. */
  customClass?: string
  customStyle?: string
}

export interface KtAreaExpose {
  /** Request open; emits update:show (use with v-model:show). */
  open: () => void
  /** Request close; emits update:show (use with v-model:show). */
  close: () => void
}
