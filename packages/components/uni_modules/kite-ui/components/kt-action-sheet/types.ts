export interface KtActionSheetAction {
  /** Option title. */
  name?: string
  /** Secondary description shown under the title. */
  subname?: string
  /** Text color for this option. */
  color?: string
  /** Icon name from the Kite icon set. */
  icon?: string
  /** Extra class appended to this option. */
  className?: string
  /** Show a loading spinner and ignore clicks. */
  loading?: boolean
  /** Disable this option. */
  disabled?: boolean
  /** Callback invoked after click (before the select event). */
  callback?: (action: KtActionSheetAction) => void
}

export interface KtActionSheetProps {
  /** Visibility, supports v-model:show. */
  show?: boolean
  /** Header title; when empty the header (and close icon) is hidden. */
  title?: string
  /** Description shown above the options. */
  description?: string
  /** Option list. */
  actions?: KtActionSheetAction[]
  /** Cancel button text; when empty the cancel button is hidden. */
  cancelText?: string
  /** Show the close icon in the header. Default true. */
  closeable?: boolean
  /** Close icon name from the Kite icon set. Default 'close'. */
  closeIcon?: string
  /** Rounded top corners. Default true. */
  round?: boolean
  /** Render the overlay behind the sheet. Default true. */
  overlay?: boolean
  /** Close when the overlay is clicked. Default true. */
  closeOnClickOverlay?: boolean
  /** Close the sheet after an option is clicked. Default false. */
  closeOnClickAction?: boolean
  /** Add bottom safe-area padding. Default true. */
  safeAreaInsetBottom?: boolean
  /** Transition duration in seconds. Default 0.3. */
  duration?: number
  /** Custom overlay style. */
  overlayStyle?: string
  customClass?: string
  customStyle?: string
}
