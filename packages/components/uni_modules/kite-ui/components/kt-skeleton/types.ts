export type KtSkeletonAvatarShape = 'round' | 'square'
export type KtSkeletonImageShape = 'round' | 'square'
export type KtSkeletonRowWidth = string | number

export interface KtSkeletonProps {
  /** Number of paragraph placeholder rows. Default 0. */
  row?: number | string
  /** Width of each paragraph row. Number is px; default '100%' (last row 60%). */
  rowWidth?: KtSkeletonRowWidth
  /** Rounded corners on title and paragraph rows. Default false. */
  round?: boolean
  /** Show the title placeholder. Default false. */
  title?: boolean
  /** Title width. Number is px; defaults to --kt-skeleton-title-width (40%). */
  titleWidth?: string | number
  /** Show the avatar placeholder. Default false. */
  avatar?: boolean
  /** Avatar size. Number is px; default 32. */
  avatarSize?: string | number
  /** Avatar shape: round (default) | square. */
  avatarShape?: KtSkeletonAvatarShape
  /** Show the image placeholder. Default false. */
  image?: boolean
  /** Image size. Number is px; default 96. */
  imageSize?: string | number
  /** Image shape: square (default) | round. */
  imageShape?: KtSkeletonImageShape
  /** Render paragraph rows when row > 0. Default true. */
  paragraph?: boolean
  /** Show the skeleton. When false, renders the default slot. Default true. */
  loading?: boolean
  /** Blink opacity animation. Default true. */
  animate?: boolean
  customClass?: string
  customStyle?: string
}
