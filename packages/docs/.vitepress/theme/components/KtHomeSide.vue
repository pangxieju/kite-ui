<script setup>
// Home right rail component list card (Vant home ~x1048 w372 white card).
// Lists every documented component grouped by category, linking to its page.
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import { KITE_COMPONENTS, KITE_CATEGORIES } from "../../component-data.mjs";

const { lang } = useData();
const isEn = computed(() => String(lang.value || "zh").startsWith("en"));
const prefix = computed(() => (isEn.value ? "/en" : ""));
const groups = computed(() =>
  KITE_CATEGORIES.filter((c) => c.key !== "form" && c.key !== "business").map((cat) => ({
    key: cat.key,
    title: isEn.value ? cat.titleEn : cat.title,
    items: KITE_COMPONENTS.filter((c) => c.category === cat.key).map((c) => ({
      id: c.id,
      label: isEn.value ? c.name : `${c.name} ${c.zh}`,
    })),
  })),
);
</script>

<template>
  <aside class="kt-home-side" :aria-label="isEn ? 'Components' : '组件'">
    <div class="kt-home-side__card">
      <div class="kt-home-side__title">{{ isEn ? "Components" : "组件" }}</div>
      <div v-for="g in groups" :key="g.key" class="kt-home-side__group">
        <div class="kt-home-side__group-title">{{ g.title }}</div>
        <a
          v-for="it in g.items"
          :key="it.id"
          class="kt-home-side__item"
          :href="withBase(prefix + '/components/' + it.id)"
          >{{ it.label }}</a
        >
      </div>
    </div>
  </aside>
</template>
