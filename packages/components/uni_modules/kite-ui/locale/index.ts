// Kite UI locale runtime.
// Public API mirrors Vant 4 `Locale`: Locale.use / Locale.add / useCurrentLang / ktTranslate.
// Default language is zh-CN (the only language pack imported statically); every other language
// pack is imported on demand by the app, e.g.:
//   import enUS from '@/uni_modules/kite-ui/locale/lang/en-US'
//   Locale.use('en-US', enUS)
import { computed, type ComputedRef } from 'vue'
import { ktGlobalConfig } from '../composables/config'
import zhCN from './lang/zh-CN'

export type KtLocaleMessages = Record<string, string>

export const KT_DEFAULT_LOCALE: string = 'zh-CN'

/** All 39 language pack codes (file names under locale/lang/, identical to Vant 4). */
export const KT_SUPPORTED_LOCALES: readonly string[] = [
  'ar-SA', 'bg-BG', 'bn-BD', 'da-DK', 'de-DE', 'de-DE-formal', 'el-GR', 'en-US', 'eo-EO', 'es-ES',
  'fa-IR', 'fr-FR', 'he-IL', 'hi-IN', 'id-ID', 'is-IS', 'it-IT', 'ja-JP', 'kk-KZ', 'km-KH',
  'ko-KR', 'la-LA', 'mm-MN', 'nb-NO', 'nl-NL', 'nn-NO', 'pl-PL', 'pt-BR', 'ro-RO', 'ru-RU',
  'sr-RS', 'sv-SE', 'th-TH', 'tr-TR', 'uk-UA', 'vi-VN', 'zh-CN', 'zh-HK', 'zh-TW'
]

/**
 * Registered message packs. Only zh-CN is pre-registered (default + fallback);
 * other languages are added through Locale.use(lang, messages) or Locale.add({ [lang]: messages }).
 * Kept as a mutable registry for backwards compatibility.
 */
export const KT_LOCALES: Record<string, KtLocaleMessages> = {
  'zh-CN': zhCN
}

let ktLocaleWarnEnabled: boolean = true

/** Enable/disable the dev-only missing-key warning (default enabled). */
export function setKtLocaleWarn(enabled: boolean): void {
  ktLocaleWarnEnabled = enabled
}

const ktLocaleWarned: Record<string, boolean> = {}

function isDevBuild(): boolean {
  try {
    // Vite / HBuilderX inject import.meta.env; treat anything unknown as dev.
    const meta: any = import.meta as any
    if (meta != null && meta.env != null && meta.env.DEV === false) return false
  } catch (_e) {
    // import.meta unavailable on this platform: keep dev warnings on
  }
  return true
}

function warnMissing(lang: string, key: string): void {
  if (!ktLocaleWarnEnabled || !isDevBuild()) return
  const id = lang + ':' + key
  if (ktLocaleWarned[id] === true) return
  ktLocaleWarned[id] = true
  try {
    console.warn('[kite-ui] missing locale message "' + key + '" for "' + lang + '"')
  } catch (_e) {
    // console.warn unavailable
  }
}

function readMessage(messages: KtLocaleMessages | undefined, key: string): string {
  if (messages == null) return ''
  const value = messages[key]
  return value != null ? value : ''
}

/**
 * Translate a message key.
 * Fallback chain: current language -> zh-CN -> the key itself (dev warning when missing).
 */
export function ktTranslate(key: string, locale?: string): string {
  const lang = locale != null && locale != '' ? locale : ktGlobalConfig.locale
  const current = readMessage(KT_LOCALES[lang], key)
  if (current != '') return current
  if (lang !== KT_DEFAULT_LOCALE) {
    const fallback = readMessage(KT_LOCALES[KT_DEFAULT_LOCALE], key)
    if (fallback != '') {
      warnMissing(lang, key)
      return fallback
    }
  }
  warnMissing(lang, key)
  return key
}

function mergeMessages(base: KtLocaleMessages | undefined, extra: KtLocaleMessages): KtLocaleMessages {
  const out: KtLocaleMessages = {}
  if (base != null) {
    const baseKeys = Object.keys(base)
    for (let i = 0; i < baseKeys.length; i++) out[baseKeys[i]] = base[baseKeys[i]]
  }
  const extraKeys = Object.keys(extra)
  for (let i = 0; i < extraKeys.length; i++) out[extraKeys[i]] = extra[extraKeys[i]]
  return out
}

/** Vant-compatible Locale API. */
export const Locale = {
  /** Messages registered for the current language (falls back to the zh-CN baseline). */
  messages(): KtLocaleMessages {
    const lang = ktGlobalConfig.locale
    const current = KT_LOCALES[lang]
    if (current != null) return current
    return KT_LOCALES[KT_DEFAULT_LOCALE] != null ? KT_LOCALES[KT_DEFAULT_LOCALE] : {}
  },
  /**
   * Switch the current language and (optionally) register its message pack.
   * Locale.use('en-US', enUS) registers + switches; Locale.use('zh-CN') only switches.
   */
  use(newLang: string, newMessages?: KtLocaleMessages): void {
    if (newLang == null || newLang == '') return
    if (newMessages != null) {
      const prev = KT_LOCALES[newLang]
      KT_LOCALES[newLang] = prev != null ? mergeMessages(prev, newMessages) : mergeMessages(undefined, newMessages)
    }
    ktGlobalConfig.locale = newLang
  },
  /** Merge extra/overriding messages: Locale.add({ 'en-US': { confirm: 'OK' } }). */
  add(newMessages: Record<string, KtLocaleMessages>): void {
    if (newMessages == null) return
    const langs = Object.keys(newMessages)
    for (let i = 0; i < langs.length; i++) {
      const lang = langs[i]
      const pack = newMessages[lang]
      if (pack != null) KT_LOCALES[lang] = mergeMessages(KT_LOCALES[lang], pack)
    }
  }
}

/** Reactive current language (single source: ktGlobalConfig.locale, synced by ConfigProvider locale). */
export function useCurrentLang(): ComputedRef<string> {
  return computed((): string => ktGlobalConfig.locale)
}

/**
 * Locale helpers for components and pages.
 * Usage in a component: const { t } = useKtLocale(); t('confirm')
 */
export function useKtLocale(): { locale: ComputedRef<string>; t: (key: string) => string } {
  const locale = useCurrentLang()
  const t = (key: string): string => ktTranslate(key, ktGlobalConfig.locale)
  return { locale, t }
}
