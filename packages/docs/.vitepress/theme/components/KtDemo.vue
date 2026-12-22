<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useData } from "vitepress";
import {
  buildFullUrl,
  probePlayground,
  previewReady,
  setPreviewTarget,
  openPreview,
} from "../composables/preview.js";

const props = defineProps({
  /** Demo title shown in the card head, e.g. 基础用法 / Basic usage */
  title: { type: String, required: true },
  /** One-line description (optional; the page also renders it above the card) */
  desc: { type: String, default: "" },
  /** Demo page route name, e.g. button / layout (packages/demo/pages) */
  route: { type: String, default: "" },
  /** Component group inside a merged demo page, e.g. text / divider (playground `group` param) */
  group: { type: String, default: "" },
  /** demo-block id inside that page, used for ?block=<id> */
  block: { type: String, default: "" },
  /** Whether the code block is expanded by default on desktop */
  code: { type: Boolean, default: true },
});

const { isDark, lang, page } = useData();

const narrow = ref(false);
const open = ref(true);

const theme = computed(() => (isDark.value ? "dark" : "light"));
const locale = computed(() => (String(lang.value || "zh-CN").startsWith("zh") ? "zh-CN" : "en-US"));
const isEn = computed(() => String(lang.value || "zh-CN").startsWith("en"));

const pageRoute = computed(() => props.route || String(page.value.frontmatter?.demoRoute || ""));
const pageGroup = computed(() => props.group || String(page.value.frontmatter?.demoGroup || ""));

const fullUrl = computed(() =>
  buildFullUrl({
    route: pageRoute.value,
    group: pageGroup.value,
    block: props.block,
    theme: theme.value,
    locale: locale.value,
  }),
);

function syncWidth() {
  if (typeof window !== "undefined") {
    narrow.value = window.innerWidth < 1280;
    if (narrow.value) open.value = false;
  }
}

function previewThis() {
  if (!pageRoute.value) return;
  setPreviewTarget({
    route: pageRoute.value,
    group: pageGroup.value,
    block: props.block,
    componentId: pageGroup.value,
  });
  if (narrow.value) openPreview();
}

onMounted(() => {
  syncWidth();
  if (typeof window !== "undefined") window.addEventListener("resize", syncWidth);
  probePlayground();
});

watch(
  () => props.block,
  () => {},
);
</script>

<template>
  <div class="kite-demo">
    <div class="kite-demo__head">
      <div class="kite-demo__titles">
        <div class="kite-demo__title">{{ title }}</div>
        <div v-if="desc" class="kite-demo__desc">{{ desc }}</div>
      </div>
      <div class="kite-demo__ops">
        <button
          v-if="pageRoute"
          class="kite-demo__op"
          type="button"
          :aria-label="isEn ? 'Preview in phone frame' : '手机预览'"
          @click="previewThis"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
            <path d="M10.5 18.5h3" />
          </svg>
          <span>{{ isEn ? "Preview" : "手机预览" }}</span>
        </button>
        <a
          v-if="previewReady && pageRoute"
          class="kite-demo__op kite-demo__op--icon"
          :href="fullUrl"
          target="_blank"
          rel="noopener"
          :aria-label="isEn ? 'Open demo in a new window' : '新窗口打开'"
          :title="isEn ? 'Open demo in a new window' : '新窗口打开'"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <path d="M14 4h6v6" />
            <path d="M20 4 11 13" />
            <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
          </svg>
        </a>
      </div>
    </div>

    <div v-show="open" class="kite-demo__code" :aria-label="isEn ? 'Code example' : '代码示例'">
      <slot></slot>
    </div>
    <button class="kite-demo__toggle" type="button" @click="open = !open">
      {{ open ? (isEn ? "Hide code" : "收起代码") : isEn ? "Show code" : "查看代码" }}
    </button>
  </div>
</template>
