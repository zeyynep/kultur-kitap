<script setup lang="ts">
/** Tüm kitaplar — fiyat aralığı filtresi (referansta yok, ödev gereği; tasarımı bozmadan araç çubuğunda) */
const route = useRoute()
const { sort, page, showOutOfStock, update } = useListingQuery()
const minPrice = computed(() => (typeof route.query.minPrice === 'string' ? route.query.minPrice : ''))
const maxPrice = computed(() => (typeof route.query.maxPrice === 'string' ? route.query.maxPrice : ''))
const priceDraft = reactive({ min: minPrice.value, max: maxPrice.value })
watch([minPrice, maxPrice], ([a, b]) => {
  priceDraft.min = a
  priceDraft.max = b
})

const { data: books, pending, error, refresh } = await useBooks('all-books', () => ({
  sort: sort.value,
  page: page.value,
  limit: 20,
  showOutOfStock: showOutOfStock.value ? 1 : 0,
  minPrice: minPrice.value || undefined,
  maxPrice: maxPrice.value || undefined
}))

function applyPrice() {
  update({ minPrice: priceDraft.min || null, maxPrice: priceDraft.max || null })
}
usePageSeo({ title: 'Tüm Kitaplar', description: 'Kültür Kitap Yayınları kataloğundaki tüm kitaplar.' })
</script>

<template>
  <ListingLayout>
    <ListingHeader title="Tüm Kitaplar" :breadcrumb="[{ label: 'Tüm Kitaplar' }]" description="Kataloğumuzdaki tüm kitaplar." :count="books?.pagination.total ?? null">
      <template #tools>
        <form class="pf" @submit.prevent="applyPrice">
          <label class="sr-only" for="pf-min">En düşük fiyat</label>
          <input id="pf-min" v-model="priceDraft.min" type="number" min="0" placeholder="Min TL" inputmode="numeric">
          <span>–</span>
          <label class="sr-only" for="pf-max">En yüksek fiyat</label>
          <input id="pf-max" v-model="priceDraft.max" type="number" min="0" placeholder="Maks TL" inputmode="numeric">
          <button type="submit">Uygula</button>
        </form>
        <SortSelect
          class="pf__sort"
          :model-value="sort"
          :show-out-of-stock="showOutOfStock"
          @update:model-value="(v) => update({ sort: v === 'featured' ? null : v })"
          @update:show-out-of-stock="(v) => update({ showOutOfStock: v ? '1' : null })"
        />
      </template>
    </ListingHeader>
    <p v-if="minPrice || maxPrice" class="pf__active">Fiyat: {{ minPrice || 0 }} – {{ maxPrice || '∞' }} TL <button type="button" @click="update({ minPrice: null, maxPrice: null })">Filtreyi kaldır</button></p>
    <DataState :loading="pending && !books" :error="error" skeleton="grid" :empty="!!books && !books.data.length" empty-text="Seçtiğiniz filtrelere uygun kitap bulunamadı." @retry="refresh()">
      <BookGrid v-if="books" :books="books.data" />
      <Pagination v-if="books" :page="books.pagination.page" :total-pages="books.pagination.totalPages" />
    </DataState>
  </ListingLayout>
</template>

<style scoped>
.pf { display: flex; align-items: center; gap: 6px; background: #fff; border-radius: 4px; box-shadow: 0 3px 10px rgb(0 0 0 / 22%); padding: 6px 8px; font-size: 13px; }
.pf input { width: 76px; border: 1px solid #ddd; border-radius: 3px; padding: 5px 6px; font-size: 12.5px; }
.pf button { border: 0; background: var(--navy-700); color: #fff; border-radius: 3px; padding: 6px 10px; font-size: 12px; }
.pf__sort { margin-left: 10px; background: #fff; border-radius: 4px; box-shadow: 0 3px 10px rgb(0 0 0 / 22%); }
.pf__active { font-size: 12.5px; }
.pf__active button { border: 0; background: none; color: var(--author); text-decoration: underline; }
</style>
