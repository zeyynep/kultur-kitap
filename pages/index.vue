<script setup lang="ts">
/** Ana sayfa — bölüm sırası referanstaki gerçek sıralamaya göre (bkz. REFERENCE-ANALYSIS.md §3) */
import type { Banner, BlogPost, BookSummary, Campaign } from '~/types'

interface HomeData {
  banners: Banner[]
  campaigns: Campaign[]
  bestsellers: BookSummary[]
  newBooks: BookSummary[]
  reprints: BookSummary[]
  featured: (BookSummary & { excerpt: string })[]
  blog: BlogPost[]
  booksellerIntro: string
}

const { data, error, refresh } = await useApiData<HomeData>('home', '/api/home')
usePageSeo({
  title: 'Anasayfa',
  description: 'Modern klasikler, Hasan Âli Yücel Klasikleri, tarih, sanat, şiir, felsefe, çocuk kitapları ve daha fazlası. Kültür Kitap Yayınları (eğitim projesi).'
})
useHead({ titleTemplate: 'Kültür Kitap Yayınları' })
</script>

<template>
  <div class="home">
    <h1 class="sr-only">Kültür Kitap Yayınları — modern klasikler, klasikler dizisi, tarih, sanat, şiir, felsefe, çocuk kitapları</h1>
    <DataState :error="error" :loading="!data && !error" @retry="refresh()">
      <template v-if="data">
        <HeroSlider :banners="data.banners" />

        <NuxtLink to="/sik-sorulan-sorular" class="home__app" aria-label="Mobil deneyim hakkında">
          <BaseIcon name="phone" :size="30" />
          <span>Yepyeni <strong>Kültür Kitap</strong> deneyimi: üye olun, okuma listenizi oluşturun!</span>
        </NuxtLink>

        <div class="container">
          <div class="home__promos">
            <PromoCard v-for="c in data.campaigns" :key="c.id" :campaign="c" />
          </div>

          <section class="section">
            <SectionHeading title="Çok Satan Kitaplarımız" to="/cok-satanlar" />
            <BookCarousel :books="data.bestsellers" label="Çok satan kitaplarımız" />
          </section>

          <NuxtLink to="/blog" class="home__reviews">
            <span class="home__reviews-text">Kültür Kitap’tan <strong>Kitap Yorumlarımız…</strong></span>
            <span class="home__reviews-cta">ŞİMDİ OKUMAYA BAŞLA ↘</span>
          </NuxtLink>

          <section class="section">
            <SectionHeading title="Yeni Çıkan Kitaplar" to="/yeni-cikanlar" />
            <BookCarousel :books="data.newBooks" label="Yeni çıkan kitaplar" />
          </section>
        </div>

        <BooksellerPromo :intro="data.booksellerIntro" />

        <div class="container">
          <section class="section">
            <SectionHeading title="Tekrar Baskılar" />
            <BookCarousel :books="data.reprints" label="Tekrar baskılar" />
          </section>

          <FeaturedBookSlider :books="data.featured" />

          <section class="section">
            <SectionHeading title="BLOG" to="/blog" />
            <div class="home__blog">
              <BlogCard v-for="p in data.blog" :key="p.id" :post="p" />
            </div>
          </section>

          <div class="home__banners">
            <NuxtLink to="/kategori/hasan-ali-yucel-klasikleri" class="home__banner home__banner--a"><span>Klasikler Dizisi</span><strong>CİLTLİ KİTAPLAR</strong></NuxtLink>
            <NuxtLink to="/kitaplar?sort=price-desc" class="home__banner home__banner--b"><span>Sert Kapaklı</span><strong>KİTAPLAR</strong></NuxtLink>
          </div>
        </div>
      </template>
    </DataState>
  </div>
</template>

<style scoped>
.home { padding-top: 0; }
.home__app { display: flex; align-items: center; justify-content: center; gap: 16px; margin: 14px 7px 0; background: #1659a8; color: #fff; padding: 12px 16px; font-size: 22px; }
.home__app strong { font-weight: 700; }
.home__promos { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 40px; margin: 48px 0 20px; }
.home__reviews { display: flex; flex-direction: column; justify-content: center; min-height: 124px; padding: 18px 40px 18px 34%; background: linear-gradient(90deg, #f3f0ff, #e7eefc); border-radius: 4px; position: relative; overflow: hidden; }
.home__reviews::before { content: ''; position: absolute; left: 4%; top: 18px; width: 22%; height: 90px; background: radial-gradient(circle at 30% 40%, #f2b8a2 0 16px, transparent 17px), radial-gradient(circle at 65% 45%, #8aa6d6 0 16px, transparent 17px), linear-gradient(#6fa38f, #6fa38f) 10% 80% / 80% 26px no-repeat; }
.home__reviews-text { font-size: 30px; color: var(--navy-700); }
.home__reviews-cta { align-self: flex-end; color: var(--navy-700); font-weight: 700; font-size: 13px; }
.home__blog { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 30px; }
.home__banners { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 30px 0 70px; }
.home__banner { display: flex; flex-direction: column; justify-content: center; padding: 30px 40px; min-height: 160px; border: 10px solid #fff; box-shadow: 0 2px 10px rgb(0 0 0 / 15%); }
.home__banner span { font-size: 15px; }
.home__banner strong { font-size: 30px; font-family: var(--font-head); }
.home__banner--a { background: linear-gradient(90deg, #e9e4da, #fff); color: var(--navy-700); }
.home__banner--b { background: linear-gradient(90deg, #f6e9e9, #e8d0d0); color: #8a1220; }
@media (max-width: 1023px) {
  .home__promos { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  .home__blog { grid-template-columns: 1fr; gap: 40px; }
  .home__reviews { padding-left: 24px; }
  .home__reviews::before { display: none; }
  .home__reviews-text { font-size: 22px; }
  .home__app { font-size: 15px; }
}
@media (max-width: 560px) {
  .home__banners { grid-template-columns: 1fr; }
}
</style>
