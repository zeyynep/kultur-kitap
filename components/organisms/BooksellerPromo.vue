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
      <h2 id="bp-title" class="bp__title">Kitapçılarımız<br>Öneriyor</h2>
      <p>{{ intro }} Okumanın en güvenilir yolu, kitapçınızın rehberliğinden geçer!</p>
      <BaseButton to="/kitapcilarimiz-oneriyor" icon-right="chevron-right">Şimdi Keşfet</BaseButton>
    </div>
  </section>
</template>

<style scoped>
.bp { background: var(--section-bg); display: grid; grid-template-columns: 1.6fr 1fr; gap: 50px; align-items: center; padding: 100px 100px; }
.bp__art svg { width: 100%; height: 270px; display: block; clip-path: polygon(0 0, 100% 12%, 100% 88%, 0 100%); }
.bp__title { font-size: 32px; font-weight: 700; color: #111; margin-bottom: 26px; line-height: 1.25; }
.bp__text p { font-size: 15px; line-height: 2; color: #333; margin-bottom: 24px; max-width: 220px; }
@media (max-width: 1100px) { .bp { padding: 50px 30px; gap: 30px; } .bp__text p { max-width: none; } }
@media (max-width: 760px) { .bp { grid-template-columns: 1fr; padding: 30px 16px; } .bp__art svg { height: 180px; } }
</style>
