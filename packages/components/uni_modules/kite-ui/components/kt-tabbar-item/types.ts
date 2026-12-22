export interface KtTabbarItemProps {
  /** Unique item name (required). */
  name: string
  /** Icon name from the Kite UI icon set. */
  icon?: string
  /** Label text. */
  text?: string
  /** Red dot on the icon. */
  dot?: boolean
  /** Badge content on the icon. */
  badge?: string
  customClass?: string
  customStyle?: string
}
