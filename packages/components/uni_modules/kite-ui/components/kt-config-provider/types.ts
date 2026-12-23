export type KtConfigTheme = 'light' | 'dark' | 'auto'

export interface KtConfigProviderProps {
  /** Theme mode. "auto" follows the host system theme. Default "auto". */
  theme?: KtConfigTheme
  /** Alias for `theme`; when non-empty it takes precedence over `theme` (uni-app x H5 workaround for the staticized `theme` prop binding). Default "". */
  colorScheme?: KtConfigTheme | ''
  /** Locale key, "zh-CN" or "en-US". Default "zh-CN". */
  locale?: string
  /** Override any --kt-* token, e.g. { "--kt-primary-color": "#0f766e" } or { "primary-color": "#0f766e" }. */
  themeVars?: Record<string, string>
  /** Base offset added to every Kite UI layer z-index. Default 0. */
  zIndexBase?: number
  customClass?: string
  customStyle?: string
}
