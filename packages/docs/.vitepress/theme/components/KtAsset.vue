<script setup>
// Resolves a public asset path with the site base (VitePress `withBase`), so /logo/* works
// both locally and on GitHub Pages under /kite-ui/.
import { withBase } from "vitepress";

const props = defineProps({
  path: { type: String, required: true },
  alt: { type: String, default: "" },
  label: { type: String, default: "" },
  mode: { type: String, default: "img" }, // img | link
  height: { type: Number, default: 0 },
  download: { type: Boolean, default: false },
});

const href = withBase(props.path);
</script>

<template>
  <a v-if="mode === 'link'" :href="href" :download="download ? '' : undefined" rel="noopener">
    {{ label || path }}
  </a>
  <img v-else :src="href" :alt="alt" :style="height ? { height: height + 'px' } : undefined" />
</template>
