import { reactive } from 'vue'

export type KtDialogAction = 'confirm' | 'cancel'

export interface KtDialogOptions {
  /** Dialog title; hidden when empty. */
  title?: string
  /** Dialog body text. When empty the default slot of kt-dialog is used (component mode only). */
  message?: string
  /** Text alignment of the message: left | center | right. Default center. */
  messageAlign?: 'left' | 'center' | 'right'
  /** Show the cancel button. Default false for showDialog, true for showConfirmDialog. */
  showCancelButton?: boolean
  /** Confirm button text. Default locale "confirm". */
  confirmButtonText?: string
  /** Cancel button text. Default locale "cancel". */
  cancelButtonText?: string
  /** Confirm button text color; defaults to --kt-primary-color. */
  confirmButtonColor?: string
  /** Cancel button text color; defaults to --kt-text-color-2. */
  cancelButtonColor?: string
  /** Close when clicking the overlay. Default false. */
  closeOnClickOverlay?: boolean
  /** Intercept close: return false (or resolve false) to keep the dialog open. */
  beforeClose?: (action: KtDialogAction) => boolean | Promise<boolean>
  /** Block the page behind the dialog. Default true. */
  lockScroll?: boolean
}

export const ktDialogState = reactive<{
  show: boolean
  options: KtDialogOptions
}>({
  show: false,
  options: {}
})

let ktDialogResolver: ((action: KtDialogAction) => void) | null = null
let ktDialogLoadingResolver: ((value: boolean) => void) | null = null

/** Internal: resolves the promise created by showDialog(). */
export function finishKtDialog(action: KtDialogAction): void {
  ktDialogState.show = false
  const resolve = ktDialogResolver
  ktDialogResolver = null
  if (resolve != null) resolve(action)
}

/** Internal: lets the dialog host show a loading state on the confirm button during beforeClose(). */
export function setKtDialogConfirmLoading(loading: boolean): void {
  const resolve = ktDialogLoadingResolver
  ktDialogLoadingResolver = null
  if (resolve != null) resolve(loading)
}

export function onKtDialogConfirmLoading(handler: (loading: boolean) => void): void {
  ktDialogLoadingResolver = handler
}

/**
 * Open a dialog functionally. Requires a <kt-dialog></kt-dialog> host mounted on the current page.
 * Resolves with 'confirm' or 'cancel' when the dialog closes.
 */
export function showDialog(options?: KtDialogOptions): Promise<KtDialogAction> {
  const opts: KtDialogOptions = options != null ? options : {}
  if (opts.showCancelButton == null) opts.showCancelButton = false
  if (opts.closeOnClickOverlay == null) opts.closeOnClickOverlay = true
  ktDialogState.options = opts
  ktDialogState.show = true
  return new Promise<KtDialogAction>((resolve) => {
    ktDialogResolver = resolve
  })
}

/** Confirm dialog with cancel + confirm buttons (Vant showConfirmDialog equivalent). */
export function showConfirmDialog(options?: KtDialogOptions): Promise<KtDialogAction> {
  const opts: KtDialogOptions = options != null ? options : {}
  if (opts.showCancelButton == null) opts.showCancelButton = true
  return showDialog(opts)
}

/** Programmatic close (mostly for tests / external control). */
export function closeDialog(action: KtDialogAction = 'cancel'): void {
  finishKtDialog(action)
}
