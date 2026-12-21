<script setup lang="ts">
/**
 * Kitap detay sayfası — referanstaki üç sütunlu düzen:
 * solda dizi etiketi + büyük kapak, ortada beyaz kartta bilgiler ve açıklama, sağda kesikli çerçeveli fiyat kutusu.
 */
import type { BookDetail, BookSummary } from '~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const ui = useUiStore()
const cart = useCartStore()
const catalog = useCatalogStore()
const toast = useToast()
const { addToCart } = useCart()

const { data: book, error } = await useApiData<BookDetail>(`book-${slug.value}`, `/api/books/${slug.value}`)
if (error.value || !book.value) {
  throw createError({ statusCode: (error.value as { statusCode?: number } | null)?.statusCode === 404 || !book.value ? 404 : 500, statusMessage: 'Kitap bulunamadı', fatal: true })
}
const b = computed(() => book.value!)

const { data: related, pending: relatedPending } = await useApiData<{ category: { name: string; slug: string } | null; categoryBestsellers: BookSummary[]; sameAuthor: BookSummary[]; sameSeries: BookSummary[] }>(
  `book-related-${slug.value}`,
  `/api/books/${slug.value}/related`,
  { lazy: true }
)

const summary = computed<BookSummary>(() => ({
  id: b.value.id,
  slug: b.value.slug,
  title: b.value.title,
  coverImage: b.value.coverImage,
  coverShape: b.value.coverShape,
  listPrice: b.value.listPrice,
  salePrice: b.value.salePrice,
  discountRate: b.value.discountRate,
  stock: b.value.stock,
  coverType: b.value.coverType,
  isNew: b.value.isNew,
  isReprint: b.value.isReprint,
  isBestseller: false,
  author: b.value.author ? { name: b.value.author.name, slug: b.value.author.slug } : null,
  series: b.value.series ? { name: b.value.series.name, slug: b.value.series.slug, no: b.value.seriesNo } : null
}))

const qty = ref(1)
const adding = ref(false)
const justAdded = ref(false)
const maxQty = computed(() => Math.max(1, Math.min(b.value.stock, 99)))
const inCartQty = computed(() => cart.quantityOf(b.value.id))
const paragraphs = computed(() => b.value.description.split(/\n{2,}/).filter(Boolean))
const mainCategories = computed(() => b.value.categories.filter((c) => c.parentId === null))
const subCategories = computed(() => b.value.categories.filter((c) => c.parentId !== null))

function categoryUrl(c: { slug: string; parentId: string | null }) {
  if (!c.parentId) return `/kategori/${c.slug}`
  const parent = b.value.categories.find((x) => x.id === c.parentId)
  return parent ? `/kategori/${parent.slug}/${c.slug}` : `/kategori/${c.slug}`
}

async function add() {
  if (justAdded.value) return navigateTo('/sepet')
  const n = Math.floor(Number(qty.value))
  if (!Number.isFinite(n) || n < 1) {
    toast.error('Lütfen 1 ile ' + maxQty.value + ' arasında bir adet girin.')
    return
  }
  adding.value = true
  const ok = await addToCart(summary.value, Math.min(n, maxQty.value))
  adding.value = false
  if (ok) justAdded.value = true
}

async function copyIsbn() {
  try {
    await navigator.clipboard.writeText(b.value.isbn)
    toast.info('ISBN kopyalandı.')
  } catch {
    toast.error('Kopyalanamadı.')
  }
}

const recent = ref<BookSummary[]>([])
onMounted(async () => {
  catalog.trackView(b.value.slug)
  const ids = catalog.loadRecent().filter((s) => s !== b.value.slug).slice(0, 8)
  if (!ids.length) return
  try {
    const list = await apiFetch<BookSummary[]>('/api/books/batch', { method: 'POST', body: { slugs: ids }, auth: false })
    recent.value = ids.map((s) => list.find((x) => x.slug === s)).filter((x): x is BookSummary => Boolean(x))
  } catch {
    recent.value = []
  }
})

const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
usePageSeo({
  title: () => `${b.value.title}${b.value.author ? ` – ${b.value.author.name}` : ''}`,
  description: () => paragraphs.value[0]?.slice(0, 155) ?? b.value.title,
  image: () => b.value.coverImage,
  type: 'book'
})
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: () => JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Book',
      name: b.value.title,
      isbn: b.value.isbn,
      numberOfPages: b.value.pageCount,
      bookFormat: b.value.coverType === 'Karton Kapak' ? 'https://schema.org/Paperback' : 'https://schema.org/Hardcover',
      inLanguage: 'tr',
      datePublished: b.value.publishDate,
      image: `${siteUrl}${b.value.coverImage}`,
      author: b.value.author ? { '@type': 'Person', name: b.value.author.name, url: `${siteUrl}/yazar/${b.value.author.slug}` } : undefined,
      translator: b.value.translator ? { '@type': 'Person', name: b.value.translator.name } : undefined,
      publisher: { '@type': 'Organization', name: b.value.publisher },
      offers: {
        '@type': 'Offer',
        price: b.value.salePrice.toFixed(2),
        priceCurrency: 'TRY',
        availability: b.value.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        url: `${siteUrl}/kitap/${b.value.slug}`
      }
    })
  }]
})
</script>

<template>
  <div class="bd container">
    <Breadcrumb class="bd__bc" :items="[...(mainCategories[0] ? [{ label: mainCategories[0].name, to: categoryUrl(mainCategories[0]) }] : []), { label: b.title }]" />
    <div class="bd__grid">
      <!-- Sol: kapak -->
      <div class="bd__left">
        <p v-if="b.series" class="bd__series"><NuxtLink :to="`/dizi/${b.series.slug}`">{{ b.series.name.replace(' Dizisi', ' Dizisi') }} - {{ b.seriesNo }}</NuxtLink></p>
        <button type="button" class="bd__cover" :aria-label="`${b.title} kapağını büyüt`" @click="ui.openLightbox(b.coverImage, b.title)">
          <img :src="b.coverImage" :alt="b.title" width="250" height="400" fetchpriority="high">
          <BaseBadge v-if="b.coverType !== 'Karton Kapak'" variant="ribbon" class="bd__ribbon">{{ b.coverType.toLocaleUpperCase('tr-TR') }}</BaseBadge>
        </button>
        <p class="bd__share">
          <span><BaseIcon name="book" :size="13" /> Tadımlık</span>
          <span class="bd__sep">|</span>
          <a :href="`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${siteUrl}/kitap/${b.slug}`)}`" target="_blank" rel="noopener" aria-label="Facebook'ta paylaş"><BaseIcon name="facebook" :size="13" /></a>
          <a :href="`https://twitter.com/intent/tweet?url=${encodeURIComponent(`${siteUrl}/kitap/${b.slug}`)}&text=${encodeURIComponent(b.title)}`" target="_blank" rel="noopener" aria-label="X'te paylaş"><BaseIcon name="x" :size="13" /></a>
          <a :href="`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${siteUrl}/kitap/${b.slug}`)}`" target="_blank" rel="noopener" aria-label="LinkedIn'de paylaş"><BaseIcon name="linkedin" :size="13" /></a>
        </p>
      </div>

      <!-- Orta: bilgiler -->
      <article class="bd__info">
        <h1 class="bd__title"><span>{{ b.title }}</span></h1>
        <dl class="bd__meta">
          <div v-if="b.author"><dt>Yazar</dt><dd>: <AuthorLink :name="b.author.name" :slug="b.author.slug" class="bd__author" /></dd></div>
          <div>
            <dt>Kategori</dt>
            <dd>: <strong><template v-for="(c, i) in [...mainCategories, ...subCategories]" :key="c.id"><NuxtLink :to="categoryUrl(c)">{{ c.name }}</NuxtLink><span v-if="i < b.categories.length - 1">, </span></template></strong></dd>
          </div>
          <div><dt>ISBN</dt><dd>: <strong>{{ b.isbn }}</strong> <button type="button" class="bd__copy" aria-label="ISBN kopyala" @click="copyIsbn"><BaseIcon name="copy" :size="13" /></button></dd></div>
        </dl>

        <h2 class="bd__h">Açıklama</h2>
        <div class="bd__desc">
          <h3>{{ b.title }}</h3>
          <p v-for="(p, i) in paragraphs" :key="i">{{ p }}</p>
          <p v-if="b.author?.biography" class="bd__bio"><strong>{{ b.author.name.toLocaleUpperCase('tr-TR') }}<template v-if="b.author.birthYear"> ({{ b.author.birthYear }}{{ b.author.deathYear ? `-${b.author.deathYear}` : '' }})</template>:</strong> {{ b.author.biography }}</p>
        </div>

        <dl class="bd__tech">
          <div v-if="b.translator"><dt>Çevirmen</dt><dd>: <NuxtLink :to="`/yazar/${b.translator.slug}`"><strong>{{ b.translator.name }}</strong></NuxtLink></dd></div>
          <div><dt>Yayınevi</dt><dd>: <strong>{{ b.publisher }}</strong></dd></div>
          <div v-if="b.series"><dt>Kitap Dizisi</dt><dd>: <NuxtLink :to="`/dizi/${b.series.slug}`"><strong>{{ b.series.name }}</strong></NuxtLink></dd></div>
          <div><dt>Yılı</dt><dd>: <strong>{{ yearOf(b.publishDate) }}</strong></dd></div>
          <div><dt>Baskı Tarihi</dt><dd>: <strong>{{ formatDateTr(b.publishDate) }}</strong></dd></div>
          <div><dt>Baskı</dt><dd>: <strong>{{ b.editionNo }}. Baskı</strong></dd></div>
          <div><dt>ISBN</dt><dd>: <strong>{{ b.isbn }}</strong></dd></div>
          <div><dt>Kapak Türü</dt><dd>: <strong>{{ b.coverType }}</strong></dd></div>
          <div><dt>Genişlik</dt><dd>: <strong>{{ formatDim(b.width) }}</strong></dd></div>
          <div><dt>Yükseklik</dt><dd>: <strong>{{ formatDim(b.height) }}</strong></dd></div>
          <div><dt>Sayfa Sayısı</dt><dd>: <strong>{{ b.pageCount }}</strong></dd></div>
        </dl>
      </article>

      <!-- Sağ: fiyat kutusu -->
      <aside class="bd__buy" aria-label="Satın alma">
        <div class="bd__price dashed-box">
          <p class="bd__list"><BaseIcon name="tag" :size="13" /> Etiket Fiyatı : <del>{{ formatPrice(b.listPrice) }} TL</del></p>
          <BaseDivider variant="dashed" :spacing="10" />
          <p class="bd__site">Kültür Kitap İnternet Sitesi Fiyatı</p>
          <BasePrice :value="b.salePrice" size="xl" class="bd__sale" />
          <p class="bd__discount">%{{ b.discountRate }} indirim</p>
          <BaseDivider variant="dashed" :spacing="10" />
          <template v-if="b.stock > 0">
            <div class="bd__add" :class="{ 'is-added': justAdded }">
              <label class="sr-only" for="bd-qty">Adet</label>
              <input id="bd-qty" v-model.number="qty" type="number" min="1" :max="maxQty" inputmode="numeric" :title="`1 ile ${maxQty} arasında bir sayı girin.`">
              <button type="button" :disabled="adding" @click="add">
                <BaseSpinner v-if="adding" :size="16" />
                <BaseIcon v-else :name="justAdded ? 'check' : 'basket'" :size="18" />
                {{ justAdded ? 'Sepeti Görüntüle' : 'Sepete Ekle' }}
              </button>
            </div>
            <p class="bd__stock" :class="{ 'is-low': b.stock < 10 }">
              {{ b.stock < 10 ? `Stokta son ${b.stock} adet!` : 'Stokta var' }}
              <ClientOnly><span v-if="inCartQty"> · Sepetinizde {{ inCartQty }} adet</span></ClientOnly>
            </p>
          </template>
          <p v-else class="bd__soldout"><BaseBadge variant="soldout">TÜKENDİ</BaseBadge> Bu kitap şu anda stokta bulunmuyor.</p>
          <BaseDivider variant="dashed" :spacing="6" />
          <ClientOnly>
            <ReadingListButton :book="summary" :count="b.readingListCount" />
            <template #fallback><div class="bd__rl-ph">Okuma Listeme Ekle - {{ b.readingListCount }} Kişi</div></template>
          </ClientOnly>
          <BaseDivider variant="dashed" :spacing="6" />
          <p class="bd__ship">Hafta içi saat 10:00'a kadar verilen siparişleriniz aynı gün kargoya verilmektedir.</p>
        </div>
      </aside>
    </div>

    <DataState :loading="relatedPending && !related" skeleton="none">
      <template v-if="related">
        <section v-if="related.category && related.categoryBestsellers.length" class="section">
          <SectionHeading :title="`${related.category.name} Kategorisinde En Çok Satan Kitaplar`" />
          <BookCarousel :books="related.categoryBestsellers" :label="`${related.category.name} kategorisinde en çok satanlar`" />
        </section>
        <section v-if="b.author && related.sameAuthor.length" class="section">
          <SectionHeading :title="`${b.author.name} Kitapları`" :to="`/yazar/${b.author.slug}`" />
          <BookCarousel :books="related.sameAuthor" :label="`${b.author.name} kitapları`" />
        </section>
        <section v-if="b.series && related.sameSeries.length" class="section">
          <SectionHeading :title="`${b.series.name}nden Diğer Kitaplar`" :to="`/dizi/${b.series.slug}`" />
          <BookCarousel :books="related.sameSeries" label="Aynı dizideki kitaplar" />
        </section>
      </template>
    </DataState>
    <section v-if="recent.length" class="section">
      <SectionHeading title="Son Gezdiklerim" />
      <BookCarousel :books="recent" label="Son gezdiğiniz kitaplar" />
    </section>
  </div>
</template>

<style scoped>
.bd { padding-top: 4px; }
.bd__bc { margin: 4px 0 10px; }
.bd__grid { display: grid; grid-template-columns: 250px minmax(0, 1fr) 260px; gap: 30px; align-items: start; }
.bd__series { font-variant: small-caps; letter-spacing: 0.6px; font-size: 13px; margin: 0 0 4px 16px; color: #222; }
.bd__cover { position: relative; border: 0; background: none; padding: 0 0 0 12px; cursor: zoom-in; }
.bd__cover img { width: 214px; height: auto; box-shadow: 0 10px 24px rgb(0 0 0 / 28%); }
.bd__ribbon { position: absolute; right: 18px; bottom: 30px; }
.bd__share { display: flex; align-items: center; gap: 12px; margin: 42px 0 0 8px; font-size: 13px; color: #555; }
.bd__share a:hover { color: var(--navy-700); }
.bd__sep { color: #999; }
.bd__info { background: #fff; box-shadow: 0 0 22px rgb(0 0 0 / 7%); padding: 26px 30px 30px; min-width: 0; }
.bd__title { display: flex; align-items: center; gap: 14px; justify-content: center; text-align: center; color: var(--navy-700); font-size: 20px; margin-bottom: 26px; }
.bd__title::before, .bd__title::after { content: ''; flex: 1; border-top: 2px dotted #c5c5c5; min-width: 30px; }
.bd__meta div, .bd__tech div { display: grid; grid-template-columns: 100px 1fr; font-size: 13px; margin-bottom: 18px; }
.bd__meta dt, .bd__tech dt { color: #333; }
.bd__meta dd, .bd__tech dd { margin: 0; }
.bd__author { font-size: 13.5px; }
.bd__copy { border: 0; background: none; padding: 0 2px; vertical-align: middle; }
.bd__h { font-family: var(--font-head); color: var(--navy-700); font-size: 17px; border-bottom: 1px solid #ccc; padding-bottom: 10px; margin: 40px 0 22px; }
.bd__desc h3 { font-size: 18px; margin-bottom: 16px; }
.bd__desc p { font-size: 14px; line-height: 1.65; }
.bd__bio { color: #333; }
.bd__tech { border-top: 1px solid var(--line); margin-top: 26px; padding-top: 22px; }
.bd__tech div { margin-bottom: 10px; grid-template-columns: 120px 1fr; }
.bd__tech a:hover { color: var(--navy-700); text-decoration: underline; }
.bd__buy { position: sticky; top: 14px; }
.bd__price { padding: 16px 14px; }
.bd__list { text-align: center; font-size: 12px; margin: 4px 0; }
.bd__site { text-align: center; font-size: 12px; margin: 0; }
.bd__sale { display: flex; justify-content: center; }
.bd__discount { text-align: center; font-size: 11px; color: var(--green-500); margin: 0; font-weight: 700; }
.bd__add { display: flex; background: var(--orange-500); border-radius: 3px; margin: 0 -26px 0 -4px; padding: 5px; }
.bd__add input { width: 100px; border: 0; text-align: center; font-size: 22px; font-weight: 700; color: var(--navy-700); border-radius: 2px; }
.bd__add button { flex: 1; border: 0; background: transparent; color: #fff; font-size: 17px; display: flex; align-items: center; justify-content: center; gap: 6px; padding: 8px 6px; }
.bd__add.is-added { background: var(--navy-700); }
.bd__stock { font-size: 12px; color: var(--green-500); text-align: center; margin: 8px 0 0; }
.bd__stock.is-low { color: var(--red-500); font-weight: 700; }
.bd__soldout { font-size: 13px; display: flex; gap: 8px; align-items: center; }
.bd__rl-ph { font-size: 12px; padding: 14px 4px; text-align: center; }
.bd__ship { font-size: 12.5px; font-weight: 700; margin: 4px 0; }
@media (max-width: 1100px) {
  .bd__grid { grid-template-columns: 220px 1fr; }
  .bd__buy { grid-column: 1 / -1; position: static; max-width: 420px; }
  .bd__add { margin-right: 0; }
}
@media (max-width: 760px) {
  .bd__grid { grid-template-columns: 1fr; }
  .bd__left { display: flex; flex-direction: column; align-items: center; }
  .bd__buy { order: -1; max-width: none; }
  .bd__left { order: -2; }
  .bd__info { padding: 18px 14px; }
}
</style>
