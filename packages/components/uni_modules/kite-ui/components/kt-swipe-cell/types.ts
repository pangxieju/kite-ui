export type KtSwipeCellPosition = 'left' | 'right'

export interface KtSwipeCellOpenPayload {
  /** Which action panel is revealed. */
  position: KtSwipeCellPosition
  /** The `name` prop, echoed back. */
  name: string
}

export interface KtSwipeCellClickPayload {
  /** Where the click happened: left / right action panel, or the cell body. */
  position: KtSwipeCellPosition | 'cell'
  /** The `name` prop, echoed back. */
  name: string
  /** The original click event. */
  event: any
}

export interface KtSwipeCellProps {
  /** Identifier echoed back through the open / close / click payloads. */
  name?: string
  /** Disable swiping and action clicks. Default false. */
  disabled?: boolean
  /** Left action panel width in px. Auto-measured asynchronously when omitted. */
  leftWidth?: number
  /** Right action panel width in px. Auto-measured asynchronously when omitted. */
  rightWidth?: number
  /** Intercept closing: return false (or resolve false) to keep the panel open. Called with the side that is about to close (left / right). */
  beforeClose?: (position: KtSwipeCellPosition) => boolean | Promise<boolean>
  customClass?: string
  customStyle?: string
}

export interface KtSwipeCellExpose {
  /** Open the given action panel (default "right"). */
  open: (position?: KtSwipeCellPosition) => void
  /** Close the currently open panel. */
  close: () => void
}
