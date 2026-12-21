<script setup lang="ts">
/** Sepet satırı: masaüstünde tablo satırı, mobilde kart (referanstaki gibi) */
import type { BookSummary } from '~/types'

const props = defineProps<{ book: BookSummary; quantity: number }>()
const emit = defineEmits<{ (e: 'update', q: number): void; (e: 'remove'): void }>()
const qty = computed({
  get: () => props.quantity,
  set: (v: number) => emit('update', v)
})
const lineTotal = computed(() => roundMoney(props.book.salePrice * props.quantity))
</script>

<template>
  <tr class="ci">
    <td class="ci__img">
      <NuxtLink :to="`/kitap/${book.slug}`"><img :src="book.coverImage" :alt="book.title" width="40" height="64" loading="lazy"></NuxtLink>
    </td>
    <td class="ci__title">
      <NuxtLink :to="`/kitap/${book.slug}`">{{ book.title }}</NuxtLink>
      <small v-if="book.author" class="ci__author">{{ book.author.name }}</small>
      <span class="ci__mobile-meta">İndirim : <strong>%{{ book.discountRate }}</strong><br>Fiyatı : <strong>{{ formatPrice(book.salePrice) }}</strong> TL</span>
    </td>
    <td class="ci__num ci__hide-m">{{ formatPrice(book.listPrice) }} ₺</td>
    <td class="ci__num ci__hide-m"><strong>%{{ book.discountRate }}</strong></td>
    <td class="ci__num ci__hide-m">{{ formatPrice(book.salePrice) }} ₺</td>
    <td class="ci__qty">
      <QuantitySelector v-model="qty" :max="Math.max(1, Math.min(book.stock, 99))" :label="`${book.title} adedi`" />
      <small v-if="book.stock < 10" class="ci__stock">Son {{ book.stock }} adet</small>
    </td>
    <td class="ci__total">
      <strong class="ci__hide-m">{{ formatPrice(lineTotal) }} ₺</strong>
      <button type="button" class="ci__remove" :aria-label="`${book.title} ürününü sepetten çıkar`" @click="emit('remove')">
        <BaseIcon name="trash" :size="18" />
      </button>
    </td>
  </tr>
</template>

<style scoped>
.ci { background: #f0f0f0; }
.ci td { padding: 12px 10px; border-bottom: 4px solid #fff; vertical-align: middle; }
.ci__img img { width: 40px; height: auto; box-shadow: 0 1px 3px rgb(0 0 0 / 25%); }
.ci__title a { font-weight: 700; color: #666; font-size: 14px; }
.ci__title a:hover { color: var(--navy-700); }
.ci__author { display: block; color: var(--author); font-size: 11px; }
.ci__mobile-meta { display: none; font-size: 12px; color: #666; margin-top: 4px; }
.ci__num { text-align: center; font-size: 13px; white-space: nowrap; }
.ci__qty { text-align: center; }
.ci__stock { display: block; color: var(--red-500); font-size: 11px; margin-top: 4px; }
.ci__total { text-align: right; white-space: nowrap; font-size: 17px; }
.ci__remove { border: 0; background: transparent; color: #e15050; margin-left: 8px; vertical-align: middle; padding: 4px; }
.ci__remove:hover { color: var(--red-500); }
@media (max-width: 760px) {
  .ci__hide-m { display: none; }
  .ci__mobile-meta { display: block; }
  .ci { background: #fff; }
  .ci td { border-bottom: 1px solid var(--line); padding: 10px 6px; }
}
</style>
