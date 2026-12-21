<script setup lang="ts">
/**
 * Kitabevlerimiz — referanstaki mağaza listesinin eğitim projesine uygun karşılığı.
 * Adres ve telefonlar tamamen örnektir (gerçek kurum bilgisi kullanılmamıştır).
 */
interface Store { city: string; name: string; address: string; phone: string; hours: string }

const stores: Store[] = [
  { city: 'İstanbul', name: 'Kültür Kitap Kadıköy', address: 'Örnek Mah. Kitap Sok. No: 1, Kadıköy / İstanbul', phone: '+90 212 000 00 10', hours: 'Her gün 10:00 – 21:00' },
  { city: 'İstanbul', name: 'Kültür Kitap Beyoğlu', address: 'Örnek Cad. No: 24, Beyoğlu / İstanbul', phone: '+90 212 000 00 11', hours: 'Her gün 10:00 – 22:00' },
  { city: 'Ankara', name: 'Kültür Kitap Kızılay', address: 'Deneme Bulvarı No: 8, Çankaya / Ankara', phone: '+90 312 000 00 12', hours: 'Pazartesi – Cumartesi 09:30 – 20:00' },
  { city: 'İzmir', name: 'Kültür Kitap Alsancak', address: 'Örnek Sok. No: 5, Konak / İzmir', phone: '+90 232 000 00 13', hours: 'Her gün 10:00 – 21:00' },
  { city: 'Bursa', name: 'Kültür Kitap Nilüfer', address: 'Deneme Cad. No: 41, Nilüfer / Bursa', phone: '+90 224 000 00 14', hours: 'Her gün 10:00 – 22:00' },
  { city: 'Antalya', name: 'Kültür Kitap Muratpaşa', address: 'Örnek Bulvarı No: 17, Muratpaşa / Antalya', phone: '+90 242 000 00 15', hours: 'Her gün 10:00 – 22:00' }
]
const cities = [...new Set(stores.map((s) => s.city))]
const city = ref('')
const visible = computed(() => (city.value ? stores.filter((s) => s.city === city.value) : stores))

usePageSeo({ title: 'Kitabevlerimiz', description: 'Kültür Kitap Yayınları kitabevleri (eğitim projesi için örnek mağaza bilgileri).' })
</script>

<template>
  <div class="container kb">
    <Breadcrumb :items="[{ label: 'Kitabevlerimiz' }]" />
    <h1 class="page-title">Kitabevlerimiz</h1>
    <p class="kb__note">Bu sayfadaki mağaza adları, adresler ve telefon numaraları eğitim projesi için oluşturulmuş <strong>örnek bilgilerdir</strong>.</p>
    <div class="kb__filter" role="group" aria-label="Şehre göre filtrele">
      <button type="button" :class="{ 'is-active': !city }" :aria-pressed="!city" @click="city = ''">Tümü</button>
      <button v-for="c in cities" :key="c" type="button" :class="{ 'is-active': city === c }" :aria-pressed="city === c" @click="city = c">{{ c }}</button>
    </div>
    <ul class="kb__list">
      <li v-for="s in visible" :key="s.name" class="kb__card">
        <span class="kb__city">{{ s.city }}</span>
        <h2 class="kb__name">{{ s.name }}</h2>
        <p><BaseIcon name="map-pin" :size="15" /> {{ s.address }}</p>
        <p><BaseIcon name="phone" :size="15" /> {{ s.phone }}</p>
        <p><BaseIcon name="info" :size="15" /> {{ s.hours }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.kb { padding-bottom: 60px; }
.kb__note { color: var(--text-soft); max-width: 760px; }
.kb__filter { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 24px; }
.kb__filter button { border: 1px solid var(--line-strong); background: #fff; border-radius: 4px; padding: 6px 14px; font-size: 13px; }
.kb__filter button.is-active { background: var(--navy-700); border-color: var(--navy-700); color: #fff; }
.kb__list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
.kb__card { background: #fff; border-radius: 8px; box-shadow: var(--shadow-card); padding: 20px 22px; border-top: 4px solid var(--navy-700); }
.kb__card p { display: flex; gap: 8px; align-items: flex-start; margin: 6px 0 0; font-size: 13.5px; color: #444; }
.kb__card p :deep(svg) { flex-shrink: 0; margin-top: 3px; color: var(--author); }
.kb__city { font-size: 12px; font-weight: 700; color: var(--author); text-transform: uppercase; letter-spacing: 0.5px; }
.kb__name { font-family: var(--font-head); font-size: 20px; color: var(--navy-500); margin: 2px 0 8px; }
</style>
