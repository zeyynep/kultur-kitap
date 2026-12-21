<script setup lang="ts">
/**
 * Kategori ve alt kategori sayfası (referans: /kitap/modern-klasikler).
 * - Kategorinin öne çıkan kitapları (çerçeveli slider)
 * - "KATEGORİNİN ÇOK SATANLARI" haftalık/aylık/yıllık (?view=)
 * - Sırala menüsü (?sort=) ve "Tükenenleri Göster" (?showOutOfStock=1)
 * - Sayfalama (?page=)
 */
import type { BestsellerPeriod, BookSummary, CategoryNode } from '~/types'
import type { BreadcrumbItem } from '~/types/ui'

const props = defineProps<{ slug: string; parentSlug?: string }>()
const route = useRoute()
const { sort, page, showOutOfStock, update } = useListingQuery()

const { data: catData, error: catError } = await useApiData<{ category: CategoryNode; parent: { name: string; slug: string } | null }>(
  `category-${props.slug}`,
  `/api/categories/${props.slug}`
)
if (catError.value || !catData.value) {
  throw createError({ statusCode: (catError.value as { statusCode?: number } | null)?.statusCode === 404 || !catData.value ? 404 : 500, statusMessage: 'Kategori bulunamadı', fatal: true })
}
if (props.parentSlug && catData.value.parent?.slug !== props.parentSlug) {
  throw createError({ statusCode: 404, statusMessage: 'Kategori bulunamadı', fatal: true })
}
const category = computed(() => catData.value!.category)

const period = computed<BestsellerPeriod | null>(() => {
  const v = route.query.view
  return v === 'haftalik' || v === 'aylik' || v === 'yillik' ? v : null
})

const { data: featured } = await useApiData<BookSummary[]>(`category-featured-${props.slug}`, `/api/categories/${props.slug}/featured`)

const { data: books, pending, error, refresh } = await useBooks(`category-books-${props.slug}`, () => ({
  category: props.slug,
  sort: sort.value,
  page: page.value,
  limit: 20,
  showOutOfStock: showOutOfStock.value ? 1 : 0
}))

const { data: periodBooks, pending: periodPending } = await useApiData<BookSummary[]>(
  `category-best-${props.slug}`,
  '/api/best-sellers',
  { query: () => ({ period: period.value ?? 'aylik', category: props.slug, limit: 20 }), watch: [period], lazy: true }
)

const breadcrumb = computed<BreadcrumbItem[]>(() => {
  const items: BreadcrumbItem[] = []
  if (catData.value?.parent) items.push({ label: catData.value.parent.name, to: `/kategori/${catData.value.parent.slug}` })
  items.push({ label: category.value.name })
  return items
})
const periodLabel: Record<BestsellerPeriod, string> = { gunluk: 'Son 24 saat', haftalik: 'Son 7 gün', aylik: 'Son 30 gün', yillik: 'Son 365 gün', tumu: 'Tüm zamanlar' }

usePageSeo({
  title: () => (catData.value?.parent ? `${category.value.name} – ${catData.value.parent.name}` : category.value.name),
  description: () => `${category.value.description} Kültür Kitap Yayınları ${category.value.name} kitapları.`
})
</script>

<template>
  <ListingLayout :active-slug="slug">
    <ListingHeader class="cl__lh" :title="category.name" :breadcrumb="breadcrumb" :description="category.description" :count="category.bookCount">
      <template #tools>
        <BestsellerPeriodBar :active="period" @select="(p) => update({ view: p })">
          <SortSelect
            :model-value="sort"
            :show-out-of-stock="showOutOfStock"
            @update:model-value="(v) => update({ sort: v === 'featured' ? null : v, view: null })"
            @update:show-out-of-stock="(v) => update({ showOutOfStock: v ? '1' : null })"
          />
        </BestsellerPeriodBar>
      </template>
    </ListingHeader>

    <div v-if="category.children.length" class="cl__subs" aria-label="Alt kategoriler">
      <NuxtLink v-for="c in category.children" :key="c.id" :to="`/kategori/${category.slug}/${c.slug}`" class="cl__sub">{{ c.name }} <small>({{ c.bookCount }})</small></NuxtLink>
    </div>

    <template v-if="period">
      <section class="cl__period">
        <h2 class="section-title">{{ category.name }} — Çok Satanlar <small class="muted">({{ periodLabel[period] }})</small></h2>
        <DataState :loading="periodPending" skeleton="grid" :empty="!periodPending && !periodBooks?.length" empty-text="Bu dönemde bu kategoride satış bulunmuyor.">
          <ol class="book-grid cl__ranked">
            <li v-for="(b, i) in periodBooks ?? []" :key="b.id" class="cl__rank-item"><span class="cl__rank">{{ i + 1 }}</span><BookCard :book="b" /></li>
          </ol>
        </DataState>
        <BaseButton variant="outline" size="sm" @click="update({ view: null })">Tüm kitaplara dön</BaseButton>
      </section>
    </template>
    <template v-else>
      <section v-if="featured?.length && page === 1 && sort === 'featured'" class="cl__featured">
        <h2 class="cl__featured-title">Kategorinin Öne Çıkan Kitapları</h2>
        <BookCarousel :books="featured" label="Kategorinin öne çıkan kitapları" />
      </section>

      <p v-if="sort !== 'featured'" class="cl__sortinfo">Sıralama: <strong>{{ SORT_LABELS[sort] }}</strong> <button type="button" @click="update({ sort: null })">temizle</button></p>
      <DataState :loading="pending && !books" :error="error" skeleton="grid" :empty="!!books && !books.data.length" empty-text="Bu kategoride gösterilecek kitap bulunamadı." @retry="refresh()">
        <BookGrid v-if="books" :books="books.data" />
        <Pagination v-if="books" :page="books.pagination.page" :total-pages="books.pagination.totalPages" />
      </DataState>
    </template>
  </ListingLayout>
</template>

<style scoped>
.cl__subs { display: flex; flex-wrap: wrap; gap: 8px; margin: -6px 0 22px; }
.cl__sub { border: 1px solid #d5dbe8; border-radius: 16px; padding: 4px 12px; font-size: 12.5px; color: var(--navy-700); background: #fff; }
.cl__sub:hover { background: var(--navy-700); color: #fff; }
.cl__sub small { color: inherit; opacity: 0.7; }
.cl__featured { border: 1px solid var(--navy-700); border-radius: 10px; background: #f0f0f3; padding: 16px 22px 10px; margin-bottom: 40px; }
.cl__featured-title { text-align: center; color: var(--navy-700); font-weight: 600; font-size: 17px; margin-bottom: 10px; font-family: var(--font-body); }
.cl__sortinfo { font-size: 12.5px; color: #555; }
.cl__sortinfo button { border: 0; background: none; color: var(--author); text-decoration: underline; font-size: 12px; }
.cl__period { margin-bottom: 30px; }
.cl__period .section-title { margin-bottom: 20px; }
.cl__ranked { list-style: none; padding: 0; margin: 0 0 20px; }
.cl__rank-item { position: relative; }
.cl__rank { position: absolute; left: -6px; top: -6px; z-index: 2; width: 28px; height: 28px; border-radius: 50%; background: var(--navy-700); color: #fff; font-weight: 700; display: grid; place-items: center; font-size: 13px; }
@media (min-width: 1200px) {
  .cl__lh :deep(.lh__desc), .cl__subs { display: none; }
  .cl__featured { padding: 15px 22px 51px; margin-bottom: 64px; }
}
</style>
