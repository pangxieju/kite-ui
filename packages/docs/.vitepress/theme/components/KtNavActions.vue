<script setup>
// Vant-style top-bar right cluster: [3 circular icon buttons] -> [version pill] -> [language pill].
// Replaces the built-in appearance switch + GitHub social link + text language switch.
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import KtVersionPill from "./KtVersionPill.vue";
import KtLangSwitch from "./KtLangSwitch.vue";

const { isDark, lang } = useData();
const isEn = computed(() => String(lang.value || "zh-CN").startsWith("en"));
const logoSrc = withBase("/logo/logo-mark.svg");
const homeHref = computed(() => withBase(isEn.value ? "/en/" : "/"));

function toggleAppearance() {
  isDark.value = !isDark.value;
}
</script>

<template>
  <div class="kt-nav-actions">
    <!-- ① Brand / home entry: local Kite logo mark on a white 30px circle -->
    <a
      class="kt-nav-icon kt-nav-brand"
      :href="homeHref"
      :aria-label="isEn ? 'Kite UI home' : 'Kite UI 首页'"
      title="Kite UI"
    >
      <img :src="logoSrc" alt="Kite UI" width="20" height="20" />
    </a>
    <!-- ② GitHub -->
    <a
      class="kt-nav-icon kt-nav-github"
      href="https://github.com/pangxieju/kite-ui"
      target="_blank"
      rel="noreferrer"
      aria-label="GitHub"
      title="GitHub"
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M12 .5C5.73.5.9 5.34.9 11.6c0 4.9 3.17 9.06 7.57 10.53.55.1.75-.24.75-.53v-2.05c-3.08.67-3.73-1.3-3.73-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.69 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.48-2.46-.28-5.05-1.23-5.05-5.48 0-1.21.43-2.2 1.14-2.98-.12-.28-.5-1.41.1-2.94 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.6 1.53.22 2.66.11 2.94.71.78 1.14 1.77 1.14 2.98 0 4.26-2.6 5.2-5.07 5.47.4.34.75 1.02.75 2.06v3.05c0 .29.2.64.76.53a11.1 11.1 0 0 0 7.56-10.53C23.1 5.34 18.27.5 12 .5z"
        />
      </svg>
    </a>
    <!-- ③ Dark-mode toggle (replaces the old switch) -->
    <button
      class="kt-nav-icon kt-nav-appearance"
      type="button"
      :aria-pressed="isDark"
      :aria-label="isDark ? '切换到亮色模式' : '切换到暗色模式'"
      :title="isDark ? 'Light / 亮色' : 'Dark / 暗色'"
      @click="toggleAppearance"
    >
      <span class="vpi-moon kt-moon" aria-hidden="true" />
      <span class="vpi-sun kt-sun" aria-hidden="true" />
    </button>
    <KtVersionPill />
    <KtLangSwitch />
  </div>
</template>
