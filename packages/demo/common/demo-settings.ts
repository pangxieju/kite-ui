import { reactive } from "vue";
import { Locale } from "../uni_modules/kite-ui/index";
import enUS from "../uni_modules/kite-ui/locale/lang/en-US";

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
  locale: "zh-CN",
});

/** Embed mode used by the docs site online preview (H5 only, query params). */
export interface DemoEmbedState {
  embed: boolean;
  block: string;
  group: string;
}

export const demoEmbed = reactive<DemoEmbedState>({
  embed: false,
  block: "",
  group: "",
});

export function cycleDemoTheme(): void {
  if (demoState.theme === "auto") demoState.theme = "light";
  else if (demoState.theme === "light") demoState.theme = "dark";
  else demoState.theme = "auto";
}

export function toggleDemoLocale(): void {
  demoState.locale = demoState.locale === "zh-CN" ? "en-US" : "zh-CN";
}

export function demoThemeLabel(): string {
  if (demoState.theme === "light") return "亮色";
  if (demoState.theme === "dark") return "暗色";
  return "跟随系统";
}

export function demoLocaleLabel(): string {
  return demoState.locale === "zh-CN" ? "中文" : "English";
}

export const DEMO_PLATFORMS: string[] = [
  "Android",
  "iOS",
  "HarmonyOS next",
  "Web / H5",
  "微信小程序",
];

/**
 * Parse preview query params: `embed=1&block=<id>&theme=light|dark|auto&locale=zh-CN|en-US`.
 * Unknown values are ignored; unknown block ids fall back to showing all blocks (handled by demo-page).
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
    else if (key === "block") demoEmbed.block = value;
    else if (key === "group") demoEmbed.group = value;
    else if (key === "theme") {
      if (value === "light" || value === "dark" || value === "auto") demoState.theme = value;
    } else if (key === "locale") {
      if (value === "zh-CN" || value === "en-US") demoState.locale = value;
    }
  }
}

/**
 * H5 only: read `?embed=1&block=...&theme=...&locale=...` from the URL (hash router keeps the query
 * inside the hash) and re-apply it on hashchange. No-op on App / mini program.
 */
export function initDemoFromWebLocation(): void {
  // #ifdef WEB
  try {
    const loc = (globalThis as any).location;
    if (loc != null && typeof loc.href === "string") {
      const href: string = loc.href;
      const hashIndex = href.indexOf("#");
      const qi =
        hashIndex >= 0
          ? href.indexOf("?", hashIndex)
          : href.indexOf("?");
      if (qi >= 0) applyDemoQueryString(href.substring(qi + 1));
      const g: any = globalThis as any;
      if (typeof g.addEventListener === "function") {
        g.addEventListener("hashchange", () => {
          const h: string = String((globalThis as any).location.href);
          const hi = h.indexOf("#");
          const q = hi >= 0 ? h.indexOf("?", hi) : h.indexOf("?");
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
