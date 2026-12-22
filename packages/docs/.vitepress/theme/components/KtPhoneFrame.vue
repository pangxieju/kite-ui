<script setup>
// 手机壳：375×812 逻辑视口 + 模拟状态栏（44px）+ Home 指示条（34px），iframe 视口 375×734。
// 尺寸全部走 --kt-doc-* 变量（见 custom.css §11），改一处生效。
import { computed } from "vue";

const props = defineProps({
  src: { type: String, default: "" },
  title: { type: String, default: "Kite UI mobile preview" },
  loading: { type: Boolean, default: false },
  failed: { type: Boolean, default: false },
  published: { type: Boolean, default: true },
  comingSoon: { type: String, default: "预览即将开放" },
  note: { type: String, default: "" },
  scale: { type: Number, default: 1 },
});

const emit = defineEmits(["load", "error"]);

const showFrame = computed(() => props.published && !props.failed);
</script>

<template>
  <div
    class="kt-phone"
    :style="
      scale < 1 ? { transform: 'scale(' + scale + ')', transformOrigin: 'top left' } : undefined
    "
  >
    <div class="kt-phone__shell">
      <div class="kt-phone__screen">
        <div class="kt-phone__status">
          <span class="kt-phone__time">9:41</span>
          <span class="kt-phone__island"></span>
          <span class="kt-phone__icons" aria-hidden="true">
            <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
              <rect x="0" y="3" width="3" height="9" rx="1" />
              <rect x="4.5" y="2" width="3" height="10" rx="1" />
              <rect x="9" y="1" width="3" height="11" rx="1" />
              <rect x="13.5" y="0" width="3" height="12" rx="1" opacity="0.4" />
            </svg>
          </span>
        </div>

        <div class="kt-phone__viewport">
          <div v-if="loading && showFrame" class="kt-phone__state">预览加载中…</div>
          <iframe
            v-if="showFrame"
            class="kt-phone__frame"
            :src="src"
            :title="title"
            loading="lazy"
            @load="emit('load')"
            @error="emit('error')"
          ></iframe>
          <div v-else class="kt-phone__fallback">
            <div class="kt-phone__fallback-card">
              <svg
                class="kt-phone__fallback-icon"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 15 4.5-4.5 4 4 3-3L21 17" />
                <circle cx="9" cy="9" r="1" />
              </svg>
              <p class="kt-phone__fallback-title">{{ comingSoon }}</p>
              <p v-if="note" class="kt-phone__fallback-desc">{{ note }}</p>
            </div>
          </div>
        </div>

        <div class="kt-phone__home"><span class="kt-phone__home-bar"></span></div>
      </div>
    </div>
  </div>
</template>
