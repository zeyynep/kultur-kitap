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
          <BaseCover :src="current.coverImage" :alt="current.title" :shape="current.coverShape" box-height="320px" />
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
/* Referans: ekran genişliğinde halkalı zemin, uçlarda kare oklar, solda büyük başlık, sağda büyük kapak */
.fs { margin: 50px 0 40px; }
.fs__heading { text-align: center; font-size: 22px; margin-bottom: 22px; }
.fs__stage { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 30px; padding: 50px 5% 0; background: repeating-radial-gradient(circle at 50% 50%, #fff 0 22px, #f1f1f1 22px 44px); overflow: hidden; }
.fs__arrow { width: 46px; height: 46px; border: 0; background: #8fa3c8; color: #fff; display: grid; place-items: center; flex-shrink: 0; align-self: center; }
.fs__arrow:hover { background: var(--navy-700); }
.fs__content { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) 260px; gap: 70px; align-items: end; max-width: 1400px; margin: 0 auto; padding: 0 3%; }
.fs__text { align-self: center; padding-bottom: 30px; }
.fs__title { font-size: 42px; font-weight: 400; line-height: 1.2; color: #111; }
.fs__author { display: inline-block; margin: 6px 0 26px; font-size: 15px; }
.fs__excerpt { font-size: 15px; color: #222; max-width: 820px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.fs__cover :deep(.cover__img) { box-shadow: 0 6px 18px rgb(0 0 0 / 25%); }
.fs__dots { display: flex; justify-content: center; align-items: center; gap: 8px; padding: 18px 0 30px; background: repeating-radial-gradient(circle at 50% -260px, #fff 0 22px, #f1f1f1 22px 44px); }
.fs__dot { width: 11px; height: 11px; border-radius: 50%; border: 2px solid #8fa3c8; background: #8fa3c8; padding: 0; }
.fs__dot.is-active { width: 19px; height: 19px; background: #fff; border-color: var(--navy-700); }
@media (min-width: 1200px) {
  .fs { margin: 106px 0 0; padding-bottom: 56px; }
  .fs__heading { font-size: 22px; margin-bottom: 20px; line-height: 26px; }
  .fs__stage { display: block; height: 572px; padding: 0; background: repeating-radial-gradient(circle at 50% 62%, #fff 0, #f5f5f5 11px, #fff 22px); }
  .fs__arrow { position: absolute; top: 242px; width: 44px; height: 44px; background: #8f9fca; }
  .fs__arrow:first-child { left: 5%; }
  .fs__arrow:last-child { right: 5.5%; }
  .fs__content { display: block; position: absolute; inset: 0; max-width: none; padding: 0; }
  .fs__text { position: absolute; left: 11.9%; top: 181px; width: 62%; padding: 0; }
  .fs__title { font-size: 40px; font-weight: 600; line-height: 48px; }
  .fs__author { display: block; margin: 0 0 32px; font-size: 16px; line-height: 22px; }
  .fs__excerpt { font-size: 14.3px; line-height: 21px; margin-bottom: 13px; }
  .fs__cover { position: absolute; left: 73%; top: 117px; width: 206px; display: block; }
  .fs__text :deep(a.btn), .fs__text :deep(.btn) { height: 39px; padding: 0 27px; font-size: 15px; border-radius: 5px; }
  .fs__dots { position: relative; margin: -96px 0 0; height: 40px; padding: 0; background: transparent; z-index: 2; }
}
@media (max-width: 760px) {
  .fs__stage { padding: 24px 8px 0; gap: 8px; }
  .fs__content { grid-template-columns: 1fr; text-align: center; gap: 16px; }
  .fs__title { font-size: 26px; }
  .fs__cover { order: -1; }
  .fs__cover :deep(.cover) { height: 220px !important; }
  .fs__arrow { width: 34px; height: 34px; }
}
</style>
