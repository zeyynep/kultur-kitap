<script setup lang="ts">
/** Yazar / çevirmen sayfası (referans: /yazarlar/jack-london) — fotoğraf, biyografi, "[Yazar] Kitapları" */
import type { Author, BookSummary } from '~/types'

const route = useRoute()
const slug = String(route.params.slug)
const { data, error } = await useApiData<{ kind: 'author' | 'translator'; person: Author; books: BookSummary[]; bookCount: number }>(`author-${slug}`, `/api/authors/${slug}`)
if (error.value || !data.value) throw createError({ statusCode: 404, statusMessage: 'Yazar bulunamadı', fatal: true })
const d = computed(() => data.value!)
const { sort, update } = useListingQuery()
const sorted = computed(() => {
  const list = [...d.value.books]
  const s = sort.value
  if (s === 'name-asc') list.sort((a, b) => compareTr(a.title, b.title))
  else if (s === 'name-desc') list.sort((a, b) => compareTr(b.title, a.title))
  else if (s === 'price-asc') list.sort((a, b) => a.salePrice - b.salePrice)
  else if (s === 'price-desc') list.sort((a, b) => b.salePrice - a.salePrice)
  return list
})
usePageSeo({ title: () => d.value.person.name, description: () => d.value.person.biography.slice(0, 155) })
</script>

<template>
  <div class="container ya">
    <Breadcrumb :items="[{ label: d.kind === 'author' ? 'Yazarlar' : 'Çevirmenler', to: '/yazarlar' }, { label: d.person.name }]" />
    <header class="ya__head">
      <BaseAvatar :name="d.person.name" :src="d.person.image" :size="150" />
      <div>
        <h1 class="page-title">{{ d.person.name }}</h1>
        <p class="ya__meta">
          {{ d.kind === 'author' ? 'Yazar' : 'Çevirmen' }}<template v-if="d.person.birthYear"> · {{ d.person.birthYear }}{{ d.person.deathYear ? `–${d.person.deathYear}` : '' }}</template> · {{ d.bookCount }} kitap
        </p>
        <h2 class="ya__h3">{{ d.person.name }}</h2>
        <p class="ya__bio">{{ d.person.biography }}</p>
      </div>
    </header>
    <section class="section">
      <SectionHeading :title="d.kind === 'author' ? `${d.person.name} Kitapları` : `${d.person.name} Çevirileri`">
        <template #suffix><span /></template>
      </SectionHeading>
      <div class="ya__sort">
        <SortSelect :model-value="sort" :show-stock-toggle="false" @update:model-value="(v) => update({ sort: v === 'featured' ? null : v })" />
      </div>
      <DataState :empty="!sorted.length" empty-text="Bu kişiye ait kitap bulunmuyor.">
        <BookGrid :books="sorted" />
      </DataState>
    </section>
  </div>
</template>

<style scoped>
.ya { padding-top: 6px; }
.ya__head { display: grid; grid-template-columns: 150px 1fr; gap: 30px; align-items: start; margin: 10px 0 20px; }
.ya__meta { color: var(--muted); font-size: 13px; margin-top: -10px; }
.ya__h3 { font-size: 16px; margin: 14px 0 8px; }
.ya__bio { font-size: 14.5px; line-height: 1.7; max-width: 900px; }
.ya__sort { display: flex; justify-content: flex-end; margin: -14px 0 10px; }
@media (max-width: 640px) { .ya__head { grid-template-columns: 1fr; justify-items: center; text-align: center; } }
</style>
