export interface KtGridItemProps {
  /** Icon name from the Kite UI icon set. */
  icon?: string
  /** Text under the icon. */
  text?: string
  /** Red dot at the icon's top right. */
  dot?: boolean
  /** Badge content at the icon's top right. */
  badge?: string
  /** Override the grid's clickable flag. */
  clickable?: boolean
  customClass?: string
  customStyle?: string
}
