export interface KtCollapseProps {
  /** Active item names, supports v-model. Always an array; in accordion mode only one name is kept. */
  modelValue?: string[]
  /** Accordion mode: only one item open at a time. Default false. */
  accordion?: boolean
  /** Draw separators (top border on the container, bottom border on each item). Default true. */
  border?: boolean
  customClass?: string
  customStyle?: string
}
