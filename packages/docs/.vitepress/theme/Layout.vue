<script setup>
import { onMounted, watch, nextTick } from "vue";
import { useRoute } from "vitepress";
import DefaultTheme from "vitepress/theme";
import KtPreviewDock from "./components/KtPreviewDock.vue";
import KtNavSubtitle from "./components/KtNavSubtitle.vue";
import KtLangSwitch from "./components/KtLangSwitch.vue";
import KtVersionPill from "./components/KtVersionPill.vue";

// Wrap every rendered markdown table in a scroll container (.kt-table-wrap) so
// narrow viewports scroll inside the table instead of overflowing the page (P0-2)
// and desktop tables get the §6 rounded wrapper (P2).
function wrapTables() {
  if (typeof document === "undefined") return;
  document.querySelectorAll(".vp-doc table").forEach((table) => {
    const parent = table.parentElement;
    if (parent && parent.classList.contains("kt-table-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "kt-table-wrap";
    parent.insertBefore(wrap, table);
    wrap.appendChild(table);
  });
}

const route = useRoute();
onMounted(() => nextTick(wrapTables));
watch(
  () => route.path,
  () => nextTick(wrapTables),
);
</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-bar-title-after><KtNavSubtitle /></template>
    <template #nav-bar-content-after><KtVersionPill /><KtLangSwitch /></template>
    <template #doc-after><KtPreviewDock /></template>
  </DefaultTheme.Layout>
</template>
