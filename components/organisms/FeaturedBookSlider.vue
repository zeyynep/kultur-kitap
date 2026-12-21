<script setup lang="ts">
/** Ana sayfanın alt kısmındaki büyük kitap slider'ı: başlık, yazar, kısa açıklama, "DETAY" ve kapak */
import type { BookSummary } from '~/types'

const props = defineProps<{ books: (BookSummary & { excerpt: string })[] }>()
const index = ref(0)
const current = computed(() => props.books[index.value])
function go(i: number) {
  index.value = (i + props.books.length) % props.books.length
}
</script>

<template>
  <section v-if="current" class="fs" aria-label="Sıradaki kitabı seçmenize yardımcı olalım">
    <h2 class="section-title fs__heading">Sıradaki kitabı seçmenize yardımcı olalım</h2>
    <div class="fs__stage">
      <button type="button" class="fs__arrow" aria-label="Önceki kitap" @click="go(index - 1)"><BaseIcon name="chevron-left" :size="20" /></button>
      <div class="fs__content">
        <div class="fs__text">
          <h3 class="fs__title">{{ current.title }}</h3>
          <AuthorLink v-if="current.author" :name="current.author.name" :slug="current.author.slug" class="fs__author" />
          <p class="fs__excerpt">{{ current.excerpt }}</p>
          <BaseButton :to="`/kitap/${current.slug}`">DETAY</BaseButton>
        </div>
        <NuxtLink :to="`/kitap/${current.slug}`" class="fs__cover" tabindex="-1">
          <BaseCover :src="current.coverImage" :alt="current.title" :shape="current.coverShape" box-height="220px" />
        </NuxtLink>
      </div>
      <button type="button" class="fs__arrow" aria-label="Sonraki kitap" @click="go(index + 1)"><BaseIcon name="chevron-right" :size="20" /></button>
    </div>
    <div class="fs__dots">
      <button v-for="(b, i) in books" :key="b.id" type="button" class="fs__dot" :class="{ 'is-active': i === index }" :aria-label="`${b.title}`" :aria-pressed="i === index" @click="go(i)" />
    </div>
  </section>
</template>

<style scoped>
.fs { background: repeating-radial-gradient(circle at 50% 40%, #fff 0 18px, #f3f3f3 18px 36px); padding: 30px 0 34px; margin: 0 -16px; }
.fs__heading { text-align: center; font-size: 22px; margin-bottom: 28px; }
.fs__stage { display: flex; align-items: center; gap: 30px; max-width: 980px; margin: 0 auto; padding: 0 16px; }
.fs__arrow { width: 46px; height: 46px; border: 0; background: #8fa3c8; color: #fff; display: grid; place-items: center; flex-shrink: 0; }
.fs__arrow:hover { background: var(--navy-700); }
.fs__content { flex: 1; display: grid; grid-template-columns: 1fr 200px; gap: 40px; align-items: center; background: rgb(255 255 255 / 70%); padding: 10px 0; }
.fs__title { font-size: 40px; font-weight: 400; line-height: 1.2; color: #111; }
.fs__author { margin: 8px 0 22px; font-size: 14px; }
.fs__excerpt { font-size: 14.5px; color: #222; max-width: 500px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.fs__dots { display: flex; justify-content: center; gap: 8px; margin-top: 20px; }
.fs__dot { width: 12px; height: 12px; border-radius: 50%; border: 2px solid #8fa3c8; background: #8fa3c8; padding: 0; }
.fs__dot.is-active { width: 20px; height: 20px; background: #fff; border-color: var(--navy-700); }
@media (max-width: 760px) {
  .fs__content { grid-template-columns: 1fr; text-align: center; }
  .fs__title { font-size: 26px; }
  .fs__cover { order: -1; }
  .fs__stage { gap: 8px; }
  .fs__arrow { width: 34px; height: 34px; }
}
</style>
