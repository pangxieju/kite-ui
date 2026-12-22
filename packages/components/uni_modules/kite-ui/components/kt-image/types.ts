export type KtImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

export interface KtImageProps {
  /** Image URL. */
  src: string
  /** Width: number (px) or CSS length. Default 100%. */
  width?: string | number
  /** Height: number (px) or CSS length. Default 160px. */
  height?: string | number
  /** Object-fit equivalent. Default "fill". Note: none / scale-down are mapped to uni image modes (center / aspectFit). */
  fit?: KtImageFit
  /** Corner radius: number (px) or CSS length, or "max" for a pill. Default 0. */
  radius?: string | number
  /** Circular image (50% radius). */
  round?: boolean
  /** Lazy load (only effective inside page / scroll-view on supported platforms). */
  lazyLoad?: boolean
  /** Show a loading indicator while the image loads. Default true. */
  showLoading?: boolean
  /** Show the error state when loading fails. Default true. */
  showError?: boolean
  /** Accessibility text (used as alt where supported). */
  alt?: string
  customClass?: string
  customStyle?: string
}
