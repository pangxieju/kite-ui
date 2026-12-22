export interface KtCollapseItemProps {
  /** Unique name of this item (required). */
  name: string
  /** Title text. */
  title?: string
  /** Secondary label under the title. */
  label?: string
  /** Right-side value text. */
  value?: string
  /** Left icon name. */
  icon?: string
  /** Show the expand arrow. Default true. */
  isLink?: boolean
  /** Disable toggling: opacity 0.5, no events. */
  disabled?: boolean
  customClass?: string
  customStyle?: string
}
