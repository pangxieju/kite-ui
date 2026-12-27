export interface KtEmptyProps {
  /** Description text under the illustration. Empty falls back to the localized "empty" message. */
  description?: string
  /** Custom illustration image URL; replaces the built-in light/dark illustration completely. */
  image?: string
  /** Illustration box size: number (px) or CSS length. Default 160. */
  imageSize?: string | number
  customClass?: string
  customStyle?: string
}
