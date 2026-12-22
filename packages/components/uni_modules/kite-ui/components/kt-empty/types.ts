export interface KtEmptyProps {
  /** Description text under the illustration. Empty falls back to the localized "empty" message. */
  description?: string
  /** Custom illustration image URL. Empty uses the built-in placeholder illustration. */
  image?: string
  /** Illustration box size: number (px) or CSS length. Default 160. */
  imageSize?: string | number
  customClass?: string
  customStyle?: string
}
