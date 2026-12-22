export type KtDialogAction = 'confirm' | 'cancel'

export interface KtDialogProps {
  /** Visibility, supports v-model:show. */
  show?: boolean
  title?: string
  message?: string
  /** Message text alignment: left | center | right. Default center. */
  messageAlign?: 'left' | 'center' | 'right'
  showCancelButton?: boolean
  showConfirmButton?: boolean
  confirmButtonText?: string
  cancelButtonText?: string
  confirmButtonColor?: string
  cancelButtonColor?: string
  /** Close when the overlay is clicked. Default false. */
  closeOnClickOverlay?: boolean
  /** Intercept close: return false (or resolve false) to keep the dialog open. */
  beforeClose?: (action: KtDialogAction) => boolean | Promise<boolean>
  customClass?: string
  customStyle?: string
}
