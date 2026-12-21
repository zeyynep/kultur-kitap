<script setup lang="ts">
/**
 * "Öne Çıkan Kategorilerimiz" etiket bulutu — referanstaki gibi farklı boyut ve renklerde "#Kategori" bağlantıları.
 * Boyut (1–5) kategorinin öne çıkarılma derecesini, ton ise referanstaki dört rengi temsil eder.
 */
interface CloudTag { slug: string; name: string; fs: number; color: string }

/** Referanstaki boyut (px) ve renkler: her etiketin kendi yazı boyutu ve tonu vardır */
const tags: CloudTag[] = [
  { slug: 'hasan-ali-yucel-klasikleri', name: 'Hasan Âli Yücel Klasikleri', fs: 23.5, color: '#c4573b' },
  { slug: '100-temel-eser', name: '100 Temel Eser', fs: 25.4, color: '#4a3f6e' },
  { slug: 'cocuk-okul-oncesi', name: 'Çocuk - Okul Öncesi', fs: 22.7, color: '#123b8c' },
  { slug: 'modern-klasikler', name: 'Modern Klasikler', fs: 33.3, color: '#263d82' },
  { slug: 'cagdas-dunya-edebiyati', name: 'Çağdaş Dünya Edebiyatı', fs: 28.4, color: '#774560' },
  { slug: 'turk-edebiyati-klasikleri', name: 'Türk Edebiyatı Klasikleri', fs: 26.9, color: '#c0583c' },
  { slug: 'biyografi', name: 'Biyografi', fs: 17.4, color: '#5a3e62' },
  { slug: '21-yuzyil-kitapligi', name: '21.Yüzyıl Kitaplığı', fs: 15.8, color: '#e0602a' },
  { slug: 'is-cocuk-klasikleri', name: 'Çocuk Klasikleri', fs: 35.4, color: '#3a3f7a' },
  { slug: 'cocuk-okul-cagi', name: 'Çocuk - Okul Çağı', fs: 18.7, color: '#4d3f6b' },
  { slug: 'kilavuz-dizisi', name: 'Kılavuz Dizisi', fs: 23.5, color: '#a14d4a' },
  { slug: 'ataturk', name: 'Atatürk', fs: 18.8, color: '#e0602a' },
  { slug: 'bilim-dizisi', name: 'Bilim Dizisi', fs: 27.4, color: '#964e52' },
  { slug: 'modern-turk-edebiyati-klasikleri', name: 'Modern Türk Edebiyatı Klasikleri', fs: 33.1, color: '#8d4a50' },
  { slug: 'ani', name: 'Anı', fs: 18.4, color: '#d9582f' },
  { slug: 'inceleme-arastirma', name: 'İnceleme Araştırma', fs: 27.6, color: '#bb583e' },
  { slug: 'tarih', name: 'Tarih', fs: 21.7, color: '#a24c4f' },
  { slug: 'turk-edebiyati', name: 'Türk Edebiyatı', fs: 27.8, color: '#884a58' }
]
</script>

<template>
  <section class="tc" aria-labelledby="tc-title">
    <h2 id="tc-title" class="tc__title">Öne Çıkan Kategorilerimiz</h2>
    <div class="tc__cloud">
      <span class="tc__blob" aria-hidden="true" />
      <NuxtLink v-for="t in tags" :key="t.slug" :to="`/kategori/${t.slug}`" class="tc__tag" :style="{ '--fs': `${t.fs}px`, color: t.color }">#{{ t.name }}</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.tc { margin: 90px 0 54px; }
.tc__title { font-family: var(--font-head); font-size: 22px; font-weight: 700; color: var(--navy-500); text-align: center; padding-bottom: 8px; border-bottom: 1px solid #e3e3e3; }
.tc__cloud { position: relative; display: flex; flex-wrap: wrap; justify-content: center; align-items: baseline; gap: 0 11px; padding: 43px 0 10px; }
.tc__blob { position: absolute; right: 0; top: 18px; width: 100px; height: 130px; background: #fdebc4; clip-path: polygon(24% 0, 82% 0, 92% 7%, 100% 38%, 82% 100%, 40% 98%, 42% 84%, 6% 62%, 0 42%, 12% 20%); z-index: 0; }
.tc__tag { position: relative; z-index: 1; font-family: var(--font-head); font-weight: 700; font-size: var(--fs, 20px); line-height: 1.25; transition: opacity 0.15s; }
.tc__tag:hover { opacity: 0.7; text-decoration: underline; }
@media (max-width: 760px) {
  .tc { margin-top: 40px; }
  .tc__blob { display: none; }
  .tc__tag { font-size: calc(var(--fs, 20px) * 0.7); }
}
</style>
