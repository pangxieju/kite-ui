<script setup>
// Home intro card (Vant-style first card): logo 120x120 + name + slogan.
// Vant's intro card has no CTA buttons (P2-1), so none are rendered here.
// Reads the page `hero` frontmatter so zh/en stay in sync.
import { computed } from "vue";
import { useData, withBase } from "vitepress";

const { frontmatter } = useData();
const hero = computed(() => frontmatter.value.hero || {});
const logoSrc = computed(() =>
  withBase((hero.value.image && hero.value.image.src) || "/logo/logo-mark.svg"),
);
</script>

<template>
  <div class="kt-home-intro">
    <img class="kt-home-intro__logo" :src="logoSrc" alt="Kite UI logo" width="120" height="120" />
    <div class="kt-home-intro__heading">
      <span v-if="hero.name" class="kt-home-intro__name">{{ hero.name }}</span>
      <span v-if="hero.text" class="kt-home-intro__text">{{ hero.text }}</span>
    </div>
    <p v-if="hero.tagline" class="kt-home-intro__tagline">{{ hero.tagline }}</p>
  </div>
</template>
