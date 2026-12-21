<script setup lang="ts">
/** Özgün logo (gerçek kurum logosu kullanılmamıştır): açık kitap simgesi + iki satırlı yazı */
withDefaults(defineProps<{ color?: string; width?: number }>(), { color: '#ffffff', width: 92 })
</script>

<template>
  <svg :width="width" :height="Math.round(width * 0.42)" viewBox="0 0 230 96" role="img" aria-label="Kültür Kitap Yayınları" class="logo">
    <g :fill="color">
      <text x="0" y="40" font-family="Arial, sans-serif" font-weight="700" font-size="24" letter-spacing="0.5">KÜLTÜR</text>
      <text x="230" y="40" text-anchor="end" font-family="Arial, sans-serif" font-weight="700" font-size="24" letter-spacing="0.5">KİTAP</text>
      <path d="M115 18c-7-6-17-7-25-4v26c8-3 18-2 25 4 7-6 17-7 25-4V14c-8-3-18-2-25 4z" fill="none" :stroke="color" stroke-width="3.2" stroke-linejoin="round" transform="translate(0 2)" />
      <path d="M115 20v26" :stroke="color" stroke-width="2.6" />
      <rect x="20" y="58" width="190" height="2.4" />
      <text x="115" y="86" text-anchor="middle" font-family="Georgia, serif" font-size="20">Kitap Yayınları</text>
    </g>
  </svg>
</template>

<style scoped>
.logo { display: block; }
</style>
