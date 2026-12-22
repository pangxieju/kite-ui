// Kite UI - public entry for @kite-ui/uni (uni-app x).
// Components are consumed with easycom: <kt-button>, <kt-cell>, <kt-icon>, <kt-popup>, <kt-toast>, <kt-dialog>, <kt-config-provider>,
// <kt-row>, <kt-col>, <kt-space>, <kt-text>, <kt-divider>, <kt-tag>, <kt-badge>, <kt-image>, <kt-empty>.

export { ktThemeStyle, KT_TOKENS_LIGHT, KT_TOKENS_DARK } from './theme/tokens'
export type { KtTokenMap } from './theme/tokens'

export { loadKtIconFont, KT_ICON_FONT_FAMILY } from './theme/icon-font'

export { ktGlobalConfig, setKtGlobalConfig } from './composables/config'
export type { KtGlobalConfig, KtThemeName, KtThemeSetting } from './composables/config'

export { KT_LOCALES, KT_DEFAULT_LOCALE, ktTranslate, useKtLocale } from './locale'
export type { KtLocaleMessages } from './locale'

export {
  ktToastState,
  showToast,
  showLoadingToast,
  showSuccessToast,
  showFailToast,
  closeToast
} from './composables/toast'
export type { KtToastOptions, KtToastState, KtToastType, KtToastPosition } from './composables/toast'

export {
  ktDialogState,
  showDialog,
  showConfirmDialog,
  closeDialog
} from './composables/dialog'
export type { KtDialogAction, KtDialogOptions } from './composables/dialog'

export type { KtIconName, KtIconProps } from './components/kt-icon/types'
export type { KtButtonProps, KtButtonSize, KtButtonType } from './components/kt-button/types'
export type { KtCellProps } from './components/kt-cell/types'
export type { KtCellGroupProps } from './components/kt-cell-group/types'
export type { KtPopupProps, KtPopupPosition } from './components/kt-popup/types'
export type { KtConfigProviderProps, KtConfigTheme } from './components/kt-config-provider/types'
export type { KtToastProps, KtToastExpose } from './components/kt-toast/types'
export type { KtDialogProps } from './components/kt-dialog/types'

export type { KtRowProps, KtRowJustify, KtRowAlign } from './components/kt-row/types'
export type { KtColProps } from './components/kt-col/types'
export type { KtSpaceProps, KtSpaceDirection, KtSpaceSize, KtSpaceAlign } from './components/kt-space/types'
export type { KtTextProps, KtTextType, KtTextSize } from './components/kt-text/types'
export type { KtDividerProps, KtDividerContentPosition } from './components/kt-divider/types'
export type { KtTagProps, KtTagType, KtTagSize } from './components/kt-tag/types'
export type { KtBadgeProps } from './components/kt-badge/types'
export type { KtImageProps, KtImageFit } from './components/kt-image/types'
export type { KtEmptyProps } from './components/kt-empty/types'
