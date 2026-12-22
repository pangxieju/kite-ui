export type KtDividerContentPosition = 'left' | 'center' | 'right'

export interface KtDividerProps {
  /** Vertical divider (1px wide, 1em tall, 8px side margins). Default false. */
  vertical?: boolean
  /** Dashed line. If a platform does not render dashed borders it falls back to a solid line. */
  dashed?: boolean
  /** Content position when the default slot or `content` is provided. Default "center". */
  contentPosition?: KtDividerContentPosition
  /** Text content alternative to the default slot. */
  content?: string
  customClass?: string
  customStyle?: string
}
