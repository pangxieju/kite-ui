<script setup>
import { computed } from "vue";
import { withBase } from "vitepress";
import { KITE_COMPONENTS } from "../../component-data.mjs";

const props = defineProps({
  category: { type: String, default: "" },
});

const list = computed(() =>
  props.category ? KITE_COMPONENTS.filter((c) => c.category === props.category) : KITE_COMPONENTS,
);
</script>

<template>
  <div class="kt-comp-grid">
    <a v-for="c in list" :key="c.id" class="kt-comp-card" :href="withBase('/components/' + c.id)">
      <div class="kt-comp-card__head">
        <span class="kt-comp-card__name">{{ c.name }}</span>
        <span class="kt-comp-card__zh">{{ c.zh }}</span>
      </div>
      <div class="kt-comp-card__tags">
        <code v-for="t in c.tags" :key="t">{{ t }}</code>
      </div>
      <div class="kt-comp-card__desc">{{ c.summary }}</div>
      <div class="kt-comp-card__status">代码已实现，待真机验收</div>
    </a>
  </div>
</template>
