<script setup>
import DefaultTheme from "vitepress/theme";
import KtPreviewDock from "./components/KtPreviewDock.vue";
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-after>
      <KtPreviewDock />
    </template>
  </DefaultTheme.Layout>
</template>
