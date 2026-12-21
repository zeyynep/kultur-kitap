<script setup lang="ts">
/**
 * Kitap kapağı. Referanstaki gibi sabit yükseklikli bir alanın içinde kapak oranı bozulmadan ALTA hizalanır.
 * width/height verilerek yerleşim kayması (CLS) önlenir.
 */
import type { CoverShape } from '~/types'

const props = withDefaults(defineProps<{ src: string; alt: string; shape?: CoverShape; eager?: boolean; boxHeight?: string }>(), {
  shape: 'portrait',
  eager: false,
  boxHeight: '200px'
})
const dims = computed(() => (props.shape === 'square' ? { w: 300, h: 300 } : props.shape === 'landscape' ? { w: 360, h: 270 } : { w: 250, h: 400 }))
const failed = ref(false)
</script>

<template>
  <span class="cover" :style="{ height: boxHeight }">
    <img
      v-if="!failed"
      :src="src"
      :alt="alt"
      :width="dims.w"
      :height="dims.h"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="cover__img"
      @error="failed = true"
    >
    <span v-else class="cover__fallback" role="img" :aria-label="alt"><BaseIcon name="book" :size="34" /></span>
  </span>
</template>

<style scoped>
.cover { display: flex; align-items: flex-end; justify-content: center; width: 100%; }
.cover__img { max-height: 100%; width: auto; max-width: 100%; height: auto; object-fit: contain; box-shadow: 0 2px 6px rgb(0 0 0 / 18%); }
.cover__fallback { width: 70%; height: 90%; display: grid; place-items: center; background: var(--grey-bg); color: #aaa; }
</style>
