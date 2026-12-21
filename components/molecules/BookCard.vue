<script setup lang="ts">
/**
 * Kitap kartı — referanstaki kart: beyaz kutu, alta hizalı kapak, ortalı 2 satır başlık,
 * turuncu küçük yazar adı, lacivert fiyat ve gri "Sepete Ekle" (hover'da turuncu).
 */
import type { BookSummary } from '~/types'

const props = withDefaults(defineProps<{ book: BookSummary; eager?: boolean; compact?: boolean }>(), { eager: false, compact: false })
const { addToCart, adding } = useCart()
const cart = useCartStore()
const hydrated = useHydrated()
const inCart = computed(() => hydrated.value && cart.quantityOf(props.book.id) > 0)
const soldOut = computed(() => props.book.stock <= 0)
const ribbon = computed(() => (props.book.coverType === 'Sert Kapak' ? 'SERT KAPAK' : props.book.coverType === 'Ciltli' ? 'CİLTLİ' : ''))
const detailUrl = computed(() => `/kitap/${props.book.slug}`)
</script>

<template>
  <article class="book-card" :class="{ 'book-card--compact': compact, 'book-card--soldout': soldOut }">
    <NuxtLink :to="detailUrl" class="book-card__cover" :aria-label="`${book.title} kitabının detayı`" tabindex="-1">
      <BaseCover :src="book.coverImage" :alt="book.title" :shape="book.coverShape" :eager="eager" :box-height="compact ? '170px' : '200px'" />
      <BaseBadge v-if="ribbon" variant="ribbon" class="book-card__ribbon">{{ ribbon }}</BaseBadge>
      <BaseBadge v-if="soldOut" variant="soldout" class="book-card__soldout">TÜKENDİ</BaseBadge>
    </NuxtLink>
    <h3 class="book-card__title">
      <NuxtLink :to="detailUrl" :title="book.title">{{ book.title }}</NuxtLink>
    </h3>
    <AuthorLink v-if="book.author" :name="book.author.name" :slug="book.author.slug" class="book-card__author" />
    <span v-else class="book-card__author book-card__author--empty" aria-hidden="true">&nbsp;</span>
    <div class="book-card__price">
      <BasePrice :value="book.salePrice" :size="compact ? 'sm' : 'md'" />
    </div>
    <button
      v-if="!soldOut"
      type="button"
      class="book-card__add"
      :class="{ 'is-in-cart': inCart }"
      :disabled="adding === book.id"
      @click="addToCart(book)"
    >
      {{ adding === book.id ? 'Ekleniyor…' : 'Sepete Ekle' }}
    </button>
    <span v-else class="book-card__add book-card__add--placeholder">Stokta yok</span>
  </article>
</template>

<style scoped>
.book-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 8px 16px rgb(0 0 0 / 9%);
  padding: 0 7px 6px;
  text-align: center;
  height: 100%;
  min-width: 0;
}
.book-card__cover { position: relative; display: block; width: 100%; }
.book-card__ribbon { position: absolute; right: -7px; bottom: 10px; }
.book-card__soldout { position: absolute; left: 0; top: 0; }
.book-card__title {
  margin: 9px 2px 0;
  font-size: 13px;
  font-weight: 700;
  color: #3a3a3a;
  line-height: 18px;
  height: 36px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  word-break: break-word;
}
.book-card__title a:hover { color: var(--navy-700); }
.book-card__author { font-size: 9px; line-height: 14px; margin-top: 0; min-height: 14px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.book-card__price { margin: 8px 0 2px; line-height: 30px; }
.book-card__add {
  margin-top: auto;
  width: 100%;
  border: 0;
  background: var(--grey-btn);
  color: #333;
  font-size: 11.5px;
  line-height: 17px;
  padding: 4px 0;
  border-radius: 2px;
  transition: background-color 0.15s, color 0.15s;
}
.book-card__add:hover:not(:disabled) { background: var(--orange-500); color: #fff; }
.book-card__add.is-in-cart { box-shadow: inset 0 -2px 0 var(--orange-500); }
.book-card__add--placeholder { display: block; background: transparent; color: #999; font-size: 12px; }
.book-card--soldout .book-card__cover :deep(img) { filter: grayscale(0.35); opacity: 0.85; }
.book-card--compact .book-card__title { font-size: 13px; }
</style>
