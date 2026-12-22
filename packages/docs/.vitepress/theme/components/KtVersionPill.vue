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
  <a class="kt-nav-version" :href="href">v{{ version }}</a>
</template>
