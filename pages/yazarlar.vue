<script setup lang="ts">
/**
 * Yazarlar — referanstaki düzen: ortada başlık, bitişik harf kutuları, "Öne Çıkan Yazarlarımız" etiket bulutu,
 * büyük "Yazar Ara" kutusu ve yuvarlak portreli yazar şeritleri. Harf seçilince veya arama yapılınca
 * sonuçlar referanstaki gibi çerçeveli isim kutucukları olarak listelenir (?harf= / ?q=).
 */
import type { AuthorWithCount } from '~/types'

interface Highlights { featured: AuthorWithCount[]; children: AuthorWithCount[]; popular: AuthorWithCount[]; classics: AuthorWithCount[] }

const route = useRoute()
const router = useRouter()
const letter = computed(() => (typeof route.query.harf === 'string' ? route.query.harf : ''))
const q = ref(typeof route.query.q === 'string' ? route.query.q : '')
const dq = useDebounce(q, 300)
watch(dq, (v) => router.replace({ query: { ...route.query, q: v.trim() || undefined } }))
watch(() => route.query.q, (v) => {
  if ((typeof v === 'string' ? v : '') !== q.value.trim()) q.value = typeof v === 'string' ? v : ''
})
const filtering = computed(() => Boolean(letter.value || (typeof route.query.q === 'string' && route.query.q)))

const { data: highlights } = await useApiData<Highlights>('author-highlights', '/api/authors/highlights')
const { data: authors, pending, error, refresh } = await useApiData<AuthorWithCount[]>('authors', '/api/authors', {
  query: () => ({ letter: letter.value || undefined, q: typeof route.query.q === 'string' ? route.query.q : undefined }),
  watch: [() => route.query]
})
const letters = 'ABCÇDEFGHIİJKLMNOÖPQRSŞTUÜVWXYZ'.split('')
const popularSearches = computed(() => (highlights.value?.featured ?? []).slice(0, 3).map((a) => a.name))
usePageSeo({ title: 'Yazarlar', description: 'Kültür Kitap Yayınları yazarları: harfe göre liste, yazar arama ve öne çıkan yazarlar.' })
</script>

<template>
  <div class="container au">
    <h1 class="au__title">Yazarlar</h1>
    <nav class="au__letters" aria-label="Harfe göre filtrele">
      <NuxtLink
        v-for="l in letters"
        :key="l"
        :to="{ query: { harf: letter === l ? undefined : l } }"
        :class="{ 'is-active': letter === l }"
        :aria-current="letter === l ? 'true' : undefined"
      >{{ l }}</NuxtLink>
    </nav>

    <p v-if="!filtering && highlights?.featured.length" class="au__cloud">
      <span class="au__cloud-lead">Öne Çıkan Yazarlarımız</span>
      <NuxtLink v-for="(a, i) in highlights.featured" :key="a.id" :to="`/yazar/${a.slug}`" :class="i % 2 ? 'au__tag au__tag--solid' : 'au__tag au__tag--outline'">#{{ a.name }}</NuxtLink>
    </p>

    <div class="au__search">
      <label class="sr-only" for="au-q">Yazar ara</label>
      <input id="au-q" v-model="q" type="search" class="au__input" placeholder="Yazar Ara" autocomplete="off">
      <p v-if="!filtering && popularSearches.length" class="au__popular">
        Popüler Aramalar :
        <template v-for="(n, i) in popularSearches" :key="n"><button type="button" @click="q = n">{{ n }}</button><template v-if="i < popularSearches.length - 1">, </template></template>
      </p>
    </div>

    <!-- Harf / arama sonuçları -->
    <DataState v-if="filtering" :loading="pending && !authors" :error="error" skeleton="list" :empty="!!authors && !authors.length" empty-text="Bu kritere uygun yazar bulunamadı." @retry="refresh()">
      <ul class="au__chips">
        <li v-for="a in authors ?? []" :key="a.id"><NuxtLink :to="`/yazar/${a.slug}`">{{ a.name }}</NuxtLink></li>
      </ul>
    </DataState>

    <!-- Varsayılan görünüm: yazar şeritleri -->
    <template v-else-if="highlights">
      <AuthorStrip v-if="highlights.children.length" title="Minik okurların büyük yazarları" :authors="highlights.children" boxed />
      <AuthorStrip v-if="highlights.popular.length" title="En çok okunan yazarlarımız" :authors="highlights.popular" />
      <AuthorStrip v-if="highlights.classics.length" title="Kalemiyle iz bırakanlar" :authors="highlights.classics" boxed />
    </template>
  </div>
</template>

<style scoped>
.au { padding-top: 18px; padding-bottom: 50px; }
.au__title { font-family: var(--font-head); font-size: 26px; font-weight: 700; color: var(--navy-500); text-align: center; margin-bottom: 34px; }
.au__letters { display: flex; flex-wrap: wrap; justify-content: center; max-width: 980px; margin: 0 auto; border-radius: 4px; }
.au__letters a { min-width: 31px; height: 32px; display: grid; place-items: center; border: 1px solid var(--navy-600); margin-left: -1px; font-size: 16px; font-weight: 700; color: var(--navy-700); background: #fff; }
.au__letters a:first-child { border-radius: 4px 0 0 4px; }
.au__letters a:last-child { border-radius: 0 4px 4px 0; }
.au__letters a:hover { background: var(--navy-100); }
.au__letters a.is-active { position: relative; z-index: 1; background: var(--navy-700); color: #fff; font-size: 20px; height: 38px; margin-top: -3px; }
.au__cloud { max-width: 1040px; margin: 44px auto 0; font-size: clamp(24px, 2.6vw, 36px); font-weight: 700; line-height: 1.38; color: #666; overflow-wrap: anywhere; }
.au__cloud-lead { color: var(--orange-500); margin-right: 8px; }
.au__tag { margin-right: 10px; }
.au__tag--solid { color: #666; }
.au__tag--outline { color: #fff; -webkit-text-stroke: 1.4px #222; paint-order: stroke fill; text-shadow: 0 2px 0 #222; }
.au__tag:hover { color: var(--orange-500); -webkit-text-stroke: 0; text-shadow: none; }
.au__search { max-width: 650px; margin: 60px auto 50px; }
.au__input { width: 100%; height: 66px; border: 0; border-radius: 10px; box-shadow: 0 8px 22px rgb(0 0 0 / 18%); text-align: center; font-family: var(--font-head); font-size: 24px; font-weight: 700; color: #333; outline: none; }
.au__input::placeholder { color: #777; }
.au__input:focus { box-shadow: 0 8px 22px rgb(0 0 0 / 18%), 0 0 0 2px var(--navy-600); }
.au__popular { margin: 16px 0 0; font-size: 15px; color: #222; }
.au__popular button { border: 0; background: none; padding: 0; font-size: 11.5px; font-style: italic; color: #555; }
.au__popular button:hover { color: var(--orange-500); text-decoration: underline; }
.au__chips { list-style: none; margin: 0 auto; padding: 0 3%; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 18px 20px; }
.au__chips a { display: inline-block; max-width: 100%; padding: 4px 8px; border: 1px solid #ddd; border-radius: 2px; font-size: 13px; color: #444; background: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.au__chips a:hover { border-color: var(--navy-600); color: var(--navy-700); }
@media (max-width: 1100px) { .au__chips { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
@media (max-width: 760px) {
  .au__chips { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 0; }
  .au__letters a { min-width: 28px; font-size: 14px; }
  .au__search { margin: 36px auto 34px; }
  .au__cloud { font-size: 20px; }
  .au__input { height: 54px; font-size: 20px; }
}
</style>
