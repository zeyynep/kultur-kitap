<script setup lang="ts">
import type { BookSeriesWithCount, BookSummary, Pagination } from '~/types'

const route = useRoute()
const slug = String(route.params.slug)
const { sort, page, update } = useListingQuery()
const { data, error, pending, refresh } = await useApiData<{ series: BookSeriesWithCount; books: BookSummary[]; pagination: Pagination }>(
  `series-${slug}`,
  `/api/series/${slug}`,
  { query: () => ({ sort: sort.value, page: page.value, limit: 20 }), watch: [() => route.query] }
)
if (!data.value && (error.value as { statusCode?: number } | null)?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Kitap dizisi bulunamadı', fatal: true })
}
usePageSeo({ title: () => data.value?.series.name ?? 'Kitap Dizisi', description: () => data.value?.series.description ?? '' })
</script>

<template>
  <ListingLayout>
    <DataState :loading="pending && !data" :error="error" skeleton="grid" @retry="refresh()">
      <template v-if="data">
        <ListingHeader :title="data.series.name" :breadcrumb="[{ label: 'Kitap Dizileri', to: '/diziler' }, { label: data.series.name }]" :description="data.series.description" :count="data.series.bookCount">
          <template #tools>
            <div class="dzs__sort"><SortSelect :model-value="sort" :show-stock-toggle="false" @update:model-value="(v) => update({ sort: v === 'featured' ? null : v })" /></div>
          </template>
        </ListingHeader>
        <p class="dzs__hint">Varsayılan sıralama dizi numarasına göredir.</p>
        <DataState :empty="!data.books.length" empty-text="Bu dizide henüz kitap yok.">
          <BookGrid :books="data.books" />
          <Pagination :page="data.pagination.page" :total-pages="data.pagination.totalPages" />
        </DataState>
      </template>
    </DataState>
  </ListingLayout>
</template>

<style scoped>
.dzs__sort { background: #fff; border-radius: 4px; box-shadow: 0 3px 10px rgb(0 0 0 / 22%); }
.dzs__hint { font-size: 12px; color: var(--muted); margin-top: -10px; }
</style>
