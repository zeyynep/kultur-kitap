<script setup lang="ts">
/** "Kitapçılarımız Öneriyor" ana sayfa bloğu (raf fotoğrafı yerine özgün SVG çizim) */
defineProps<{ intro: string }>()
</script>

<template>
  <section class="bp" aria-labelledby="bp-title">
    <div class="bp__art" aria-hidden="true">
      <svg viewBox="0 0 600 270" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="bp-fade" x1="0" x2="1">
            <stop offset="0.55" stop-color="#e9e9ee" stop-opacity="0" />
            <stop offset="1" stop-color="#e9e9ee" />
          </linearGradient>
        </defs>
        <rect width="600" height="270" fill="#6b3f22" />
        <g v-for="row in 4" :key="row">
          <rect x="0" :y="row * 66 - 8" width="600" height="8" fill="#4a2a15" />
          <rect v-for="i in 24" :key="i" :x="i * 25 - 22" :y="row * 66 - 58" width="20" height="48" :fill="['#c94f3d', '#2f6f9f', '#e8c35a', '#5a8f4e', '#f2efe6', '#8b3f8f', '#e07b39'][(i * row) % 7]" />
        </g>
        <rect width="600" height="270" fill="url(#bp-fade)" />
      </svg>
    </div>
    <div class="bp__text">
      <h2 id="bp-title" class="bp__title">Kitapçılarımız Öneriyor</h2>
      <p>{{ intro }} Okumanın en güvenilir yolu, kitapçınızın rehberliğinden geçer!</p>
      <BaseButton to="/kitapcilarimiz-oneriyor" icon-right="chevron-right">Şimdi Keşfet</BaseButton>
    </div>
  </section>
</template>

<style scoped>
/* Referans: container genişliğinde gri blok; solda perspektifli raf görseli, sağda başlık + uzun paragraf + turuncu düğme */
.bp { margin: 0 0 98px; background: var(--section-bg); display: grid; grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr); gap: 46px; align-items: center; padding: 100px 7% 100px 5.5%; }
.bp__art svg { width: 100%; height: auto; aspect-ratio: 600 / 270; display: block; clip-path: polygon(0 0, 100% 16%, 100% 84%, 0 100%); }
.bp__title { font-size: 30px; font-weight: 700; color: #111; margin-bottom: 22px; line-height: 1.25; }
.bp__text p { font-size: 15px; line-height: 1.75; color: #333; margin-bottom: 24px; }
@media (min-width: 1200px) { .bp { margin-top: 129px; grid-template-columns: 593px minmax(0, 1fr); gap: 54px; padding: 41px 39px; } .bp__text p { line-height: 29.5px; } }
.bp__text :deep(a), .bp__text :deep(button) { height: 39px; padding: 0 24px; font-size: 15px; border-radius: 4px; }
@media (max-width: 1100px) { .bp { padding: 50px 30px; gap: 30px; } }
@media (max-width: 760px) { .bp { grid-template-columns: 1fr; padding: 30px 16px; } }
</style>
