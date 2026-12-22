import { reactive } from 'vue'

export type KtThemeName = 'light' | 'dark'
export type KtThemeSetting = KtThemeName | 'auto'

/**
 * Runtime global config shared by Kite UI components.
 * ConfigProvider (the only supported entry) keeps this in sync with its props,
 * including the resolved light/dark theme so theme-aware components (e.g. kt-empty
 * illustration) can switch assets without CSS filters.
 * One app-wide instance: put exactly one <kt-config-provider> at the page/app root.
 */
export interface KtGlobalConfig {
  theme: KtThemeSetting
  resolvedTheme: KtThemeName
  locale: string
  zIndexBase: number
}

export const ktGlobalConfig = reactive<KtGlobalConfig>({
  theme: 'auto',
  resolvedTheme: 'light',
  locale: 'zh-CN',
  zIndexBase: 0
})

export function setKtGlobalConfig(theme: KtThemeSetting, locale: string, zIndexBase: number): void {
  ktGlobalConfig.theme = theme
  ktGlobalConfig.locale = locale
  ktGlobalConfig.zIndexBase = zIndexBase
}

export function setKtResolvedTheme(theme: KtThemeName): void {
  ktGlobalConfig.resolvedTheme = theme
}
