import { reactive } from 'vue'
import { ktTranslate } from '../locale'

export type KtToastType = 'text' | 'loading' | 'success' | 'fail'
export type KtToastPosition = 'center' | 'top' | 'bottom'

export interface KtToastOptions {
  /** Message text. */
  message?: string
  /** Visual type: text (default) | loading | success | fail. */
  type?: KtToastType
  /** Vertical position of the toast box. */
  position?: KtToastPosition
  /** Auto close delay in ms. 0 means stay until closeToast(). Default 2000 (loading defaults to 0). */
  duration?: number
  /** Block clicks behind the toast. Default false (true while type is loading). */
  forbidClick?: boolean
  /** Allow programmatic close while loading. Default false. */
  allowClear?: boolean
  /** Extra CSS class appended to the toast box. */
  customClass?: string
  /** Extra inline style appended to the toast box. */
  customStyle?: string
}

export interface KtToastState {
  show: boolean
  message: string
  type: KtToastType
  position: KtToastPosition
  forbidClick: boolean
  allowClear: boolean
  customClass: string
  customStyle: string
}

export const ktToastState = reactive<KtToastState>({
  show: false,
  message: '',
  type: 'text',
  position: 'center',
  forbidClick: false,
  allowClear: false,
  customClass: '',
  customStyle: ''
})

let ktToastTimer: ReturnType<typeof setTimeout> | undefined = undefined

export function closeToast(): void {
  if (ktToastTimer != null) {
    clearTimeout(ktToastTimer)
    ktToastTimer = undefined
  }
  ktToastState.show = false
}

function scheduleToastClose(duration: number): void {
  if (ktToastTimer != null) {
    clearTimeout(ktToastTimer)
    ktToastTimer = undefined
  }
  if (duration > 0) {
    ktToastTimer = setTimeout(() => {
      ktToastTimer = undefined
      ktToastState.show = false
    }, duration)
  }
}

/**
 * Show a toast. Requires exactly one <kt-toast></kt-toast> host mounted on the current page
 * (uni-app x has no app-wide view layer, so there is no implicit global mount point).
 * A new call replaces the current toast and restarts its timer.
 */
export function showToast(options: KtToastOptions): void {
  const type: KtToastType = options.type != null ? options.type : 'text'
  const isLoader = type == 'loading'
  ktToastState.message = options.message != null ? options.message : (isLoader ? ktTranslate('loading') : '')
  ktToastState.type = type
  ktToastState.position = options.position != null ? options.position : 'center'
  ktToastState.forbidClick = options.forbidClick != null ? options.forbidClick : isLoader
  ktToastState.allowClear = options.allowClear != null ? options.allowClear : false
  ktToastState.customClass = options.customClass != null ? options.customClass : ''
  ktToastState.customStyle = options.customStyle != null ? options.customStyle : ''
  ktToastState.show = true
  const duration = options.duration != null ? options.duration : (isLoader ? 0 : 2000)
  scheduleToastClose(duration)
}

export function showLoadingToast(options: KtToastOptions): void {
  options.type = 'loading'
  showToast(options)
}

export function showSuccessToast(options: KtToastOptions): void {
  options.type = 'success'
  showToast(options)
}

export function showFailToast(options: KtToastOptions): void {
  options.type = 'fail'
  showToast(options)
}
