<script setup lang="ts">
/** Ana sayfadaki 4 kampanya kartı (görsel yerine özgün CSS/SVG çizimi) */
import type { Campaign } from '~/types'

defineProps<{ campaign: Campaign }>()
</script>

<template>
  <NuxtLink :to="campaign.link" class="promo" :class="`promo--${campaign.theme}`">
    <span class="promo__title">{{ campaign.title }}</span>
    <strong class="promo__highlight">{{ campaign.highlight }}</strong>
    <span class="promo__text">{{ campaign.text }}</span>
    <span class="promo__btn">{{ campaign.buttonText }} <BaseIcon name="arrow-right" :size="13" /></span>
    <svg class="promo__art" viewBox="0 0 200 120" aria-hidden="true">
      <path d="M0 80 Q50 40 100 70 T200 50 V120 H0Z" class="promo__wave" />
      <rect x="110" y="64" width="22" height="46" rx="2" class="promo__book1" />
      <rect x="134" y="54" width="18" height="56" rx="2" class="promo__book2" />
      <rect x="154" y="70" width="24" height="40" rx="2" class="promo__book1" />
      <rect x="20" y="96" width="70" height="12" rx="2" class="promo__book2" />
      <rect x="26" y="86" width="60" height="10" rx="2" class="promo__book1" />
    </svg>
  </NuxtLink>
</template>

<style scoped>
.promo {
  position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 4px;
  min-height: 220px; padding: 16px 16px 0; border-radius: 10px; overflow: hidden;
  box-shadow: 0 8px 20px rgb(0 0 0 / 12%); transition: transform 0.2s ease, box-shadow 0.2s ease;
}
/* Referansta kart üzerine gelince büyür */
.promo:hover { transform: scale(1.06); box-shadow: 0 14px 30px rgb(0 0 0 / 18%); z-index: 2; }
.promo__title { font-size: 13px; color: #333; }
.promo__highlight { font-size: 22px; line-height: 1.1; }
.promo__text { font-size: 10.5px; color: #555; max-width: 160px; }
.promo__btn { margin-top: 10px; display: inline-flex; align-items: center; gap: 6px; color: #fff; font-size: 11px; font-weight: 700; padding: 5px 12px; border-radius: 14px; }
.promo__art { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 50%; }
.promo--mint { background: linear-gradient(160deg, #eaf5f2, #d9ece7); }
.promo--mint .promo__highlight { color: #2a6f66; }
.promo--mint .promo__btn { background: #2a6f66; }
.promo--mint .promo__wave { fill: #8cc7bd; }
.promo--peach { background: linear-gradient(160deg, #fff3ea, #fde3d0); }
.promo--peach .promo__highlight { color: #e0681e; }
.promo--peach .promo__btn { background: #e0681e; }
.promo--peach .promo__wave { fill: #f2a36a; }
.promo--ice { background: linear-gradient(160deg, #eef5fd, #dce9f9); }
.promo--ice .promo__highlight { color: #1f56a8; }
.promo--ice .promo__btn { background: #1f56a8; }
.promo--ice .promo__wave { fill: #9cc1ec; }
.promo--rose { background: linear-gradient(160deg, #fdf0f4, #f7dce5); }
.promo--rose .promo__highlight { color: #b2436d; }
.promo--rose .promo__btn { background: #b2436d; }
.promo--rose .promo__wave { fill: #e4a3bb; }
.promo__book1 { fill: #8b5e3c; }
.promo__book2 { fill: #c9a46b; }
</style>
