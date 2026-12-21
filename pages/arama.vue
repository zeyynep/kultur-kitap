<script setup lang="ts">
/** Arama sonuçları: /arama?q=martin+eden&tur=title&sort=price-asc&page=2 */
import type { SearchResult, SearchType } from '~/types'

const route = useRoute()
const { sort, page, update } = useListingQuery()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''))
const type = computed<SearchType>(() => {
  const t = route.query.tur
  return typeof t === 'string' && SEARCH_TYPE_OPTIONS.some((o) => o.value === t) ? (t as SearchType) : 'all'
})
const searchStore = useSearchStore()
const { data, pending, error, refresh } = await useApiData<SearchResult>('search', '/api/search', {
  query: () => ({ q: q.value, type: type.value, sort: sort.value === 'featured' ? undefined : sort.value, page: page.value, limit: 20 }),
  watch: [() => route.query]
})
onMounted(() => {
  if (q.value) searchStore.remember(q.value)
})
watch(q, (v) => v && searchStore.remember(v))
const typeLabel = computed(() => SEARCH_TYPE_OPTIONS.find((o) => o.value === type.value)?.label ?? 'Tümü')
usePageSeo({ title: () => (q.value ? `“${q.value}” arama sonuçları` : 'Arama'), noindex: true })
</script>

<template>
  <ListingLayout>
    <ListingHeader :title="q ? `“${q}” için arama sonuçları` : 'Arama'" :breadcrumb="[{ label: 'Arama' }]" />
    <SearchBar :key="`${q}-${type}`" variant="page" :initial-query="q" :initial-type="type" class="ar__bar" />
    <div class="ar__types" role="group" aria-label="Arama türü">
      <NuxtLink v-for="o in SEARCH_TYPE_OPTIONS" :key="o.value" :to="{ query: { ...route.query, tur: o.value === 'all' ? undefined : o.value, page: undefined } }" :class="{ 'is-active': o.value === type }">{{ o.label }}</NuxtLink>
    </div>
    <template v-if="q">
      <div class="ar__bar2">
        <p class="ar__count" aria-live="polite"><template v-if="data"><strong>{{ data.pagination.total }}</strong> sonuç bulundu <span class="muted">({{ typeLabel }})</span></template></p>
        <div class="ar__sort"><SortSelect :model-value="sort" :show-stock-toggle="false" @update:model-value="(v) => update({ sort: v === 'featured' ? null : v })" /></div>
      </div>
      <DataState :loading="pending && !data" :error="error" skeleton="grid" :empty="!!data && !data.books.length" empty-icon="search" :empty-text="`“${q}” için sonuç bulunamadı. Yazımı kontrol edin veya farklı bir arama türü deneyin.`" @retry="refresh()">
        <BookGrid v-if="data" :books="data.books" />
        <Pagination v-if="data" :page="data.pagination.page" :total-pages="data.pagination.totalPages" />
        <template #empty-action><BaseButton to="/kitaplar" variant="outline" size="sm">Tüm kitaplara göz atın</BaseButton></template>
      </DataState>
    </template>
    <div v-else class="ar__intro">
      <p>Kitap adı, yazar, ISBN, anahtar kelime, kitap dizisi, kategori veya çevirmene göre arama yapabilirsiniz. Türkçe karakter kullanmanız gerekmez: <em>“suc ve ceza”</em> araması da sonuç verir.</p>
      <div v-if="searchStore.history.length" class="ar__hist">
        <strong>Son aramalarınız:</strong>
        <NuxtLink v-for="h in searchStore.history" :key="h" :to="{ query: { q: h } }">{{ h }}</NuxtLink>
        <button type="button" @click="searchStore.clearHistory()">Geçmişi temizle</button>
      </div>
    </div>
  </ListingLayout>
</template>

<style scoped>
.ar__bar { margin-bottom: 12px; }
.ar__types { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px; }
.ar__types a { font-size: 12px; padding: 4px 10px; border-radius: 14px; border: 1px solid #d5dbe8; color: var(--navy-700); }
.ar__types a.is-active, .ar__types a:hover { background: var(--navy-700); color: #fff; }
.ar__bar2 { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.ar__count { margin: 0; font-size: 14px; }
.ar__sort { background: #fff; border-radius: 4px; box-shadow: 0 3px 10px rgb(0 0 0 / 22%); }
.ar__intro { color: #555; font-size: 14px; padding: 20px 0; }
.ar__hist { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; }
.ar__hist a { background: var(--grey-bg); padding: 3px 10px; border-radius: 12px; font-size: 13px; }
.ar__hist button { border: 0; background: none; color: var(--author); font-size: 12px; text-decoration: underline; }
</style>
