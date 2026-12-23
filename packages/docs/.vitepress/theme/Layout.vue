<script setup>
import { onMounted, onUnmounted, watch, nextTick, computed } from "vue";
import { useRoute, useData } from "vitepress";
import DefaultTheme from "vitepress/theme";
import KtPreviewDock from "./components/KtPreviewDock.vue";
import KtNavSubtitle from "./components/KtNavSubtitle.vue";
import KtLangSwitch from "./components/KtLangSwitch.vue";
import KtVersionPill from "./components/KtVersionPill.vue";
import KtHomeSide from "./components/KtHomeSide.vue";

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
const { frontmatter } = useData();
// Home is rendered with the doc layout (real 220px sidebar + .vp-doc typography)
// and flagged with pageClass kt-home-doc; it also gets a right-side component card.
const isHome = computed(() => frontmatter.value.pageClass === "kt-home-doc");
onMounted(() => nextTick(wrapTables));
watch(
  () => route.path,
  () => nextTick(wrapTables),
);

// P0 docs sidebar fix: VitePress routes the nav-bar hamburger to the mobile
// nav-screen, which is `display:none` at >=768px. In the 768-959px gap the
// sidebar collapses to a 320px drawer, so the hamburger was hidden by default
// and, if shown, did nothing while locking body scroll. Route hamburger clicks
// in that gap to the real sidebar drawer toggle (same action the local-nav
// "Menu" button performs). Below 768px the default nav-screen is left intact.
const HAMBURGER_GAP = "(min-width: 768px) and (max-width: 959px)";
function onHamburgerClickCapture(e) {
  if (typeof window === "undefined" || !window.matchMedia(HAMBURGER_GAP).matches) return;
  const el = e.target instanceof Element ? e.target.closest(".VPNavBarHamburger") : null;
  if (!el) return;
  // Block VitePress's own handler (toggles the >=768px-hidden nav-screen and
  // locks body scroll) so we can drive the sidebar drawer instead.
  e.preventDefault();
  e.stopPropagation();
  const sidebar = document.querySelector(".VPSidebar");
  if (sidebar && sidebar.classList.contains("open")) {
    document.querySelector(".VPBackdrop")?.click();
  } else {
    document.querySelector(".VPLocalNav button.menu")?.click();
  }
}
onMounted(() => {
  document.addEventListener("click", onHamburgerClickCapture, true);
});
onUnmounted(() => {
  document.removeEventListener("click", onHamburgerClickCapture, true);
});
</script>

<template>
  <DefaultTheme.Layout>
    <template #layout-top><KtHomeSide v-if="isHome" /></template>
    <template #nav-bar-title-after><KtNavSubtitle /></template>
    <template #nav-bar-content-after><KtVersionPill /><KtLangSwitch /></template>
    <template #doc-after><KtPreviewDock /></template>
  </DefaultTheme.Layout>
</template>
