import { reactive } from "vue";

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
