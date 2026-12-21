<script setup lang="ts">
/**
 * Kitabevlerimiz — referanstaki düzen: ortada başlık ve "Tüm Şehirler" seçimi, altında dört sütunlu kartlar;
 * her kartta üstten taşan vitrin görseli ve mağaza adı. Mağaza bilgileri eğitim projesi için örnektir (content/stores.ts).
 */
import { STORES } from '~/content/stores'

const route = useRoute()
const router = useRouter()
const cities = [...new Set(STORES.map((s) => s.city))].sort((a, b) => a.localeCompare(b, 'tr'))
const city = computed({
  get: () => (typeof route.query.sehir === 'string' && cities.includes(route.query.sehir) ? route.query.sehir : ''),
  set: (v: string) => router.replace({ query: { ...route.query, sehir: v || undefined } })
})
const visible = computed(() => (city.value ? STORES.filter((s) => s.city === city.value) : STORES))

usePageSeo({ title: 'Kitabevlerimiz', description: 'Kültür Kitap Yayınları kitabevleri (eğitim projesi için örnek mağaza bilgileri).' })
</script>

<template>
  <div class="container kb">
    <h1 class="kb__title">Kitabevleri</h1>
    <label class="sr-only" for="kb-city">Şehir seçin</label>
    <select id="kb-city" v-model="city" class="kb__select">
      <option value="">Tüm Şehirler</option>
      <option v-for="c in cities" :key="c" :value="c">{{ c }}</option>
    </select>
    <p class="kb__note">Mağaza adları, adresler ve iletişim bilgileri eğitim projesi için oluşturulmuş örnek bilgilerdir.</p>
    <ul class="kb__grid">
      <li v-for="s in visible" :key="s.slug">
        <NuxtLink :to="`/kitabevleri/${s.slug}`" class="kb__card">
          <span class="kb__img"><StoreIllustration :tone="s.tone" /></span>
          <span class="kb__name">{{ s.name }}</span>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.kb { padding-top: 18px; padding-bottom: 60px; text-align: center; }
.kb__title { font-family: var(--font-head); font-size: 26px; font-weight: 700; color: var(--navy-500); margin-bottom: 16px; }
.kb__select { font-size: 15px; font-weight: 600; color: #222; padding: 3px 10px; border: 1px solid #ccc; border-radius: 3px; background: #fff; box-shadow: 0 3px 8px rgb(0 0 0 / 22%); }
.kb__note { font-size: 12px; color: var(--muted); margin: 12px 0 0; }
.kb__grid { list-style: none; margin: 34px 0 0; padding: 0 1%; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 70px 20px; }
.kb__card { display: flex; flex-direction: column; align-items: center; min-height: 180px; margin-top: 38px; padding: 0 16px 22px; background: #f0f0f0; border-radius: 6px; box-shadow: 0 5px 6px rgb(0 0 0 / 28%); transition: transform 0.2s, box-shadow 0.2s; }
.kb__card:hover { transform: translateY(-3px); box-shadow: 0 9px 14px rgb(0 0 0 / 28%); }
.kb__img { display: block; width: 66%; aspect-ratio: 4 / 3; margin-top: -38px; border-radius: 4px; overflow: hidden; box-shadow: 0 8px 14px rgb(0 0 0 / 18%); }
.kb__name { margin-top: 26px; font-family: var(--font-head); font-size: 15px; font-weight: 700; color: var(--navy-500); line-height: 1.3; }
@media (max-width: 1023px) { .kb__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .kb__grid { grid-template-columns: 1fr; gap: 40px; } }
</style>
