<script setup lang="ts">
/** "Kitapçılarımız Öneriyor" seçki kartı */
import type { BookSummary } from '~/types'

defineProps<{ rank: number; book: BookSummary; note: string; bookstore: string; excerpt: string }>()
const { addToCart, adding } = useCart()
</script>

<template>
  <article class="pick">
    <NuxtLink :to="`/kitap/${book.slug}`" class="pick__cover" tabindex="-1">
      <BaseCover :src="book.coverImage" :alt="book.title" :shape="book.coverShape" box-height="230px" />
    </NuxtLink>
    <div class="pick__body">
      <span class="pick__rank">{{ rank }}</span>
      <h3 class="pick__title"><NuxtLink :to="`/kitap/${book.slug}`">{{ book.title }}</NuxtLink></h3>
      <AuthorLink v-if="book.author" :name="book.author.name" :slug="book.author.slug" class="pick__author" />
      <p class="pick__excerpt">{{ excerpt }}</p>
      <blockquote class="pick__note">“{{ note }}”<cite>— {{ bookstore }}</cite></blockquote>
      <div class="pick__foot">
        <BasePrice :value="book.salePrice" />
        <BaseButton :disabled="book.stock <= 0" :loading="adding === book.id" @click="addToCart(book)">{{ book.stock > 0 ? 'ŞİMDİ SATIN AL' : 'TÜKENDİ' }}</BaseButton>
      </div>
    </div>
  </article>
</template>

<style scoped>
.pick { display: grid; grid-template-columns: 170px 1fr; gap: 24px; padding: 24px; background: #fff; border-radius: 10px; box-shadow: var(--shadow-card); }
.pick__rank { display: inline-grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--orange-500); color: #fff; font-weight: 700; font-family: var(--font-head); font-size: 18px; }
.pick__title { font-family: var(--font-head); color: var(--navy-500); font-size: 22px; margin: 10px 0 4px; }
.pick__author { font-size: 13px; }
.pick__excerpt { font-size: 13px; color: #444; margin: 10px 0; }
.pick__note { margin: 0 0 14px; padding: 10px 14px; border-left: 3px solid var(--orange-500); background: #fafafa; font-style: italic; font-size: 13px; color: #333; }
.pick__note cite { display: block; font-style: normal; font-weight: 700; color: var(--navy-700); margin-top: 6px; font-size: 12px; }
.pick__foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
@media (max-width: 640px) { .pick { grid-template-columns: 1fr; } }
</style>
