<script setup>
// 组件页手机模拟器（≥1280 右侧常驻 sticky；<1280 页头入口 + 弹层/底部抽屉）。
// 尺寸与同步契约见 docs/design/docs-site-visual-spec-v2.md §8 与架构文档 §2.2。
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useData } from "vitepress";
import KtPhoneFrame from "./KtPhoneFrame.vue";
import { UI } from "../../locales.mjs";
import { KITE_DEMOS } from "../../demo-data.mjs";
import { DEMO_EN } from "../../i18n-en.mjs";
import {
  buildFullUrl,
  buildPreviewUrl,
  closePreview,
  openPreview,
  previewProbed,
  previewReady,
  previewState,
  probePlayground,
  setPreviewTarget,
} from "../composables/preview.js";

const { page, isDark, lang } = useData();

const isEn = computed(() => String(lang.value || "zh-CN").startsWith("en"));
const ui = computed(() => (isEn.value ? UI.en : UI.root));

const theme = computed(() => (isDark.value ? "dark" : "light"));
const locale = computed(() => (isEn.value ? "en-US" : "zh-CN"));

const route = computed(() => {
  const r = String(page.value.frontmatter?.demoRoute || "");
  return r === "undefined" || r === "null" ? "" : r;
});
const group = computed(() => {
  const g = String(page.value.frontmatter?.demoGroup || "");
  return g === "undefined" || g === "null" ? "" : g;
});
const componentName = computed(() => {
  const title = page.value.title || "";
  return title.split(" ")[0] || group.value;
});

const componentId = computed(() => group.value || route.value);
const demos = computed(() => {
  const set = KITE_DEMOS[componentId.value];
  const list = set && Array.isArray(set.demos) ? set.demos : [];
  return list.map((d) => {
    const en = DEMO_EN[componentId.value + "." + d.block];
    return { ...d, displayTitle: isEn.value && en && en.title ? en.title : d.title };
  });
});

// Dock internal view (Vant parity): "index" = demo index list that drills into
// each demo; "demo" = the phone frame rendering the selected demo.
const view = ref("index");
const activeDemo = computed(() => demos.value.find((d) => d.block === previewState.block) || null);
const activeTitle = computed(() =>
  activeDemo.value ? activeDemo.value.displayTitle : componentName.value,
);

function openDemo(demo) {
  setPreviewTarget({
    route: route.value,
    group: group.value,
    block: demo.block,
    componentId: componentId.value,
    componentName: componentName.value,
  });
  view.value = "demo";
  beginLoad();
}

function backToIndex() {
  view.value = "index";
}

// Index view also shows a back arrow (Vant parity): it returns to the previous
// page; the demo view's arrow returns to the demo index list.
const backLabel = computed(() => {
  if (view.value === "demo") return isEn.value ? "Back to demo list" : "返回示例列表";
  return isEn.value ? "Back" : "返回";
});

function goBack() {
  if (view.value === "demo") {
    backToIndex();
    return;
  }
  if (typeof window !== "undefined" && window.history.length > 1) window.history.back();
}

const hasDemo = computed(() => route.value !== "");

const src = computed(() =>
  buildPreviewUrl({
    route: route.value,
    group: group.value,
    block: previewState.block,
    theme: theme.value,
    locale: locale.value,
  }),
);

const fullUrl = computed(() =>
  buildFullUrl({
    route: route.value,
    group: group.value,
    block: previewState.block,
    theme: theme.value,
    locale: locale.value,
  }),
);

const wide = ref(true);
const scale = ref(1);
const loading = ref(false);
const failed = ref(false);
const frameKey = ref(0);
let timer = null;

function clearTimer() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
}

function beginLoad() {
  if (!previewReady.value) return;
  loading.value = true;
  failed.value = false;
  frameKey.value += 1;
  clearTimer();
  timer = setTimeout(() => {
    if (loading.value) {
      loading.value = false;
      failed.value = true;
    }
  }, 8000);
}

function onFrameLoad() {
  loading.value = false;
  clearTimer();
}

function onFrameError() {
  loading.value = false;
  failed.value = true;
  clearTimer();
}

function syncWidth() {
  if (typeof window === "undefined") return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  // Dock only at >=1440 (P0-1: 1280-1439 must not overlap the content column).
  wide.value = w >= 1440;
  scale.value = Math.max(0.4, Math.min(1, (w - 32) / 360, (h * 0.9 - 64) / 640));
}

function onKeydown(e) {
  if (e.key === "Escape") closePreview();
}

onMounted(() => {
  syncWidth();
  if (typeof window !== "undefined") {
    window.addEventListener("resize", syncWidth);
    window.addEventListener("keydown", onKeydown);
  }
  probePlayground();
  if (hasDemo.value) {
    setPreviewTarget({
      route: route.value,
      group: group.value,
      block: "",
      componentId: group.value,
      componentName: componentName.value,
    });
  }
});

onUnmounted(() => {
  if (typeof window !== "undefined") {
    window.removeEventListener("resize", syncWidth);
    window.removeEventListener("keydown", onKeydown);
  }
  clearTimer();
});

// 组件页切换：重置到该组件默认 demo 并重新探测（SPA 路由复用同一实例）。
watch(
  () => page.value.relativePath,
  () => {
    closePreview();
    view.value = "index";
    setPreviewTarget({
      route: route.value,
      group: group.value,
      block: "",
      componentId: componentId.value,
      componentName: componentName.value,
    });
  },
);

// When a demo card's "手机预览" button sets a block, jump straight to the phone view.
watch(
  () => previewState.block,
  (block) => {
    if (block) view.value = "demo";
  },
);

watch([src, theme, locale], () => {
  if (hasDemo.value && previewReady.value) beginLoad();
});

watch(previewState, () => {
  if (hasDemo.value && previewReady.value && previewProbed.value) beginLoad();
});
</script>

<template>
  <template v-if="hasDemo">
    <!-- ≥1440：右侧常驻手机模拟器（Vant 结构：内部 header / 返回 / demo 索引） -->
    <aside v-if="wide" class="kt-dock" aria-label="Mobile preview">
      <div class="kt-dock__card">
        <div class="kt-dock__card-head">
          <button
            class="kt-dock__back"
            type="button"
            :aria-label="backLabel"
            :title="backLabel"
            @click="goBack"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              aria-hidden="true"
            >
              <path d="M15 18 9 12l6-6" />
            </svg>
          </button>
          <span class="kt-dock__card-title">{{
            view === "demo" ? activeTitle : componentName
          }}</span>
          <div v-if="view === 'demo'" class="kt-dock__ops">
            <button
              class="kt-dock__op"
              type="button"
              :aria-label="isEn ? 'Reload preview' : '刷新预览'"
              :title="isEn ? 'Reload preview' : '刷新预览'"
              @click="beginLoad"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                aria-hidden="true"
              >
                <path d="M20 11a8 8 0 1 0-2.3 5.7" />
                <path d="M20 4v7h-7" />
              </svg>
            </button>
            <a
              v-if="previewReady"
              class="kt-dock__op"
              :href="fullUrl"
              target="_blank"
              rel="noopener"
              :aria-label="ui.preview.open"
              :title="ui.preview.open"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                aria-hidden="true"
              >
                <path d="M14 4h6v6" />
                <path d="M20 4 11 13" />
                <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
              </svg>
            </a>
          </div>
        </div>

        <nav
          v-if="view === 'index'"
          class="kt-dock__index"
          :aria-label="isEn ? 'Demo list' : '示例列表'"
        >
          <button
            v-for="demo in demos"
            :key="demo.block"
            class="kt-dock__index-item"
            type="button"
            @click="openDemo(demo)"
          >
            <span class="kt-dock__index-label">{{ demo.displayTitle }}</span>
            <svg
              class="kt-dock__index-arrow"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              aria-hidden="true"
            >
              <path d="m9 6 6 6-6 6" />
            </svg>
          </button>
          <p v-if="demos.length === 0" class="kt-dock__index-empty">
            {{ isEn ? "No demos for this component" : "该组件暂无示例" }}
          </p>
        </nav>

        <div v-else class="kt-dock__demo">
          <KtPhoneFrame
            :key="frameKey"
            :src="src"
            :title="componentName + ' ' + ui.preview.title"
            :loading="loading"
            :failed="failed"
            :published="previewReady"
            :coming-soon="ui.preview.comingSoon"
            :note="
              isEn
                ? 'H5 demo not published yet; App / iOS / HarmonyOS / WeChat Mini Program are verified on device.'
                : 'H5 演示尚未发布；App / iOS / HarmonyOS / 微信小程序以真机验收为准。'
            "
            @load="onFrameLoad"
            @error="onFrameError"
          />
          <div v-if="!previewReady && previewProbed" class="kt-dock__hint">
            {{ isEn ? "Preview coming soon" : "在线预览即将开放" }}
          </div>
        </div>
      </div>
    </aside>

    <!-- <1280：页头/悬浮入口 + 弹层（768–1279）/ 底部抽屉（<768） -->
    <template v-else>
      <button class="kt-preview-entry" type="button" @click="openPreview">
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          aria-hidden="true"
        >
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M10.5 18.5h3" />
        </svg>
        <span>{{ ui.preview.title }}</span>
      </button>

      <div v-if="previewState.open" class="kt-preview-modal" @click.self="closePreview">
        <div class="kt-preview-modal__panel">
          <div class="kt-preview-modal__head">
            <span class="kt-dock__title">{{ ui.preview.title }}</span>
            <span class="kt-dock__name">{{ componentName }}</span>
            <button
              class="kt-dock__op"
              type="button"
              :aria-label="isEn ? 'Close preview' : '关闭预览'"
              @click="closePreview"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                aria-hidden="true"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div
            class="kt-preview-modal__scale"
            :style="{ width: 395 * scale + 'px', height: 832 * scale + 'px' }"
          >
            <KtPhoneFrame
              :key="frameKey"
              :src="src"
              :title="componentName + ' ' + ui.preview.title"
              :loading="loading"
              :failed="failed"
              :published="previewReady"
              :coming-soon="ui.preview.comingSoon"
              :scale="scale"
              :note="
                isEn
                  ? 'H5 demo not published yet; App / iOS / HarmonyOS / WeChat Mini Program are verified on device.'
                  : 'H5 演示尚未发布；App / iOS / HarmonyOS / 微信小程序以真机验收为准。'
              "
              @load="onFrameLoad"
              @error="onFrameError"
            />
          </div>
          <a
            v-if="previewReady"
            class="kt-preview-modal__link"
            :href="fullUrl"
            target="_blank"
            rel="noopener"
          >
            {{ ui.preview.open }} ↗
          </a>
        </div>
      </div>
    </template>
  </template>
</template>
