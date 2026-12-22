import { reactive } from 'vue'
import type {
  KtNotifyOptions,
  KtNotifyPosition,
  KtNotifyState,
  KtNotifyType
} from '../components/kt-notify/types'

function getDefaultOptions(): KtNotifyOptions {
  return {
    type: 'danger',
    message: '',
    color: '',
    background: '',
    duration: 3000,
    position: 'top',
    safeAreaInsetTop: false,
    overlay: false,
    closeOnClickOverlay: true,
    customClass: '',
    customStyle: '',
    onClick: undefined,
    onClose: undefined,
    onOpened: undefined
  }
}

function mergeOptions(base: KtNotifyOptions, extra: KtNotifyOptions): KtNotifyOptions {
  const type: KtNotifyType = extra.type != null ? extra.type : base.type != null ? base.type : 'danger'
  const position: KtNotifyPosition =
    extra.position != null ? extra.position : base.position != null ? base.position : 'top'
  return {
    type: type,
    message: extra.message != null ? extra.message : base.message != null ? base.message : '',
    color: extra.color != null ? extra.color : base.color != null ? base.color : '',
    background:
      extra.background != null ? extra.background : base.background != null ? base.background : '',
    duration:
      extra.duration != null ? extra.duration : base.duration != null ? base.duration : 3000,
    position: position,
    safeAreaInsetTop:
      extra.safeAreaInsetTop != null
        ? extra.safeAreaInsetTop
        : base.safeAreaInsetTop != null
          ? base.safeAreaInsetTop
          : false,
    overlay:
      extra.overlay != null ? extra.overlay : base.overlay != null ? base.overlay : false,
    closeOnClickOverlay:
      extra.closeOnClickOverlay != null
        ? extra.closeOnClickOverlay
        : base.closeOnClickOverlay != null
          ? base.closeOnClickOverlay
          : true,
    customClass:
      extra.customClass != null
        ? extra.customClass
        : base.customClass != null
          ? base.customClass
          : '',
    customStyle:
      extra.customStyle != null
        ? extra.customStyle
        : base.customStyle != null
          ? base.customStyle
          : '',
    onClick: extra.onClick != null ? extra.onClick : base.onClick,
    onClose: extra.onClose != null ? extra.onClose : base.onClose,
    onOpened: extra.onOpened != null ? extra.onOpened : base.onOpened
  }
}

function parseOptions(input?: string | KtNotifyOptions): KtNotifyOptions {
  if (input == null) return {}
  if (typeof input == 'string') return { message: input }
  return input
}

export const ktNotifyState = reactive<KtNotifyState>({
  show: false,
  options: {}
})

let currentOptions: KtNotifyOptions = getDefaultOptions()
let ktNotifyTimer: ReturnType<typeof setTimeout> | undefined = undefined

function clearNotifyTimer(): void {
  if (ktNotifyTimer != null) {
    clearTimeout(ktNotifyTimer)
    ktNotifyTimer = undefined
  }
}

/** Close the currently displayed notify. */
export function closeNotify(): void {
  clearNotifyTimer()
  ktNotifyState.show = false
}

/** Modify the default configuration used by every showNotify() call. */
export function setNotifyDefaultOptions(options: KtNotifyOptions): void {
  currentOptions = mergeOptions(currentOptions, options)
}

/** Reset the default configuration used by showNotify(). */
export function resetNotifyDefaultOptions(): void {
  currentOptions = getDefaultOptions()
}

/**
 * Show a notify bar. Requires a <kt-notify></kt-notify> host mounted on the current page
 * (uni-app X has no app-wide view layer, so there is no implicit global mount point).
 * A new call replaces the current notify and restarts its timer.
 */
export function showNotify(options?: string | KtNotifyOptions): void {
  const merged = mergeOptions(currentOptions, parseOptions(options))
  ktNotifyState.options = merged
  ktNotifyState.show = true
  clearNotifyTimer()
  const duration = merged.duration != null ? merged.duration : 3000
  if (duration > 0) {
    ktNotifyTimer = setTimeout(() => {
      ktNotifyTimer = undefined
      ktNotifyState.show = false
    }, duration)
  }
}
