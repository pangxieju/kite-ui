export type KtPopupPosition = 'center' | 'bottom' | 'top' | 'left' | 'right'

export interface KtPopupProps {
  /** Visibility, supports v-model:show. */
  show?: boolean
  /** Where the popup panel is anchored. Default "center". */
  position?: KtPopupPosition
  /** Rounded panel corners. Default false. */
  round?: boolean
  /** Render the overlay behind the panel. Default true. */
  overlay?: boolean
  /** Close when the overlay is clicked. Default true. */
  closeOnClickOverlay?: boolean
  /** Show a close icon in the top-right corner. Default false. */
  closeable?: boolean
  /** Close icon name from the Kite UI icon set. Default "close". */
  closeIcon?: string
  /** Transition duration in seconds. 0 disables animation. Default 0.3. */
  duration?: number
  /** Overlay color; defaults to --kt-overlay-color. */
  overlayStyle?: string
  /** Extra class/style for the panel. */
  customClass?: string
  customStyle?: string
}
