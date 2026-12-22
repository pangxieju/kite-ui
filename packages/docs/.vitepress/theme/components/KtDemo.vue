<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useData } from "vitepress";

const props = defineProps({
  /** Demo title, e.g. 基础用法 (required) */
  title: { type: String, required: true },
  /** One-line description shown under the title */
  desc: { type: String, default: "" },
  /** Demo page route name, e.g. button / cell / layout (see packages/demo/pages) */
  route: { type: String, default: "" },
  /** demo-block id inside that page, used for ?block=<id> */
  block: { type: String, default: "" },
  /** Preview height in px; defaults to 480 (desktop) / 420 (<=1023px) */
  height: { type: Number, default: 0 },
  /** Whether the code block is expanded by default on desktop */
  code: { type: Boolean, default: true },
});

const { isDark, lang } = useData();

const siteBase =
  typeof import.meta !== "undefined" && import.meta.env && import.meta.env.BASE_URL
    ? import.meta.env.BASE_URL
    : "/";
const baseWithSlash = siteBase.endsWith("/") ? siteBase : siteBase + "/";
// Playground (H5 build of packages/demo) is deployed on the same Pages site: {base}playground/index.html
const playgroundEntry = baseWithSlash + "playground/index.html";
// Preview / new-window URLs use the directory form (served as index.html): {base}playground/#/pages/...
const playgroundDir = baseWithSlash + "playground/";

const ready = ref(false);
const probed = ref(false);
const loading = ref(false);
const failed = ref(false);
const frameKey = ref(0);
let timer = null;

const themeParam = computed(() => (isDark.value ? "dark" : "light"));
const localeParam = computed(() =>
  String(lang.value || "zh-CN").startsWith("zh") ? "zh-CN" : "en-US",
);

const pagePath = computed(() => (props.route ? "/pages/" + props.route + "/index" : ""));

const previewSrc = computed(() => {
  if (!pagePath.value) return "";
  const parts = ["embed=1"];
  if (props.block) parts.push("block=" + props.block);
  parts.push("theme=" + themeParam.value);
  parts.push("locale=" + localeParam.value);
  return playgroundDir + "#" + pagePath.value + "?" + parts.join("&");
});

const fullPageUrl = computed(() => {
  if (!pagePath.value) return playgroundEntry;
  return (
    playgroundEntry +
    "#" +
    pagePath.value +
    "?theme=" +
    themeParam.value +
    "&locale=" +
    localeParam.value
  );
});

function clearTimer() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
}

function beginLoad() {
  loading.value = true;
  failed.value = false;
  clearTimer();
  timer = setTimeout(() => {
    if (loading.value) {
      loading.value = false;
      failed.value = true;
    }
  }, 8000);
}

function onFrameLoad(event) {
  loading.value = false;
  clearTimer();
  // Same-origin playground: hide the uni-app page head inside the iframe so the preview
  // does not show a duplicate navigation bar above the component demo.
  try {
    const doc = event && event.target && event.target.contentDocument;
    if (doc) {
      const heads = doc.querySelectorAll("uni-page-head, .uni-page-head");
      for (let i = 0; i < heads.length; i++) {
        const el = heads[i];
        if (el.style) el.style.display = "none";
      }
      // The page element lives outside the demo ConfigProvider wrapper, so its token
      // resolution stays on the light defaults. Push the preview theme's page background
      // and base text color onto the iframe document root.
      const rootEl = doc.documentElement;
      const body = doc.body;
      const dark = themeParam.value === "dark";
      if (rootEl && rootEl.style) {
        rootEl.style.setProperty("--kt-background-2", dark ? "#000000" : "#f7f8fa");
        rootEl.style.setProperty("--kt-background", dark ? "#1c1c1e" : "#ffffff");
        rootEl.style.setProperty("--kt-text-color", dark ? "#f5f5f5" : "#323233");
        rootEl.style.backgroundColor = dark ? "#000000" : "#f7f8fa";
      }
      if (body && body.style) {
        body.style.backgroundColor = dark ? "#000000" : "#f7f8fa";
        body.style.color = dark ? "#f5f5f5" : "#323233";
      }
      const pageBody = doc.querySelector("uni-page-body");
      if (pageBody && pageBody.style) {
        pageBody.style.backgroundColor = dark ? "#000000" : "#f7f8fa";
      }
    }
  } catch (e) {
    /* cross-origin or blocked: ignore */
  }
}

function onFrameError() {
  loading.value = false;
  failed.value = true;
  clearTimer();
}

function reload() {
  frameKey.value += 1;
  beginLoad();
}

// Probe the playground build once; when missing show the placeholder card (never a 404 iframe).
async function probePlayground() {
  try {
    const res = await fetch(playgroundEntry, { method: "HEAD" });
    ready.value = !!res && res.ok;
  } catch (_e) {
    ready.value = false;
  }
  probed.value = true;
  if (ready.value) beginLoad();
}

// Reload the preview when the docs theme / language changes (demo re-inits from query params).
watch([themeParam, localeParam], () => {
  if (ready.value) reload();
});

const narrow = ref(false);
function syncWidth() {
  if (typeof window !== "undefined") narrow.value = window.innerWidth <= 1023;
}

const frameHeight = computed(() => {
  // Before the H5 playground is published show a compact placeholder instead of many tall empty boxes.
  if (!ready.value) return 160;
  if (props.height && props.height > 0) return props.height;
  return narrow.value ? 420 : 480;
});

const codeOpen = ref(true);
function syncCodeDefault() {
  const isDesktop = typeof window === "undefined" ? true : window.innerWidth >= 768;
  codeOpen.value = props.code && isDesktop;
}

onMounted(() => {
  syncWidth();
  syncCodeDefault();
  if (typeof window !== "undefined") window.addEventListener("resize", syncWidth);
  probePlayground();
});

onUnmounted(() => {
  if (typeof window !== "undefined") window.removeEventListener("resize", syncWidth);
  clearTimer();
});

const frameTitle = computed(() => (props.title ? props.title + " 在线预览" : "Kite UI 在线预览"));
</script>

<template>
  <div class="kite-demo">
    <div class="kite-demo__head">
      <div class="kite-demo__titles">
        <div class="kite-demo__title">{{ title }}</div>
        <div v-if="desc" class="kite-demo__desc">{{ desc }}</div>
      </div>
      <a v-if="ready" class="kite-demo__open" :href="fullPageUrl" target="_blank" rel="noopener"
        >新窗口打开 ↗</a
      >
    </div>

    <div
      class="kite-demo__preview"
      :class="[!ready ? 'kite-demo__preview--compact' : '']"
      :style="{ height: frameHeight + 'px' }"
    >
      <template v-if="ready && !failed">
        <div v-if="loading" class="kite-demo__state">预览加载中…</div>
        <iframe
          :key="frameKey"
          class="kite-demo__frame"
          :src="previewSrc"
          :title="frameTitle"
          loading="lazy"
          @load="onFrameLoad"
          @error="onFrameError"
        ></iframe>
      </template>
      <div v-else-if="!probed" class="kite-demo__state">预览加载中…</div>
      <div v-else class="kite-demo__fallback">
        <p class="kite-demo__fallback-title">
          {{ ready ? "在线预览加载失败" : "在线预览即将开放（H5 演示尚未发布）" }}
        </p>
        <p class="kite-demo__fallback-desc">在线预览为 H5 端演示，其余端以真机验收为准。</p>
        <a v-if="ready" class="kite-demo__open" :href="fullPageUrl" target="_blank" rel="noopener"
          >新窗口打开在线预览 ↗</a
        >
      </div>
    </div>

    <div class="kite-demo__code-bar">
      <button class="kite-demo__code-toggle" type="button" @click="codeOpen = !codeOpen">
        {{ codeOpen ? "收起代码" : "查看代码" }}
      </button>
    </div>
    <div v-show="codeOpen" class="kite-demo__code">
      <slot></slot>
    </div>
  </div>
</template>
