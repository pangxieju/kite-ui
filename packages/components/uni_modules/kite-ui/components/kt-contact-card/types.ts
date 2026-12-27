export interface KtContactCardProps {
  /** Contact type: "add" renders an add-contact placeholder card. Default "edit". */
  type?: 'edit' | 'add'
  /** Contact name. */
  name?: string
  /** Contact phone number. */
  tel?: string
  /** Extra info line, e.g. "123456@example.com". */
  info?: string
  /** Card is editable: shows the edit icon and emits edit/click. Default true (edit type). */
  editable?: boolean
  /** Extra class/style for the card. */
  customClass?: string
  customStyle?: string
}
