export type KtConfigTheme = 'light' | 'dark' | 'auto'

export interface KtConfigProviderProps {
  /** Theme mode. "auto" follows the host system theme. Default "auto". */
  theme?: KtConfigTheme
  /** Locale key, "zh-CN" or "en-US". Default "zh-CN". */
  locale?: string
  /** Override any --kt-* token, e.g. { "--kt-primary-color": "#0f766e" } or { "primary-color": "#0f766e" }. */
  themeVars?: Record<string, string>
  /** Base offset added to every Kite UI layer z-index. Default 0. */
  zIndexBase?: number
  customClass?: string
  customStyle?: string
}
