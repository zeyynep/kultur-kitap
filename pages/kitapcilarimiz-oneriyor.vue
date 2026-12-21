<script setup lang="ts">
/** Kitapçılarımız Öneriyor — aylık seçki: yetişkin ve çocuk grupları, numaralı kartlar */
import type { BooksellerPick, BookSummary } from '~/types'

type Pick = BooksellerPick & { book: BookSummary; excerpt: string }
const { data, pending, error, refresh } = await useApiData<{ month: string; intro: string; picks: Pick[] }>('recommendations', '/api/recommendations')
const adult = computed(() => (data.value?.picks ?? []).filter((p) => p.group === 'yetiskin').sort((a, b) => a.rank - b.rank))
const child = computed(() => (data.value?.picks ?? []).filter((p) => p.group === 'cocuk').sort((a, b) => a.rank - b.rank))
usePageSeo({ title: 'Kitapçılarımız Öneriyor', description: 'Kitapçılarımızın her ay yeni çıkan kitaplar arasından yaptığı seçki.' })
</script>

<template>
  <div class="container ko">
    <Breadcrumb :items="[{ label: 'Kitapçılarımız Öneriyor' }]" />
    <DataState :loading="pending && !data" :error="error" @retry="refresh()">
      <template v-if="data">
        <header class="ko__head">
          <h1 class="page-title">Kitapçılarımız Öneriyor</h1>
          <h2 class="ko__sub">Kitapçılarımız {{ data.month }} ayının yetişkin ve çocuk kitaplarını okuyarak favorilerini seçti!</h2>
          <p>{{ data.intro }} Okumanın en güvenilir yolu, kitapçınızın rehberliğinden geçer!</p>
        </header>
        <section class="ko__group">
          <h2 class="section-title">Yetişkin Kitapları</h2>
          <div class="ko__list"><BookstorePickCard v-for="p in adult" :key="p.id" :rank="p.rank" :book="p.book" :note="p.note" :bookstore="p.bookstore" :excerpt="p.excerpt" /></div>
        </section>
        <section class="ko__group">
          <h2 class="section-title">Çocuk Kitapları</h2>
          <div class="ko__list"><BookstorePickCard v-for="p in child" :key="p.id" :rank="p.rank" :book="p.book" :note="p.note" :bookstore="p.bookstore" :excerpt="p.excerpt" /></div>
        </section>
      </template>
    </DataState>
  </div>
</template>

<style scoped>
.ko__head { max-width: 900px; margin-bottom: 30px; }
.ko__sub { font-size: 17px; font-weight: 600; color: #333; margin-bottom: 10px; }
.ko__group { margin-bottom: 40px; }
.ko__group .section-title { margin-bottom: 18px; }
.ko__list { display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: 20px; }
@media (max-width: 560px) { .ko__list { grid-template-columns: 1fr; } }
</style>
