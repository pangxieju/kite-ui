<script setup>
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import { KITE_COMPONENTS } from "../../component-data.mjs";
import { COMPONENT_EN } from "../../i18n-en.mjs";

const props = defineProps({
  category: { type: String, default: "" },
});

const { lang } = useData();
const isEn = computed(() => String(lang.value || "zh-CN").startsWith("en"));

const list = computed(() =>
  props.category ? KITE_COMPONENTS.filter((c) => c.category === props.category) : KITE_COMPONENTS,
);

function summaryOf(c) {
  if (isEn.value) return (COMPONENT_EN[c.id] && COMPONENT_EN[c.id].summary) || c.summary;
  return c.summary;
}
</script>

<template>
  <div class="kt-comp-grid">
    <a
      v-for="c in list"
      :key="c.id"
      class="kt-comp-card"
      :href="withBase((isEn ? '/en/components/' : '/components/') + c.id)"
    >
      <div class="kt-comp-card__head">
        <span class="kt-comp-card__name">{{ c.name }}</span>
        <span v-if="!isEn" class="kt-comp-card__zh">{{ c.zh }}</span>
      </div>
      <div class="kt-comp-card__tags">
        <code v-for="t in c.tags" :key="t">{{ t }}</code>
      </div>
      <div class="kt-comp-card__desc">{{ summaryOf(c) }}</div>
      <div class="kt-comp-card__status">
        {{ isEn ? "Implemented, pending device acceptance" : "代码已实现，待真机验收" }}
      </div>
    </a>
  </div>
</template>
