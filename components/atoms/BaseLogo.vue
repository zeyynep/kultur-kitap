<script setup lang="ts">
/** Özgün logo (gerçek kurum logosu kullanılmamıştır): "KÜLTÜR [açık kitap] KİTAP" + çizgi + "Kitap Yayınları" */
withDefaults(defineProps<{ color?: string; width?: number }>(), { color: '#ffffff', width: 112 })
</script>

<template>
  <svg :width="width" :height="Math.round(width * 0.4)" viewBox="0 0 250 100" role="img" aria-label="Kültür Kitap Yayınları" class="logo">
    <g :fill="color">
      <text x="2" y="44" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="25" textLength="92" lengthAdjust="spacingAndGlyphs">KÜLTÜR</text>
      <text x="248" y="44" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="25" textLength="78" lengthAdjust="spacingAndGlyphs">KİTAP</text>
      <!-- açık kitap simgesi -->
      <path d="M128 20c-8-6-19-7-27-3v30c8-4 19-3 27 3 8-6 19-7 27-3V17c-8-4-19-3-27 3z" fill="none" :stroke="color" stroke-width="3.4" stroke-linejoin="round" />
      <path d="M128 21v28" :stroke="color" stroke-width="2.8" />
      <rect x="18" y="62" width="214" height="2.4" />
      <text x="125" y="91" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="19">Kitap Yayınları</text>
    </g>
  </svg>
</template>
