<script setup lang="ts">
import type { BookSummary, PaginatedResponse } from '~/types'

const route = useRoute()
const { sort, page, update } = useListingQuery()
const { data: books, pending, error, refresh } = await useAsyncData<PaginatedResponse<BookSummary> | null>(
  'list-reprint',
  async () => {
    try {
      return await $fetch<PaginatedResponse<BookSummary>>('/api/reprints', { query: { sort: sort.value === 'featured' ? undefined : sort.value, page: page.value, limit: 20 } })
    } catch (e) {
      throw toApiError(e)
    }
  },
  { watch: [() => route.query], default: () => null }
)
usePageSeo({ title: 'Tekrar Baskılar', description: 'Okurların ilgisiyle yeniden basılan kitaplarımız.' })
</script>

<template>
  <ListingLayout>
    <ListingHeader title="Tekrar Baskılar" :breadcrumb="[{ label: 'Tekrar Baskılar' }]" description="Okurların ilgisiyle yeniden basılan kitaplarımız." :count="books?.pagination.total ?? null">
      <template #tools>
        <div class="lt__sort"><SortSelect :model-value="sort" :show-stock-toggle="false" @update:model-value="(v) => update({ sort: v === 'featured' ? null : v })" /></div>
      </template>
    </ListingHeader>
    <DataState :loading="pending && !books" :error="error" skeleton="grid" :empty="!!books && !books.data.length" empty-text="Şu anda bu listede kitap bulunmuyor." @retry="refresh()">
      <BookGrid v-if="books" :books="books.data" />
      <Pagination v-if="books" :page="books.pagination.page" :total-pages="books.pagination.totalPages" />
    </DataState>
  </ListingLayout>
</template>

<style scoped>
.lt__sort { background: #fff; border-radius: 4px; box-shadow: 0 3px 10px rgb(0 0 0 / 22%); }
</style>
