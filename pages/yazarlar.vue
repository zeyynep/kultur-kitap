<script setup lang="ts">
/** Yazarlar listesi — harf filtresi ve arama */
import type { AuthorWithCount } from '~/types'

const route = useRoute()
const router = useRouter()
const letter = computed(() => (typeof route.query.harf === 'string' ? route.query.harf : ''))
const q = ref(typeof route.query.q === 'string' ? route.query.q : '')
const dq = useDebounce(q, 300)
watch(dq, (v) => router.replace({ query: { ...route.query, q: v || undefined } }))

const { data: authors, pending, error, refresh } = await useApiData<AuthorWithCount[]>('authors', '/api/authors', {
  query: () => ({ letter: letter.value || undefined, q: typeof route.query.q === 'string' ? route.query.q : undefined }),
  watch: [() => route.query]
})
const letters = 'ABCÇDEFGHIİJKLMNOÖPRSŞTUÜVYZ'.split('')
usePageSeo({ title: 'Yazarlar', description: 'Kültür Kitap Yayınları yazarları ve çevirmenleri.' })
</script>

<template>
  <ListingLayout>
    <ListingHeader title="Yazarlar" :breadcrumb="[{ label: 'Yazarlar' }]" description="Kitaplarını yayımladığımız yazarlar. Yazarın adına tıklayarak biyografisine ve kitaplarına ulaşabilirsiniz." />
    <div class="au__tools">
      <nav class="au__letters" aria-label="Harfe göre filtrele">
        <NuxtLink :to="{ query: { ...route.query, harf: undefined } }" :class="{ 'is-active': !letter }">Tümü</NuxtLink>
        <NuxtLink v-for="l in letters" :key="l" :to="{ query: { ...route.query, harf: l } }" :class="{ 'is-active': letter === l }">{{ l }}</NuxtLink>
      </nav>
      <label class="sr-only" for="au-q">Yazar ara</label>
      <BaseInput id="au-q" v-model="q" type="search" placeholder="Yazar ara…" class="au__search" />
    </div>
    <DataState :loading="pending && !authors" :error="error" skeleton="list" :empty="!!authors && !authors.length" empty-text="Bu kritere uygun yazar bulunamadı." @retry="refresh()">
      <ul class="au__list">
        <li v-for="a in authors ?? []" :key="a.id">
          <NuxtLink :to="`/yazar/${a.slug}`" class="au__item">
            <BaseAvatar :name="a.name" :src="a.image" :size="46" />
            <span><strong>{{ a.name }}</strong><small>{{ a.bookCount }} kitap<template v-if="a.birthYear"> · {{ a.birthYear }}{{ a.deathYear ? `–${a.deathYear}` : '' }}</template></small></span>
          </NuxtLink>
        </li>
      </ul>
    </DataState>
  </ListingLayout>
</template>

<style scoped>
.au__tools { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; margin-bottom: 20px; }
.au__letters { display: flex; flex-wrap: wrap; gap: 4px; }
.au__letters a { min-width: 28px; height: 28px; display: grid; place-items: center; border: 1px solid #ddd; border-radius: 3px; font-size: 12px; padding: 0 6px; }
.au__letters a.is-active, .au__letters a:hover { background: var(--navy-700); color: #fff; border-color: var(--navy-700); }
.au__search { max-width: 260px; }
.au__list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.au__item { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border: 1px solid var(--line); border-radius: 6px; background: #fff; }
.au__item:hover { border-color: var(--navy-600); box-shadow: var(--shadow-card); }
.au__item strong { display: block; font-size: 14px; color: var(--navy-700); }
.au__item small { color: var(--muted); font-size: 12px; }
@media (max-width: 900px) { .au__list { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .au__list { grid-template-columns: 1fr; } }
</style>
