<script setup>
// 语言胶囊：只显示「目标语言」（中文站显示 EN，英文站显示 中文），点击切换到等价页面。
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

// Target language of the pill: from zh we go to EN, from en we go to 中文.
const targetLabel = computed(() => (isEn.value ? "中文" : "EN"));
const targetHref = computed(() => (isEn.value ? zhHref.value : enHref.value));
const targetAria = computed(() => (isEn.value ? "简体中文" : "English"));
</script>

<template>
  <a
    class="kt-lang-switch"
    :href="targetHref"
    :aria-label="targetAria"
    rel="alternate"
    :hreflang="isEn ? 'zh-CN' : 'en'"
    >{{ targetLabel }}</a
  >
</template>
