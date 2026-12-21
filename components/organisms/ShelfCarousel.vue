<script setup lang="ts">
/**
 * "Yeni Çıkanlar" sayfasındaki raf görünümlü kitap slider'ı (referans): kapaklar bir rafın üzerinde durur,
 * rafın altında lacivert başlık, turuncu yazar, gri fiyat ve "Sepete Ekle" düğmesi yer alır.
 * Raf süslemesi sabittir; yalnızca kitaplar kayar (CSS scroll-snap + oklar).
 */
import type { BookSummary } from '~/types'

defineProps<{ books: BookSummary[]; label: string }>()
const { addToCart, adding } = useCart()
const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)

function update() {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft <= 4
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
}
function scrollBy(dir: 1 | -1) {
  track.value?.scrollBy({ left: dir * Math.max((track.value?.clientWidth ?? 300) - 135, 135), behavior: 'smooth' })
}
function ribbon(b: BookSummary): string {
  return b.coverType === 'Sert Kapak' ? 'SERT KAPAK' : b.coverType === 'Ciltli' ? 'CİLTLİ' : ''
}
onMounted(() => {
  update()
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => window.removeEventListener('resize', update))
</script>

<template>
  <div class="shelf" role="region" :aria-label="label">
    <div class="shelf__deco" aria-hidden="true">
      <span class="shelf__top" />
      <span class="shelf__board" />
      <span class="shelf__shadow" />
    </div>
    <button type="button" class="shelf__arrow shelf__arrow--prev" :disabled="atStart" aria-label="Önceki kitaplar" @click="scrollBy(-1)">❬</button>
    <div ref="track" class="shelf__track" tabindex="0" @scroll.passive="update">
      <article v-for="(b, i) in books" :key="b.id" class="shelf__item" :class="{ 'is-soldout': b.stock <= 0 }">
        <NuxtLink :to="`/kitap/${b.slug}`" class="shelf__cover" tabindex="-1" :aria-label="`${b.title} kitabının detayı`">
          <BaseCover :src="b.coverImage" :alt="b.title" :shape="b.coverShape" :eager="i < 5" box-height="190px" />
          <BaseBadge v-if="ribbon(b)" variant="ribbon" class="shelf__ribbon">{{ ribbon(b) }}</BaseBadge>
          <BaseBadge v-if="b.stock <= 0" variant="soldout" class="shelf__soldout">TÜKENDİ</BaseBadge>
        </NuxtLink>
        <h3 class="shelf__title"><NuxtLink :to="`/kitap/${b.slug}`" :title="b.title">{{ b.title }}</NuxtLink></h3>
        <AuthorLink v-if="b.author" :name="b.author.name" :slug="b.author.slug" class="shelf__author" />
        <span v-else class="shelf__author" aria-hidden="true">&nbsp;</span>
        <BasePrice :value="b.salePrice" class="shelf__price" />
        <button v-if="b.stock > 0" type="button" class="shelf__add" :disabled="adding === b.id" @click="addToCart(b)">
          {{ adding === b.id ? 'Ekleniyor…' : 'Sepete Ekle' }}
        </button>
      </article>
    </div>
    <button type="button" class="shelf__arrow shelf__arrow--next" :disabled="atEnd" aria-label="Sonraki kitaplar" @click="scrollBy(1)">❭</button>
  </div>
</template>

<style scoped>
.shelf { position: relative; padding: 0 44px; margin: 30px 0 10px; }
/* Raf: üst yüzey (perspektifli gri), mavi çerçeveli beyaz tahta, altında solan gölge */
.shelf__deco { position: absolute; left: 0; right: 0; top: 178px; pointer-events: none; z-index: 0; }
.shelf__top { display: block; height: 14px; margin: 0 1px; background: #ebebeb; clip-path: polygon(1.6% 0, 98.4% 0, 100% 100%, 0 100%); }
.shelf__board { display: block; height: 20px; background: #fff; border: 1px solid #8aa5d8; box-shadow: 0 2px 4px rgb(0 0 0 / 8%); }
.shelf__shadow { display: block; height: 90px; margin: 0 2px; background: linear-gradient(#f3f3f3, rgb(255 255 255 / 0%)); clip-path: polygon(0 0, 100% 0, 94% 100%, 6% 100%); }
.shelf__track { position: relative; z-index: 1; display: flex; gap: 0; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding-top: 8px; }
.shelf__track::-webkit-scrollbar { display: none; }
.shelf__item { flex: 0 0 135px; width: 135px; min-width: 0; scroll-snap-align: start; display: flex; flex-direction: column; align-items: center; text-align: center; padding: 0 8px 6px; }
.shelf__cover { position: relative; display: block; width: 100%; height: 190px; }
.shelf__cover :deep(.cover__img) { box-shadow: 0 0 8px rgb(0 0 0 / 22%); }
.shelf__ribbon { position: absolute; right: -8px; bottom: 16px; }
.shelf__soldout { position: absolute; left: 0; top: 0; }
.shelf__title { margin: 44px 0 0; font-size: 13px; font-weight: 700; line-height: 17px; height: 34px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; color: var(--navy-500); }
.shelf__title a:hover { text-decoration: underline; }
.shelf__author { font-size: 10px; min-height: 15px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.shelf__price { margin: 14px 0 6px; }
.shelf__price :deep(.price__whole), .shelf__price :deep(.price__cents), .shelf__price :deep(.price__cur) { color: #555; }
.shelf__price :deep(.price__whole) { font-size: 18px; }
.shelf__price :deep(.price__cents), .shelf__price :deep(.price__cur) { font-size: 13px; }
.shelf__add { width: 100%; border: 0; background: var(--grey-btn); color: #333; font-size: 13px; padding: 3px 0; border-radius: 2px; }
.shelf__add:hover:not(:disabled) { background: var(--orange-500); color: #fff; }
.shelf__arrow { position: absolute; top: 120px; z-index: 2; border: 0; background: transparent; font-size: 44px; line-height: 1; color: #111; padding: 0 2px; }
.shelf__arrow:disabled { opacity: 0.15; cursor: default; }
.shelf__arrow--prev { left: 4px; }
.shelf__arrow--next { right: 4px; }
.is-soldout .shelf__cover :deep(img) { filter: grayscale(0.35); opacity: 0.85; }
@media (max-width: 560px) {
  .shelf { padding: 0 6px; }
  .shelf__arrow { display: none; }
  .shelf__item { flex-basis: 128px; }
}
</style>
