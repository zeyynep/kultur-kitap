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
useHead({ titleTemplate: 'Kültür Kitap Yayınları', bodyAttrs: { class: 'is-home' } })

/** Slider kolajı ve alt bannerlar için benzersiz kapak listesi (özgün SVG kapaklar) */
const covers = computed(() => {
  const d = data.value
  if (!d) return []
  return [...new Set([...d.newBooks, ...d.bestsellers, ...d.reprints].map((b) => b.coverImage))]
})
const fanCovers = computed(() => covers.value.slice(3, 8))
</script>

<template>
  <div class="home">
    <h1 class="sr-only">Kültür Kitap Yayınları — modern klasikler, klasikler dizisi, tarih, sanat, şiir, felsefe, çocuk kitapları</h1>
    <DataState :error="error" :loading="!data && !error" @retry="refresh()">
      <template v-if="data">
        <!-- Referans: lacivert zemin üzerinde beyaz çerçeveli slider + mobil uygulama bandı -->
        <div class="home__top">
          <div class="home__frame">
            <HeroSlider :banners="data.banners" :covers="covers" />
          </div>
          <div class="home__appwrap">
            <div class="home__app">
              <svg class="home__app-phone" viewBox="0 0 64 64" aria-hidden="true">
                <rect x="20" y="12" width="22" height="40" rx="4" transform="rotate(-18 31 32)" fill="none" stroke="#fff" stroke-width="3" />
                <path d="M10 18 q-6 10 0 20 M4 14 q-9 14 0 28 M50 30 q5 9 -1 18 M56 26 q8 13 -1 26" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" />
              </svg>
              <p class="home__app-text">Yepyeni <strong>Kültür Kitap Mobil APP</strong> deneyimi için QR kodu okut!</p>
              <span class="home__app-stores">
                <span class="home__store-group">
                  <img src="/img/qr-android.svg" alt="Örnek QR kodu (Android)" width="66" height="66" loading="lazy">
                  <span class="home__store"><small>GET IT ON</small>Google Play</span>
                </span>
                <span class="home__store-group">
                  <img src="/img/qr-ios.svg" alt="Örnek QR kodu (iOS)" width="66" height="66" loading="lazy">
                  <span class="home__store"><small>Download on the</small>App Store</span>
                </span>
              </span>
            </div>
          </div>
        </div>

        <div class="container">
          <div class="home__promos">
            <PromoCard v-for="c in data.campaigns" :key="c.id" :campaign="c" />
          </div>

          <section class="section">
            <SectionHeading title="Çok Satan Kitaplarımız" to="/cok-satanlar" />
            <BookCarousel :books="data.bestsellers" label="Çok satan kitaplarımız" />
          </section>

          <CategoryTagCloud />

          <ReviewsBanner :notes="data.blog.map((p) => p.title)" />

          <section class="section">
            <SectionHeading title="Yeni Çıkan Kitaplar" to="/yeni-cikanlar" />
            <BookCarousel :books="data.newBooks" label="Yeni çıkan kitaplar" />
          </section>

          <BooksellerPromo :intro="data.booksellerIntro" />

          <section class="section">
            <SectionHeading title="Tekrar Baskılar" />
            <BookCarousel :books="data.reprints" label="Tekrar baskılar" />
          </section>
        </div>

        <FeaturedBookSlider :books="data.featured" />

        <div class="container home__blogwrap">
          <section class="section home__blogsec">
            <SectionHeading title="BLOG" to="/blog" />
            <div class="home__blog">
              <BlogCard v-for="p in data.blog" :key="p.id" :post="p" />
            </div>
          </section>
        </div>

        <!-- Referanstaki iki geniş dizi banner'ı (özgün çizim + kendi kapaklarımız) -->
        <div class="home__banners">
          <NuxtLink to="/kategori/hasan-ali-yucel-klasikleri" class="home__banner home__banner--a">
            <span class="home__spines" aria-hidden="true"><i v-for="n in 5" :key="n" /></span>
            <span class="home__banner-copy">
              <BaseLogo color="#17357f" :width="92" />
              <span class="home__banner-kicker">Klasikler Dizisi</span>
              <span class="home__banner-rule" aria-hidden="true" />
              <strong>CİLTLİ KİTAPLAR</strong>
            </span>
          </NuxtLink>
          <NuxtLink to="/kitaplar?sort=price-desc" class="home__banner home__banner--b">
            <span class="home__banner-copy home__banner-copy--left">
              <span class="home__banner-kicker">SERT KAPAKLI</span>
              <strong>KİTAPLAR</strong>
              <BaseLogo color="#7a1424" :width="80" />
            </span>
            <span class="home__fan" aria-hidden="true">
              <img v-for="(c, i) in fanCovers" :key="c" :src="c" alt="" width="150" height="214" loading="lazy" :style="{ '--i': i }">
            </span>
          </NuxtLink>
        </div>

        <div class="container home__rv">
          <RecentlyViewed />
        </div>
      </template>
    </DataState>
  </div>
</template>

<style scoped>
.home { padding-top: 0; }
.home__top { padding: 0 7px; }
.home__frame { background: #fff; }
.home__app { display: flex; align-items: center; justify-content: center; gap: 2.5%; margin-top: 14px; background: #0058a0; color: #fff; padding: 6px 4%; min-height: 64px; }
.home__app-phone { width: 62px; height: 62px; flex-shrink: 0; }
.home__app-text { margin: 0; font-size: clamp(16px, 1.85vw, 38px); line-height: 1.15; white-space: nowrap; }
.home__app-text strong { font-weight: 800; }
.home__app-stores { display: flex; align-items: center; gap: clamp(10px, 4vw, 61px); margin-left: auto; flex-shrink: 0; }
.home__app-stores img { width: clamp(46px, 4.2vw, 82px); height: auto; border: 2px solid #fff; }
.home__store-group { display: inline-flex; align-items: center; gap: 8px; }
.home__store { white-space: nowrap; display: inline-flex; flex-direction: column; justify-content: center; background: #000; color: #fff; border: 1px solid #a6a6a6; border-radius: 6px; padding: 3px 12px 4px; font-size: clamp(12px, 1.05vw, 20px); font-weight: 600; line-height: 1.05; }
.home__store small { font-size: 0.45em; font-weight: 400; text-transform: uppercase; letter-spacing: 0.3px; }
.home__promos { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2.7%; margin: 48px 0 70px; padding: 0 0.8%; }
.home__blog { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 30px; }
.home__banners { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 30px 10px 60px; }
.home__banner { position: relative; display: flex; align-items: center; overflow: hidden; aspect-ratio: 3.4; border: 10px solid #fff; box-shadow: 0 0 0 1px #ddd, 0 2px 8px rgb(0 0 0 / 15%); transition: box-shadow 0.2s; }
.home__banner:hover { box-shadow: 0 0 0 1px #ccc, 0 6px 18px rgb(0 0 0 / 22%); }
.home__banner--a { background: linear-gradient(90deg, #d9d2c4, #f3f0ea 40%, #ece8e1); color: #17357f; justify-content: center; }
.home__banner--b { background: radial-gradient(120% 140% at 30% 40%, #f6ecec, #e3c9cb 70%); color: #7a1424; }
.home__banner-copy { position: relative; display: flex; flex-direction: column; align-items: center; gap: 6px; margin-left: 18%; }
.home__banner-copy--left { align-items: flex-start; margin-left: 9%; gap: 0; }
.home__banner-kicker { font-size: clamp(16px, 1.9vw, 36px); font-weight: 700; line-height: 1.1; }
.home__banner-rule { width: 90%; height: 2px; background: linear-gradient(90deg, transparent, #a08a5e, transparent); margin: 6px 0; }
.home__banner strong { font-size: clamp(24px, 2.9vw, 56px); font-weight: 800; letter-spacing: 1px; line-height: 1.05; }
.home__banner-copy--left :deep(.logo) { margin-top: 14px; }
/* sol: ciltli kitap sırtları */
.home__spines { position: absolute; left: 0; top: 0; bottom: 0; width: 30%; display: flex; gap: 3px; align-items: stretch; }
.home__spines i { flex: 1; background: linear-gradient(90deg, #7d1010, #b9201f 40%, #8a1414); box-shadow: inset -3px 0 6px rgb(0 0 0 / 30%); position: relative; }
.home__spines i:nth-child(even) { background: linear-gradient(90deg, #d8cfbd, #f4efe4 45%, #cfc4ae); }
.home__spines i::before, .home__spines i::after { content: ''; position: absolute; left: 12%; right: 12%; height: 3px; background: #c9a24a; }
.home__spines i::before { top: 16%; }
.home__spines i::after { bottom: 16%; }
/* sağ: yelpaze şeklinde kapaklar */
.home__fan { position: absolute; right: 4%; bottom: -6%; height: 105%; width: 52%; }
.home__fan img { position: absolute; bottom: 0; height: 100%; width: auto; aspect-ratio: 150 / 214; object-fit: cover; right: calc(var(--i) * 15%); transform: rotate(calc(8deg - var(--i) * 4deg)); transform-origin: bottom center; box-shadow: -6px 4px 14px rgb(0 0 0 / 35%); }
@media (min-width: 1200px) {
  .home__top { padding: 0 2.5%; }
  .home__frame { padding: 7px; border-radius: 12px; }
  .home__appwrap { padding: 0 7px; }
  .home__app { margin-top: 8px; padding: 0 47px 0 46px; min-height: 76px; height: 76px; gap: 0; justify-content: flex-start; }
  .home__app-phone { width: 66px; height: 66px; margin-right: 18px; }
  .home__app-text { font-size: 25px; font-weight: 300; }
  .home__app-text strong { font-weight: 700; }
  .home__app-stores { gap: 61px; }
  .home__app-stores img { width: 64px; height: 64px; border: 0; }
  .home__store { width: 101px; height: 30px; padding: 0 4px 0 20px; border-radius: 5px; font-size: 12px; }
  .is-home .page-shell .container.home__blogwrap, .is-home .page-shell .container.home__rv { padding-left: 2.5%; padding-right: 2.5%; }
  .home__rv { margin-top: 123px; }
  .home__rv :deep(.section-title) { font-size: 22px; }
  .home__blogsec { margin-bottom: 0; }
  .home__banners { margin: 86px 18px 0 10px; }
  .home__banner { aspect-ratio: 693 / 224; }
  .home__blogsec { margin-top: 121px; }
  .home__blogsec :deep(.section-title) { font-size: 22px; }
  .home__blog { margin-top: 69px; gap: 0; }
  .home__promos { margin: 52px 0 95px; padding: 0 10px; gap: 40px; }
}
@media (max-width: 1023px) {
  .home__promos { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; padding: 0; }
  .home__blog { grid-template-columns: 1fr; gap: 40px; }
  .home__store { display: none; }
  .home__app { justify-content: center; }
  .home__app-text { white-space: normal; font-size: 16px; }
  .home__banners { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .home__app-stores { display: none; }
  .home__app-phone { width: 40px; height: 40px; }
  .home__app-text { font-size: 14px; }
}
</style>
