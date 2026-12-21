<script setup lang="ts">
/**
 * "Öne Çıkan Kategorilerimiz" etiket bulutu — referanstaki gibi farklı boyut ve renklerde "#Kategori" bağlantıları.
 * Boyut (1–5) kategorinin öne çıkarılma derecesini, ton ise referanstaki dört rengi temsil eder.
 */
interface CloudTag { slug: string; name: string; size: 1 | 2 | 3 | 4 | 5; tone: 'navy' | 'wine' | 'orange' | 'slate' }

const tags: CloudTag[] = [
  { slug: 'hasan-ali-yucel-klasikleri', name: 'Hasan Âli Yücel Klasikleri', size: 5, tone: 'navy' },
  { slug: '100-temel-eser', name: '100 Temel Eser', size: 3, tone: 'wine' },
  { slug: 'cocuk-okul-oncesi', name: 'Çocuk - Okul Öncesi', size: 3, tone: 'slate' },
  { slug: 'modern-klasikler', name: 'Modern Klasikler', size: 5, tone: 'slate' },
  { slug: 'cagdas-dunya-edebiyati', name: 'Çağdaş Dünya Edebiyatı', size: 1, tone: 'navy' },
  { slug: 'turk-edebiyati-klasikleri', name: 'Türk Edebiyatı Klasikleri', size: 1, tone: 'orange' },
  { slug: 'biyografi', name: 'Biyografi', size: 4, tone: 'navy' },
  { slug: '21-yuzyil-kitapligi', name: '21.Yüzyıl Kitaplığı', size: 2, tone: 'wine' },
  { slug: 'is-cocuk-klasikleri', name: 'Çocuk Klasikleri', size: 3, tone: 'navy' },
  { slug: 'cocuk-okul-cagi', name: 'Çocuk - Okul Çağı', size: 4, tone: 'wine' },
  { slug: 'kilavuz-dizisi', name: 'Kılavuz Dizisi', size: 1, tone: 'slate' },
  { slug: 'ataturk', name: 'Atatürk', size: 2, tone: 'navy' },
  { slug: 'bilim-dizisi', name: 'Bilim Dizisi', size: 2, tone: 'slate' },
  { slug: 'modern-turk-edebiyati-klasikleri', name: 'Modern Türk Edebiyatı Klasikleri', size: 2, tone: 'orange' },
  { slug: 'ani', name: 'Anı', size: 1, tone: 'slate' },
  { slug: 'inceleme-arastirma', name: 'İnceleme Araştırma', size: 5, tone: 'orange' },
  { slug: 'tarih', name: 'Tarih', size: 1, tone: 'wine' },
  { slug: 'turk-edebiyati', name: 'Türk Edebiyatı', size: 1, tone: 'slate' }
]
</script>

<template>
  <section class="tc" aria-labelledby="tc-title">
    <h2 id="tc-title" class="tc__title">Öne Çıkan Kategorilerimiz</h2>
    <div class="tc__cloud">
      <span class="tc__blob" aria-hidden="true" />
      <NuxtLink v-for="t in tags" :key="t.slug" :to="`/kategori/${t.slug}`" class="tc__tag" :class="[`tc__tag--s${t.size}`, `tc__tag--${t.tone}`]">#{{ t.name }}</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.tc { margin: 70px 0 40px; }
.tc__title { font-family: var(--font-head); font-size: 22px; font-weight: 700; color: var(--navy-500); text-align: center; padding-bottom: 8px; border-bottom: 1px solid #e3e3e3; }
.tc__cloud { position: relative; display: flex; flex-wrap: wrap; justify-content: center; align-items: baseline; gap: 2px 10px; padding: 26px 0 10px; }
.tc__blob { position: absolute; right: -10px; top: 40px; width: 112px; height: 136px; background: #fde3ae; border-radius: 42% 58% 30% 70% / 52% 30% 70% 48%; opacity: 0.9; z-index: 0; }
.tc__tag { position: relative; z-index: 1; font-family: var(--font-head); font-weight: 700; line-height: 1.25; letter-spacing: -0.2px; transition: opacity 0.15s; }
.tc__tag:hover { opacity: 0.7; text-decoration: underline; }
.tc__tag--s1 { font-size: 18px; }
.tc__tag--s2 { font-size: 25px; }
.tc__tag--s3 { font-size: 29px; }
.tc__tag--s4 { font-size: 36px; }
.tc__tag--s5 { font-size: 42px; }
.tc__tag--navy { color: #253a7a; }
.tc__tag--wine { color: #85454d; }
.tc__tag--orange { color: #db6636; }
.tc__tag--slate { color: #47506b; }
@media (max-width: 760px) {
  .tc { margin-top: 40px; }
  .tc__blob { display: none; }
  .tc__tag--s1 { font-size: 14px; }
  .tc__tag--s2 { font-size: 17px; }
  .tc__tag--s3 { font-size: 19px; }
  .tc__tag--s4 { font-size: 22px; }
  .tc__tag--s5 { font-size: 25px; }
}
</style>
