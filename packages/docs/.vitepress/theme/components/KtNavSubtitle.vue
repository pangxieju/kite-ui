<script setup>
// 顶栏副标题（规范 §4）：中文「uni-app X 组件库」/ 英文「Component library for uni-app X」，<768 隐藏。
import { computed } from "vue";
import { useData } from "vitepress";

const { lang } = useData();
const isEn = computed(() => String(lang.value || "zh-CN").startsWith("en"));
</script>

<template>
  <span class="kt-nav-subtitle">{{
    isEn ? "Component library for uni-app X" : "uni-app X 组件库"
  }}</span>
</template>
