<script setup lang="ts">
/** Çok Satanlar — referanstaki gibi başlığın sağında Günlük / Haftalık / Aylık / Yıllık sekmeleri ve "#1" sıralı kart ızgarası */
import type { BestsellerPeriod, BookSummary } from '~/types'

const route = useRoute()
const periods: { value: BestsellerPeriod; label: string; sub: string }[] = [
  { value: 'gunluk', label: 'Günlük', sub: 'Son 24 Saat' },
  { value: 'haftalik', label: 'Haftalık', sub: 'Son 7 Gün' },
  { value: 'aylik', label: 'Aylık', sub: 'Son 30 Gün' },
  { value: 'yillik', label: 'Yıllık', sub: 'Son 365 Gün' }
]
const period = computed<BestsellerPeriod>(() => {
  const v = route.query.view
  return periods.some((p) => p.value === v) ? (v as BestsellerPeriod) : 'haftalik'
})
const category = computed(() => (typeof route.query.kategori === 'string' ? route.query.kategori : ''))
const { data: books, pending, error, refresh } = await useApiData<BookSummary[]>('bestsellers', '/api/best-sellers', {
  query: () => ({ period: period.value, category: category.value || undefined, limit: 50 }),
  watch: [() => route.query]
})
usePageSeo({ title: 'Çok Satanlar', description: 'Haftalık, aylık ve yıllık çok satan kitaplar.' })
</script>

<template>
  <ListingLayout :active-slug="category">
    <ListingHeader title="Çok Satanlar" :breadcrumb="[{ label: 'Çok Satanlar' }]">
      <template #tools>
        <div class="cs__tabs" role="tablist" aria-label="Dönem">
          <NuxtLink v-for="p in periods" :key="p.value" role="tab" :aria-selected="p.value === period" :to="{ query: { ...route.query, view: p.value } }" class="cs__tab" :class="{ 'is-active': p.value === period }">
            {{ p.label }}<small>{{ p.sub }}</small>
          </NuxtLink>
        </div>
      </template>
    </ListingHeader>
    <DataState :loading="pending && !books" :error="error" skeleton="grid" :empty="!!books && !books.length" empty-text="Bu dönem için satış verisi bulunmuyor." @retry="refresh()">
      <ol class="book-grid cs__list">
        <li v-for="(b, i) in books ?? []" :key="b.id" class="cs__item"><span class="cs__rank">#{{ i + 1 }}</span><BookCard :book="b" :eager="i < 5" /></li>
      </ol>
    </DataState>
  </ListingLayout>
</template>

<style scoped>
.cs__tabs { display: inline-flex; background: #fff; box-shadow: 0 3px 10px rgb(0 0 0 / 22%); border-radius: 4px; overflow: hidden; }
.cs__tab { display: flex; flex-direction: column; align-items: center; min-width: 74px; padding: 5px 14px 4px; font-size: 13px; line-height: 1.35; border-right: 1px solid #ddd; color: #444; }
.cs__tab:last-child { border-right: 0; }
.cs__tab small { color: var(--author); font-size: 8.5px; }
.cs__tab.is-active { background: var(--navy-700); color: #fff; }
.cs__tab.is-active small { color: #ffd3c2; }
.cs__list { list-style: none; margin: 30px 0 0; padding: 0; }
.cs__item { position: relative; }
.cs__rank { position: absolute; left: -9px; top: -12px; z-index: 2; width: 34px; height: 34px; border-radius: 50%; background: var(--navy-700); color: #fff; font-weight: 700; display: grid; place-items: center; font-size: 13px; box-shadow: 0 2px 6px rgb(0 0 0 / 25%); }
@media (max-width: 640px) { .cs__tabs { width: 100%; overflow-x: auto; } .cs__tab { padding: 6px 10px; } }
</style>
