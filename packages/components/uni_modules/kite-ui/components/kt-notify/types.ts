export type KtNotifyType = 'primary' | 'success' | 'danger' | 'warning'
export type KtNotifyPosition = 'top' | 'bottom'

export interface KtNotifyOptions {
  /** Visual type: primary | success | danger (default) | warning. */
  type?: KtNotifyType
  /** Message text. A plain string passed to showNotify() maps to this field. */
  message?: string
  /** Text color; defaults to --kt-notify-text-color. */
  color?: string
  /** Background color; overrides the type background when set. */
  background?: string
  /** Auto close delay in ms. 0 keeps the notify open until closeNotify(). Default 3000. */
  duration?: number
  /** Vertical position: top (default) | bottom. */
  position?: KtNotifyPosition
  /** Add the top safe-area inset as padding when position is top. Default false. */
  safeAreaInsetTop?: boolean
  /** Render a full-screen overlay behind the notify. Default false. */
  overlay?: boolean
  /** Close when the overlay is clicked. Default true. */
  closeOnClickOverlay?: boolean
  /** Extra class appended to the notify panel. */
  customClass?: string
  /** Extra inline style appended to the notify panel. */
  customStyle?: string
  /** Called when the notify panel is clicked (functional API). */
  onClick?: (event: any) => void
  /** Called after the notify has closed (functional API). */
  onClose?: () => void
  /** Called after the open transition finishes (functional API). */
  onOpened?: () => void
}

export interface KtNotifyState {
  show: boolean
  options: KtNotifyOptions
}

export interface KtNotifyProps {
  /** Visibility, supports v-model:show. */
  show?: boolean
  /** Visual type: primary | success | danger (default) | warning. */
  type?: KtNotifyType
  /** Text content; the default slot takes precedence when provided. */
  message?: string
  /** Background color; overrides the type background when set. */
  background?: string
  /** Text color; defaults to --kt-notify-text-color. */
  color?: string
  /** Auto close delay in ms. 0 keeps it open. Default 3000. */
  duration?: number
  /** Vertical position: top (default) | bottom. */
  position?: KtNotifyPosition
  /** Add the top safe-area inset as padding when position is top. Default false. */
  safeAreaInsetTop?: boolean
  /** Render a full-screen overlay behind the notify. Default false. */
  overlay?: boolean
  /** Close when the overlay is clicked. Default true. */
  closeOnClickOverlay?: boolean
  customClass?: string
  customStyle?: string
}

export interface KtNotifyExpose {
  show: (options?: string | KtNotifyOptions) => void
  close: () => void
}
