<script setup>
// Home intro card (Vant-style first card): logo 120x120 + name + subtitle +
// tagline + action buttons. Reads the page `hero` frontmatter so zh/en stay in
// sync from the markdown frontmatter.
import { computed } from "vue";
import { useData, withBase } from "vitepress";

const { frontmatter, lang } = useData();
const hero = computed(() => frontmatter.value.hero || {});
const logoSrc = computed(() =>
  withBase((hero.value.image && hero.value.image.src) || "/logo/logo-mark.svg"),
);
const actions = computed(() => hero.value.actions || []);
const isEn = computed(() => String(lang.value || "zh").startsWith("en"));
</script>

<template>
  <div class="kt-home-intro">
    <img
      class="kt-home-intro__logo"
      :src="logoSrc"
      :alt="isEn ? 'Kite UI logo' : 'Kite UI logo'"
      width="120"
      height="120"
    />
    <div class="kt-home-intro__heading">
      <span v-if="hero.name" class="kt-home-intro__name">{{ hero.name }}</span>
      <span v-if="hero.text" class="kt-home-intro__text">{{ hero.text }}</span>
    </div>
    <p v-if="hero.tagline" class="kt-home-intro__tagline">{{ hero.tagline }}</p>
    <div v-if="actions.length" class="kt-home-intro__actions">
      <a
        v-for="a in actions"
        :key="a.link"
        :href="withBase(a.link)"
        class="kt-home-intro__btn"
        :class="'kt-home-intro__btn--' + (a.theme || 'alt')"
        >{{ a.text }}</a
      >
    </div>
  </div>
</template>
