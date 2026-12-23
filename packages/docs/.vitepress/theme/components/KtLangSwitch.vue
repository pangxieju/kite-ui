<script setup>
// 语言切换分段控件（规范 §4）：「中 / EN」，当前项主色浅底高亮；切换到等价页面。
import { computed } from "vue";
import { useData, withBase } from "vitepress";

const { page } = useData();

function stripMd(p) {
  return String(p || "")
    .replace(/\.md$/, "")
    .replace(/(^|\/)index$/, "$1");
}

const isEn = computed(() => String(page.value.relativePath || "").startsWith("en/"));
const zhRel = computed(() => {
  const rel = String(page.value.relativePath || "index.md");
  const withoutEn = rel.startsWith("en/") ? rel.slice(3) : rel;
  let p = stripMd(withoutEn);
  if (p === "" || p === "index") p = "";
  return p;
});
const zhHref = computed(() => withBase("/" + (zhRel.value ? zhRel.value : "")));
const enHref = computed(() => withBase("/en/" + (zhRel.value ? zhRel.value : "")));
</script>

<template>
  <div class="kt-lang-switch" role="group" aria-label="Language">
    <a
      class="kt-lang-switch__item"
      :class="{ 'is-active': !isEn }"
      :href="zhHref"
      aria-label="简体中文"
      >中</a
    >
    <span class="kt-lang-switch__sep" aria-hidden="true">/</span>
    <a
      class="kt-lang-switch__item"
      :class="{ 'is-active': isEn }"
      :href="enHref"
      aria-label="English"
      >EN</a
    >
  </div>
</template>
