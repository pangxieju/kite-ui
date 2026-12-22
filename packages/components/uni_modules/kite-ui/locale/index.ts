import { computed, type ComputedRef } from 'vue'
import { ktGlobalConfig } from '../composables/config'
import zhCN from './lang/zh-CN'
import enUS from './lang/en-US'

export type KtLocaleMessages = Record<string, string>

export const KT_LOCALES: Record<string, KtLocaleMessages> = {
  'zh-CN': zhCN,
  'en-US': enUS
}

export const KT_DEFAULT_LOCALE: string = 'zh-CN'

/** Translate a message key for the given locale (falls back to zh-CN, then to the key itself). */
export function ktTranslate(key: string, locale?: string): string {
  const lang = locale != null && locale != '' ? locale : ktGlobalConfig.locale
  const messages = KT_LOCALES[lang]
  if (messages != null && messages[key] != null) return messages[key]
  const fallback = KT_LOCALES[KT_DEFAULT_LOCALE]
  if (fallback != null && fallback[key] != null) return fallback[key]
  return key
}

/**
 * Locale helpers for components and pages.
 * Usage in a component: const { t } = useKtLocale(); t('confirm')
 */
export function useKtLocale(): { locale: ComputedRef<string>; t: (key: string) => string } {
  const locale = computed((): string => ktGlobalConfig.locale)
  const t = (key: string): string => ktTranslate(key, ktGlobalConfig.locale)
  return { locale, t }
}
