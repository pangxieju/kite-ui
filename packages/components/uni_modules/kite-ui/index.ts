// Kite UI - public entry for @kite-ui/uni (uni-app x).
// Components are consumed with easycom: <kt-button>, <kt-cell>, <kt-icon>, <kt-popup>, <kt-toast>, <kt-dialog>, <kt-config-provider>.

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
