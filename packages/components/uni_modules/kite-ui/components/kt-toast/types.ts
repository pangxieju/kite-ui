import type { KtToastOptions } from '../../composables/toast'

export interface KtToastProps {
  /** Kept for API symmetry only: kt-toast renders the shared toast state. Use showToast()/closeToast(). */
  placeholder?: boolean
}

export interface KtToastExpose {
  show: (options: KtToastOptions) => void
  close: () => void
}
