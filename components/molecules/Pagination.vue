<script setup lang="ts">
/** Referanstaki sayfalama: "1 2 3 4 5 6 … 10 »" — URL ?page= ile çalışır */
const props = defineProps<{ page: number; totalPages: number }>()
const route = useRoute()

const pages = computed<(number | '…')[]>(() => {
  const { page, totalPages } = props
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
  const out: (number | '…')[] = []
  const start = Math.max(1, Math.min(page - 2, totalPages - 6))
  const end = Math.min(totalPages, start + 5)
  for (let i = start; i <= end; i++) out.push(i)
  if (start > 1) {
    out.unshift(1)
    if (start > 2) out.splice(1, 0, '…')
  }
  if (end < totalPages) {
    if (end < totalPages - 1) out.push('…')
    out.push(totalPages)
  }
  return out
})

function linkFor(p: number) {
  const query = { ...route.query, page: p > 1 ? String(p) : undefined }
  return { path: route.path, query }
}
</script>

<template>
  <nav v-if="totalPages > 1" class="pg" aria-label="Sayfalama">
    <NuxtLink v-if="page > 1" :to="linkFor(page - 1)" class="pg__item" aria-label="Önceki sayfa">«</NuxtLink>
    <template v-for="(p, i) in pages" :key="i">
      <span v-if="p === '…'" class="pg__dots">…</span>
      <span v-else-if="p === page" class="pg__item pg__item--active" aria-current="page">{{ p }}</span>
      <NuxtLink v-else :to="linkFor(p)" class="pg__item">{{ p }}</NuxtLink>
    </template>
    <NuxtLink v-if="page < totalPages" :to="linkFor(page + 1)" class="pg__item" aria-label="Sonraki sayfa">»</NuxtLink>
  </nav>
</template>

<style scoped>
.pg { display: flex; justify-content: center; align-items: center; gap: 6px; margin: 36px 0 10px; flex-wrap: wrap; }
.pg__item { min-width: 34px; height: 34px; display: grid; place-items: center; border: 1px solid #ddd; border-radius: 3px; background: #fff; font-size: 13px; color: #444; padding: 0 6px; }
.pg__item:hover { border-color: var(--navy-700); color: var(--navy-700); }
.pg__item--active { background: var(--navy-700); border-color: var(--navy-700); color: #fff; font-weight: 700; }
.pg__dots { color: #888; padding: 0 4px; }
</style>
