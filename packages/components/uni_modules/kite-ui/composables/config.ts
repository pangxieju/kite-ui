import { reactive } from 'vue'

export type KtThemeName = 'light' | 'dark'
export type KtThemeSetting = KtThemeName | 'auto'

/**
 * Runtime global config shared by Kite UI components.
 * ConfigProvider (the only supported entry) keeps this in sync with its props.
 * One app-wide instance: put exactly one <kt-config-provider> at the page/app root.
 */
export interface KtGlobalConfig {
  theme: KtThemeSetting
  locale: string
  zIndexBase: number
}

export const ktGlobalConfig = reactive<KtGlobalConfig>({
  theme: 'auto',
  locale: 'zh-CN',
  zIndexBase: 0
})

export function setKtGlobalConfig(theme: KtThemeSetting, locale: string, zIndexBase: number): void {
  ktGlobalConfig.theme = theme
  ktGlobalConfig.locale = locale
  ktGlobalConfig.zIndexBase = zIndexBase
}
