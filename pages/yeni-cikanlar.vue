<script setup lang="ts">
/**
 * Yeni Çıkanlar — referanstaki düzen: solda kategori menüsü, sağda raf görünümlü bölümler
 * (Kurgu, Çocuk, Kurgu Dışı, Bu Ayın, Bu Yılın). "Tümünü gör" ?grup= ile sayfalı/sıralanabilir listeyi açar.
 */
import type { BookSummary, PaginatedResponse } from '~/types'

interface NewSection { key: string; title: string; total: number; books: BookSummary[] }

const GROUP_TITLES: Record<string, string> = {
  kurgu: 'Yeni Çıkan Kurgu Kitapları',
  cocuk: 'Yeni Çıkan Çocuk Kitapları',
  'kurgu-disi': 'Yeni Çıkan Kurgu Dışı Kitapları',
  'bu-ay': 'Bu Ayın Yeni Çıkan Kitapları',
  'bu-yil': 'Bu Yılın Yeni Çıkan Kitapları'
}

const route = useRoute()
const { sort, page, update } = useListingQuery()
const group = computed(() => {
  const g = typeof route.query.grup === 'string' ? route.query.grup : ''
  return g in GROUP_TITLES ? g : ''
})

const { data: sections, pending: sPending, error: sError, refresh: sRefresh } = await useApiData<NewSection[]>('new-sections', '/api/new-books/sections')

const { data: books, pending, error, refresh } = await useAsyncData<PaginatedResponse<BookSummary> | null>(
  'list-new',
  async () => {
    if (!group.value) return null
    try {
      return await $fetch<PaginatedResponse<BookSummary>>('/api/new-books', {
        query: { group: group.value, sort: sort.value === 'featured' ? undefined : sort.value, page: page.value, limit: 20 }
      })
    } catch (e) {
      throw toApiError(e)
    }
  },
  { watch: [() => route.query], default: () => null }
)

const breadcrumb = computed(() => (group.value ? [{ label: 'Yeni Çıkanlar', to: '/yeni-cikanlar' }, { label: GROUP_TITLES[group.value]! }] : [{ label: 'Yeni Çıkanlar' }]))
usePageSeo({ title: 'Yeni Çıkanlar', description: 'Son dönemde yayımlanan kurgu, çocuk ve kurgu dışı kitaplarımız.' })
</script>

<template>
  <ListingLayout>
    <!-- Grup listesi: sayfalı ve sıralanabilir ızgara -->
    <template v-if="group">
      <ListingHeader :title="GROUP_TITLES[group]!" :breadcrumb="breadcrumb" :count="books?.pagination.total ?? null">
        <template #tools>
          <div class="nc__sort"><SortSelect :model-value="sort" :show-stock-toggle="false" @update:model-value="(v) => update({ sort: v === 'featured' ? null : v })" /></div>
        </template>
      </ListingHeader>
      <DataState :loading="pending && !books" :error="error" skeleton="grid" :empty="!!books && !books.data.length" empty-text="Şu anda bu listede kitap bulunmuyor." @retry="refresh()">
        <BookGrid v-if="books" :books="books.data" />
        <Pagination v-if="books" :page="books.pagination.page" :total-pages="books.pagination.totalPages" />
      </DataState>
    </template>

    <!-- Varsayılan: referanstaki raf bölümleri -->
    <template v-else>
      <Breadcrumb :items="breadcrumb" />
      <h1 class="sr-only">Yeni Çıkanlar</h1>
      <DataState :loading="sPending && !sections" :error="sError" skeleton="grid" :empty="!!sections && !sections.length" empty-text="Şu anda yeni çıkan kitap bulunmuyor." @retry="sRefresh()">
        <section v-for="s in sections" :key="s.key" class="nc__section">
          <SectionHeading :title="s.title" :to="`/yeni-cikanlar?grup=${s.key}`" />
          <ShelfCarousel :books="s.books" :label="s.title" />
        </section>
      </DataState>
    </template>
  </ListingLayout>
</template>

<style scoped>
.nc__sort { background: #fff; border-radius: 4px; box-shadow: 0 3px 10px rgb(0 0 0 / 22%); }
.nc__section { margin: 34px 0 60px; }
</style>
