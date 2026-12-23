import { reactive } from "vue";
import { Locale } from "../uni_modules/kite-ui/index";
import enUS from "../uni_modules/kite-ui/locale/lang/en-US";
import { DEMO_DEFAULT_LOCALE, DEMO_I18N } from "./demo-i18n";

// Register the English pack up-front so <kt-config-provider locale> and the
// docs preview `locale` param work without extra app wiring.
Locale.use("en-US", enUS);

export type DemoTheme = "auto" | "light" | "dark";

export interface DemoState {
  theme: DemoTheme;
  locale: string;
}

/** Module-level shared demo state: theme + locale survive page navigation. */
export const demoState = reactive<DemoState>({
  theme: "auto",
  locale: DEMO_DEFAULT_LOCALE,
});

/** Embed mode used by the docs site online preview (H5 only, query params). */
export interface DemoEmbedState {
  embed: boolean;
  block: string;
  group: string;
  /** H5 only: frame=1 renders the non-embed full demo page as a centered 360px column. */
  frame: boolean;
}

export const demoEmbed = reactive<DemoEmbedState>({
  embed: false,
  block: "",
  group: "",
  frame: false,
});

const THEME_STORAGE_KEY = "kite-demo-theme";
const LOCALE_STORAGE_KEY = "kite-demo-locale";

function readStorageRaw(key: string): string {
  try {
    const value = uni.getStorageSync(key);
    if (typeof value === "string") return value;
  } catch (_e) {
    // storage not available
  }
  // #ifdef WEB
  try {
    const g: any = globalThis as any;
    const ls = g != null ? g.localStorage : null;
    if (ls != null) {
      const value = ls.getItem(key);
      if (typeof value === "string") return value;
    }
  } catch (_e) {
    // ignore localStorage failures
  }
  // #endif
  return "";
}

function writeStorageRaw(key: string, value: string): void {
  try {
    uni.setStorageSync(key, value);
  } catch (_e) {
    // storage not available
  }
  // #ifdef WEB
  try {
    const g: any = globalThis as any;
    const ls = g != null ? g.localStorage : null;
    if (ls != null) ls.setItem(key, value);
  } catch (_e) {
    // ignore localStorage failures
  }
  // #endif
}

function isDemoTheme(value: string): boolean {
  return value === "auto" || value === "light" || value === "dark";
}

function isDemoLocale(value: string): boolean {
  return value === "zh-CN" || value === "en-US";
}

/** Persist theme + locale so a refresh / iframe reload keeps the current demo settings. */
export function persistDemoSettings(): void {
  writeStorageRaw(THEME_STORAGE_KEY, demoState.theme);
  writeStorageRaw(LOCALE_STORAGE_KEY, demoState.locale);
}

/** Restore persisted settings (URL params applied afterwards take priority). */
export function restoreDemoSettings(): void {
  const theme = readStorageRaw(THEME_STORAGE_KEY);
  if (isDemoTheme(theme)) demoState.theme = theme as DemoTheme;
  const locale = readStorageRaw(LOCALE_STORAGE_KEY);
  if (isDemoLocale(locale)) demoState.locale = locale;
}

/**
 * Translate a demo-app copy key. Reactive with demoState.locale, so every
 * `t()` call in a template re-renders when the language changes.
 * Fallback: current language -> zh-CN -> the key itself.
 */
export function demoT(key: string): string {
  const pack = DEMO_I18N[demoState.locale];
  if (pack != null && pack[key] != null) return pack[key];
  const fallback = DEMO_I18N[DEMO_DEFAULT_LOCALE];
  if (fallback != null && fallback[key] != null) return fallback[key];
  return key;
}

export function cycleDemoTheme(): void {
  if (demoState.theme === "auto") demoState.theme = "light";
  else if (demoState.theme === "light") demoState.theme = "dark";
  else demoState.theme = "auto";
  persistDemoSettings();
}

export function toggleDemoLocale(): void {
  demoState.locale = demoState.locale === "zh-CN" ? "en-US" : "zh-CN";
  persistDemoSettings();
}

export function demoThemeLabel(): string {
  if (demoState.theme === "light") return demoT("theme.light");
  if (demoState.theme === "dark") return demoT("theme.dark");
  return demoT("theme.auto");
}

export function demoLocaleLabel(): string {
  return demoState.locale === "zh-CN" ? demoT("locale.zh") : demoT("locale.en");
}

/** Compatibility rows, kept as copy keys so the platform names follow the demo locale. */
export const DEMO_PLATFORM_KEYS: string[] = [
  "compat.platform.android",
  "compat.platform.ios",
  "compat.platform.harmonyos",
  "compat.platform.web",
  "compat.platform.weapp",
];

/**
 * Parse preview query params: `embed=1&block=<id>&group=<id>&theme=light|dark|auto&locale=zh-CN|en-US&frame=1`.
 * Unknown values are ignored; unknown block ids fall back to showing all blocks (handled by demo-page).
 * Theme/locale set through the URL win over storage for this page load, but are not written back:
 * a docs preview link (docs language/theme) must not overwrite the user's standalone choice.
 * Only explicit header switches (toggleDemoLocale / cycleDemoTheme) persist.
 */
export function applyDemoQueryString(raw: string): void {
  let query = raw;
  const hashIndex = query.indexOf("#");
  if (hashIndex >= 0) query = query.substring(0, hashIndex);
  if (query.startsWith("?")) query = query.substring(1);
  if (query === "") return;
  const parts = query.split("&");
  for (let i = 0; i < parts.length; i++) {
    const pair = parts[i].split("=");
    const key = pair[0];
    const value = pair.length > 1 ? decodeURIComponent(pair[1]) : "";
    if (key === "embed") demoEmbed.embed = value === "1" || value === "true";
    else if (key === "frame") demoEmbed.frame = value === "1";
    else if (key === "block") demoEmbed.block = value;
    else if (key === "group") demoEmbed.group = value;
    else if (key === "theme") {
      if (isDemoTheme(value)) demoState.theme = value as DemoTheme;
    } else if (key === "locale") {
      if (isDemoLocale(value)) demoState.locale = value;
    }
  }
}

// Storage first, then URL (hash query) so an explicit preview link overrides storage.
restoreDemoSettings();

/**
 * H5 only: read `?embed=1&block=...&group=...&theme=...&locale=...` from the URL and re-apply it on
 * hashchange. The hash router keeps the query inside the hash (`#/pages/x?locale=en-US`), which is the
 * documented form and wins; a query before the hash (`?locale=en-US#/pages/x`) is also accepted as a
 * fallback for hand-written links (e.g.QA reproducing the bug). No-op on App / mini program.
 */
export function initDemoFromWebLocation(): void {
  // #ifdef WEB
  try {
    const loc = (globalThis as any).location;
    if (loc != null && typeof loc.href === "string") {
      const href: string = loc.href;
      const hashIndex = href.indexOf("#");
      const base = hashIndex >= 0 ? href.substring(0, hashIndex) : href;
      const baseQuery = base.indexOf("?");
      demoEmbed.frame = false;
      if (baseQuery >= 0) applyDemoQueryString(base.substring(baseQuery + 1));
      const qi = hashIndex >= 0 ? href.indexOf("?", hashIndex) : -1;
      if (qi >= 0) applyDemoQueryString(href.substring(qi + 1));
      const g: any = globalThis as any;
      if (typeof g.addEventListener === "function") {
        g.addEventListener("hashchange", () => {
          const h: string = String((globalThis as any).location.href);
          const hi = h.indexOf("#");
          demoEmbed.frame = false;
          const bq = hi >= 0 ? h.indexOf("?") : -1;
          if (bq >= 0) applyDemoQueryString(h.substring(bq + 1, hi));
          const q = hi >= 0 ? h.indexOf("?", hi) : -1;
          if (q >= 0) applyDemoQueryString(h.substring(q + 1));
        });
      }
    }
  } catch (_e) {
    // ignore: non-browser environment
  }
  // #endif
}

initDemoFromWebLocation();