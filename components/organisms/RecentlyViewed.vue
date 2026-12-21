<script setup lang="ts">
/**
 * "Son Gezdiklerim" — bu tarayıcıda son bakılan kitaplar (catalog store → localStorage 'kk_recent').
 * Liste yalnızca istemcide yüklenir; boşsa bölüm hiç gösterilmez.
 */
import type { BookSummary } from '~/types'

const props = withDefaults(defineProps<{ exclude?: string; limit?: number }>(), { exclude: '', limit: 12 })
const catalog = useCatalogStore()
const books = ref<BookSummary[]>([])

onMounted(async () => {
  const slugs = catalog.loadRecent().filter((s) => s !== props.exclude).slice(0, props.limit)
  if (!slugs.length) return
  try {
    const list = await apiFetch<BookSummary[]>('/api/books/batch', { method: 'POST', body: { slugs }, auth: false })
    books.value = slugs.map((s) => list.find((x) => x.slug === s)).filter((x): x is BookSummary => Boolean(x))
  } catch {
    books.value = []
  }
})
</script>

<template>
  <section v-if="books.length" class="section">
    <SectionHeading title="Son Gezdiklerim" />
    <BookCarousel :books="books" label="Son gezdiğiniz kitaplar" />
  </section>
</template>
