// Shared playground preview state (KtDemo + KtPreviewDock + mobile drawer).
// Sync contract (architect §2.2): URL params are the single source of truth;
// changing theme/locale reloads the iframe (key changes), no postMessage required.
import { reactive, ref, computed } from "vue";

export const previewState = reactive({
  componentId: "",
  componentName: "",
  route: "",
  group: "",
  block: "",
  open: false,
});

const siteBase =
  typeof import.meta !== "undefined" && import.meta.env && import.meta.env.BASE_URL
    ? import.meta.env.BASE_URL
    : "/";
export const baseWithSlash = siteBase.endsWith("/") ? siteBase : siteBase + "/";

// {base}playground/index.html — probe with HEAD; the directory form is used for iframes.
export const playgroundEntry = baseWithSlash + "playground/index.html";
export const playgroundDir = baseWithSlash + "playground/";

export const previewReady = ref(false);
export const previewProbed = ref(false);
let probePromise = null;

export function probePlayground() {
  if (probePromise != null) return probePromise;
  probePromise = (async () => {
    try {
      const res = await fetch(playgroundEntry, { method: "HEAD" });
      previewReady.value = !!res && res.ok;
    } catch {
      previewReady.value = false;
    }
    previewProbed.value = true;
  })();
  return probePromise;
}

export function setPreviewTarget(target) {
  if (target.componentId != null) previewState.componentId = target.componentId;
  if (target.componentName != null) previewState.componentName = target.componentName;
  if (target.route != null) previewState.route = target.route;
  if (target.group != null) previewState.group = target.group;
  if (target.block != null) previewState.block = target.block;
}

export function openPreview() {
  previewState.open = true;
}

export function closePreview() {
  previewState.open = false;
}

export function pagePathFor(route) {
  return route ? "/pages/" + route + "/index" : "";
}

/**
 * Preview URL: {base}playground/#/pages/<route>/index?embed=1&group=<id>&block=<id>&theme=..&locale=..
 */
export function buildPreviewUrl({ route, group, block, theme, locale }) {
  if (!route) return "";
  const parts = ["embed=1"];
  if (group) parts.push("group=" + group);
  if (block) parts.push("block=" + block);
  parts.push("theme=" + (theme === "dark" ? "dark" : "light"));
  parts.push("locale=" + (String(locale || "zh-CN").startsWith("zh") ? "zh-CN" : "en-US"));
  return playgroundDir + "#" + pagePathFor(route) + "?" + parts.join("&");
}

/** Full demo page (no embed): open in a new window and keep theme/locale/group/block. */
export function buildFullUrl({ route, group, block, theme, locale }) {
  if (!route) return playgroundEntry;
  const parts = [];
  if (group) parts.push("group=" + group);
  if (block) parts.push("block=" + block);
  parts.push("theme=" + (theme === "dark" ? "dark" : "light"));
  parts.push("locale=" + (String(locale || "zh-CN").startsWith("zh") ? "zh-CN" : "en-US"));
  parts.push("frame=1");
  return playgroundEntry + "#" + pagePathFor(route) + "?" + parts.join("&");
}

export function usePreviewThemeLocale(isDark, lang) {
  const theme = computed(() => (isDark.value ? "dark" : "light"));
  const locale = computed(() =>
    String(lang.value || "zh-CN").startsWith("zh") ? "zh-CN" : "en-US",
  );
  return { theme, locale };
}
