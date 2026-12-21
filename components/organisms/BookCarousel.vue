<script setup lang="ts">
/**
 * Yatay kaydırmalı kitap slider'ı — referanstaki gibi kenarlarda büyük "❬ ❭" okları.
 * CSS scroll-snap kullanılır (dokunmatikte kaydırılabilir, klavyeyle oklar çalışır).
 */
import type { BookSummary } from '~/types'

const props = defineProps<{ books: BookSummary[]; label: string; cardWidth?: number; ranked?: boolean }>()
const slideStyle = computed(() => (props.cardWidth ? { width: `${props.cardWidth}px` } : undefined))
const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)

function update() {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft <= 4
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
}
function scrollBy(dir: 1 | -1) {
  const el = track.value
  if (!el) return
  el.scrollBy({ left: dir * Math.max(el.clientWidth - 120, 160), behavior: 'smooth' })
}
onMounted(() => {
  update()
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => window.removeEventListener('resize', update))
</script>

<template>
  <div class="bc" :class="{ 'bc--ranked': ranked }" role="region" :aria-label="label">
    <button type="button" class="bc__arrow bc__arrow--prev" :disabled="atStart" aria-label="Önceki kitaplar" @click="scrollBy(-1)">❬</button>
    <div ref="track" class="bc__track" tabindex="0" @scroll.passive="update">
      <div v-for="(b, i) in books" :key="b.id" class="bc__slide" :style="slideStyle">
        <span v-if="ranked" class="bc__rank">#{{ i + 1 }}</span>
        <BookCard :book="b" :eager="i < 4" />
      </div>
    </div>
    <button type="button" class="bc__arrow bc__arrow--next" :disabled="atEnd" aria-label="Sonraki kitaplar" @click="scrollBy(1)">❭</button>
  </div>
</template>

<style scoped>
.bc { position: relative; --bc-card: clamp(130px, 8.1vw, 158px); }
.bc__track { display: flex; gap: 20px; margin: 0 -6px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 6px 6px 22px; scrollbar-width: none; }
.bc__track::-webkit-scrollbar { display: none; }
.bc__slide { position: relative; flex: 0 0 auto; width: var(--bc-card); scroll-snap-align: start; }
.bc__rank { position: absolute; left: 0; top: 0; z-index: 2; width: 34px; height: 34px; border-radius: 50%; background: var(--navy-700); color: #fff; font-weight: 700; font-size: 13px; display: grid; place-items: center; box-shadow: 0 2px 6px rgb(0 0 0 / 25%); }
.bc--ranked .bc__track { padding-top: 12px; padding-left: 12px; }
.bc__arrow { position: absolute; top: 34%; z-index: 3; border: 0; background: transparent; font-size: 44px; line-height: 1; color: #111; padding: 0 2px; text-shadow: 0 0 4px #fff; }
.bc__arrow:disabled { opacity: 0.15; cursor: default; }
.bc__arrow--prev { left: -8px; }
.bc__arrow--next { right: -8px; }
@media (max-width: 560px) { .bc__arrow { display: none; } .bc__track { gap: 12px; } }
</style>
