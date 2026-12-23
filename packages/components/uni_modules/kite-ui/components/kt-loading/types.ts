export type KtLoadingType = 'circular' | 'spinner' | 'dots'

export interface KtLoadingProps {
  /** Loading style: circular (default) | spinner | dots. */
  type?: KtLoadingType
  /** Spinner width/height. Number is px; default 30. */
  size?: string | number
  /** Spinner color; defaults to --kt-loading-spinner-color. */
  color?: string
  /** Text next to the spinner. The default slot takes precedence. */
  text?: string
  /** Text color; defaults to --kt-loading-text-color, or color when set. */
  textColor?: string
  /** Text font size. Number is px; default 14. */
  textSize?: string | number
  /** Stack the spinner above the text. Default false. */
  vertical?: boolean
  customClass?: string
  customStyle?: string
}
