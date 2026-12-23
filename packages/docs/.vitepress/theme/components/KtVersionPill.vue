<script setup>
// Version pill (Vant docs top bar): height 32, radius 20, bg #f7f8fa, links to changelog.
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import compPkg from "../../../../components/package.json";

const { lang } = useData();
const version = compPkg.version;
const isEn = computed(() => String(lang.value || "zh-CN").startsWith("en"));
const href = computed(() => withBase((isEn.value ? "/en" : "") + "/changelog"));
</script>

<template>
  <a class="kt-nav-version" :href="href" :aria-label="isEn ? 'View changelog' : '查看更新日志'">
    <span class="kt-nav-version__text">v{{ version }}</span>
    <svg
      class="kt-nav-version__caret"
      viewBox="0 0 12 12"
      width="10"
      height="10"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        fill="none"
        stroke="currentColor"
        stroke-width="1.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </a>
</template>
