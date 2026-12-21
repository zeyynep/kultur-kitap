<script setup lang="ts">
/**
 * Ana sayfadaki 4 kampanya kartı. Referanstaki fotoğraflı kartların yerine özgün SVG çizimler kullanılır:
 * katmanlı dalgalar + temaya göre kitap yığını / saat / raf / merdiven. Yazılar kart genişliğine göre ölçeklenir (container query).
 */
import type { Campaign } from '~/types'

defineProps<{ campaign: Campaign }>()
</script>

<template>
  <NuxtLink :to="campaign.link" class="promo" :class="`promo--${campaign.theme}`">
    <span class="promo__body">
      <span class="promo__title">{{ campaign.title }}</span>
      <strong class="promo__highlight">{{ campaign.highlight }}</strong>
      <span class="promo__text">{{ campaign.text }}</span>
      <span class="promo__btn">{{ campaign.buttonText }} <BaseIcon name="arrow-right" :size="14" /></span>
    </span>
    <svg class="promo__art" viewBox="0 0 300 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path class="promo__w1" d="M0 70 C60 40 110 110 170 80 S260 20 300 40 V200 H0Z" />
      <path class="promo__w2" d="M0 110 C70 80 120 140 190 112 S270 70 300 86 V200 H0Z" />
      <path class="promo__w3" d="M0 150 C80 128 140 172 210 150 S280 126 300 132 V200 H0Z" />
      <!-- yıldız / kalp süslemeleri -->
      <path class="promo__spark" d="M262 22l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
      <path class="promo__spark" d="M240 48l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
      <path class="promo__spark promo__spark--soft" d="M282 182l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />

      <!-- mint: açık kitap + saksı bitkisi -->
      <g v-if="campaign.theme === 'mint'">
        <rect x="14" y="166" width="118" height="16" rx="2" fill="#a0613a" />
        <rect x="22" y="152" width="104" height="14" rx="2" fill="#d9b07a" />
        <path d="M30 152 C50 120 80 124 76 150 C84 124 112 118 128 150Z" fill="#fffaf0" stroke="#c9b18a" stroke-width="1.5" />
        <path d="M76 150 V128" stroke="#c9b18a" stroke-width="1.5" />
        <path d="M200 182 h46 l-6 -38 h-34z" fill="#f5f5f2" stroke="#ddd" />
        <path d="M222 146 C200 120 170 116 160 92 C186 96 210 112 222 140 C222 108 236 84 262 74 C252 100 238 124 224 146Z" fill="#2f7d5a" />
        <path d="M222 146 C230 118 250 106 280 104 C266 124 246 138 224 148Z" fill="#3f9b6f" />
      </g>
      <!-- peach: kitap yığını + çalar saat -->
      <g v-else-if="campaign.theme === 'peach'">
        <rect x="40" y="168" width="140" height="18" rx="3" fill="#e2762e" />
        <rect x="52" y="150" width="122" height="18" rx="3" fill="#f39a52" />
        <rect x="46" y="134" width="116" height="16" rx="3" fill="#e2762e" />
        <path d="M52 168 h128 M58 150 h112" stroke="#fff3e6" stroke-width="3" />
        <circle cx="226" cy="146" r="34" fill="#b5462a" />
        <circle cx="226" cy="146" r="27" fill="#fff" />
        <path d="M226 128 v18 l12 8" stroke="#333" stroke-width="3" fill="none" stroke-linecap="round" />
        <circle cx="204" cy="112" r="9" fill="#b5462a" /><circle cx="248" cy="112" r="9" fill="#b5462a" />
      </g>
      <!-- ice: rafta dik duran kitaplar -->
      <g v-else-if="campaign.theme === 'ice'">
        <rect x="0" y="184" width="300" height="16" fill="#7a4b2a" />
        <g v-for="(b, bi) in [[6, 46, '#8b3a2e'], [30, 60, '#e9dcc0'], [52, 52, '#2f4f7a'], [76, 66, '#c9a46b'], [104, 48, '#5b6f3a'], [126, 62, '#f1e6cc'], [152, 56, '#7c2f3e'], [176, 70, '#d9c49a'], [206, 50, '#36597f'], [230, 64, '#efe3c8'], [256, 54, '#8b5e3c']]" :key="bi">
          <rect :x="b[0]" :y="184 - Number(b[1])" width="22" :height="b[1]" rx="2" :fill="String(b[2])" />
        </g>
      </g>
      <!-- rose: uzun kitap kulesi + merdiven -->
      <g v-else>
        <g v-for="n in 9" :key="n">
          <rect :x="190 + (n % 2) * 6" :y="186 - n * 15" width="86" height="14" rx="2" :fill="n % 3 === 0 ? '#c9a46b' : n % 3 === 1 ? '#8b5e3c' : '#e8d6b4'" />
        </g>
        <path d="M168 190 L196 70 M186 190 L214 70" stroke="#2c88c9" stroke-width="3" />
        <path v-for="r in 7" :key="r" :d="`M${170 + r * 3.9} ${190 - r * 16} h18`" stroke="#2c88c9" stroke-width="3" />
      </g>
    </svg>
  </NuxtLink>
</template>

<style scoped>
.promo {
  position: relative; display: block; aspect-ratio: 301 / 300; border-radius: 14px; overflow: hidden;
  container-type: inline-size;
  box-shadow: 0 10px 22px rgb(0 0 0 / 16%); transition: transform 0.2s ease, box-shadow 0.2s ease;
}
/* Referansta kart üzerine gelince büyür */
.promo:hover { transform: scale(1.05); box-shadow: 0 16px 32px rgb(0 0 0 / 20%); z-index: 2; }
.promo__body { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: flex-start; padding: 3cqw 7.6cqw 0; }
.promo__title { font-size: 6.05cqw; color: #333; line-height: 1.25; }
.promo__highlight { font-size: 8.5cqw; line-height: 1.5; font-weight: 700; }
.promo__text { font-size: 4.45cqw; color: #333; line-height: 7cqw; max-width: 70%; margin-top: 2.3cqw; }
.promo__btn { margin-top: 7cqw; display: inline-flex; align-items: center; gap: 2.4cqw; color: #fff; font-size: 4.65cqw; font-weight: 700; padding: 2.7cqw 6cqw; border-radius: 999px; box-shadow: 0 4px 10px rgb(0 0 0 / 22%); }
.promo__art { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 58%; }
.promo__spark { fill: none; stroke: currentcolor; stroke-width: 1.6; opacity: 0.7; }
.promo__spark--soft { stroke: #fff; opacity: 0.9; }
.promo--mint { background: linear-gradient(160deg, #f7f6ee 30%, #e5efe9); color: #2a8a83; }
.promo--mint .promo__highlight { color: #237a6c; }
.promo--mint .promo__btn { background: linear-gradient(180deg, #2f9a8c, #1f7a6c); }
.promo--mint .promo__w1 { fill: #cfe7e2; }
.promo--mint .promo__w2 { fill: #8fd0c6; }
.promo--mint .promo__w3 { fill: #3aa596; }
.promo--peach { background: linear-gradient(160deg, #fff8f1 30%, #fde7d6); color: #e0681e; }
.promo--peach .promo__highlight { color: #e8731f; }
.promo--peach .promo__btn { background: #e8731f; }
.promo--peach .promo__w1 { fill: #fbcda7; }
.promo--peach .promo__w2 { fill: #f08a3c; }
.promo--peach .promo__w3 { fill: #1d6a6a; }
.promo--ice { background: linear-gradient(160deg, #f4f8fd 30%, #e2edf9); color: #2b63b8; }
.promo--ice .promo__highlight { color: #1f56b0; }
.promo--ice .promo__btn { background: #2457b3; }
.promo--ice .promo__w1 { fill: #cfe2f6; }
.promo--ice .promo__w2 { fill: #8fbbe8; }
.promo--ice .promo__w3 { fill: #3d7fd0; }
.promo--rose { background: linear-gradient(160deg, #fdf6f7 30%, #f6e1e8); color: #c0577c; }
.promo--rose .promo__highlight { color: #a8476c; }
.promo--rose .promo__btn { background: #a8476c; }
.promo--rose .promo__w1 { fill: #f3d3de; }
.promo--rose .promo__w2 { fill: #e7a9bf; }
.promo--rose .promo__w3 { fill: #c86f92; }
</style>
