<script setup lang="ts">
/** Kalp ikonu + "Okuma Listeme Ekle - [sayı] Kişi" (referanstaki fiyat kutusu altındaki alan) */
import type { BookSummary } from '~/types'

const props = defineProps<{ book: BookSummary; count: number }>()
const { toggle, busy, has } = useReadingList()
const current = ref(props.count)
watch(() => props.count, (v) => {
  current.value = v
})
const inList = computed(() => has(props.book.id))
async function onClick() {
  const c = await toggle(props.book)
  if (c !== null) current.value = c
}
</script>

<template>
  <button type="button" class="rl" :class="{ 'is-on': inList }" :disabled="busy" :aria-pressed="inList" @click="onClick">
    <BaseIcon :name="inList ? 'heart-filled' : 'heart'" :size="32" class="rl__heart" />
    <span class="rl__label">{{ inList ? 'Okuma Listemde' : 'Okuma Listeme Ekle' }}</span>
    <span class="rl__dash" aria-hidden="true">-</span>
    <span class="rl__count"><span class="rl__bubble">{{ current }}</span>Kişi</span>
  </button>
</template>

<style scoped>
.rl { display: flex; align-items: center; gap: 10px; width: 100%; border: 0; background: transparent; padding: 10px 4px; color: #333; }
.rl__heart { color: #9fb0c7; transition: color 0.15s, transform 0.15s; }
.rl:hover .rl__heart { color: var(--orange-500); }
.rl.is-on .rl__heart { color: var(--red-500); }
.rl__label { font-size: 12px; flex: 1; text-align: center; line-height: 1.3; }
.rl__count { display: flex; flex-direction: column; align-items: center; font-size: 12px; }
.rl__bubble { background: var(--navy-700); color: #fff; font-size: 11px; min-width: 30px; height: 30px; padding: 0 4px; border-radius: 50%; display: grid; place-items: center; }
</style>
