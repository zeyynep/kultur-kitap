<script setup lang="ts">
/**
 * Kitabevi vitrin çizimi (referanstaki mağaza fotoğraflarının özgün karşılığı).
 * Tabela, vitrinde renkli kitap sırtları ve kapı; renk tonu mağazaya göre değişir.
 */
const props = withDefaults(defineProps<{ tone?: 'navy' | 'teal' | 'wine' | 'forest' | 'amber' | 'plum'; wide?: boolean }>(), { tone: 'navy', wide: false })
const TONES = {
  navy: ['#1b3d8f', '#2c56b8'],
  teal: ['#0f6f73', '#2a9a96'],
  wine: ['#7a1f3d', '#a8476c'],
  forest: ['#2f5d3a', '#4e8a5c'],
  amber: ['#a8641c', '#d9902f'],
  plum: ['#5b2a7a', '#8450a8']
} as const
const c = computed(() => TONES[props.tone])
const spines = ['#c94f3d', '#2f6f9f', '#e8c35a', '#5a8f4e', '#f2efe6', '#8b3f8f', '#e07b39', '#3d4f7a', '#d9c49a']
</script>

<template>
  <svg :viewBox="wide ? '0 0 800 300' : '0 0 400 300'" preserveAspectRatio="xMidYMid slice" class="store-ill" aria-hidden="true">
    <rect :width="wide ? 800 : 400" height="300" fill="#e9e4dc" />
    <g :transform="wide ? 'translate(200 0)' : undefined">
      <!-- bina cephesi -->
      <rect x="20" y="20" width="360" height="280" fill="#f4f1ea" />
      <rect x="20" y="20" width="360" height="46" :fill="c[0]" />
      <text x="200" y="50" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="20" fill="#fff" letter-spacing="1">KÜLTÜR KİTAP</text>
      <!-- tente -->
      <path d="M20 66 h360 l-12 24 h-336z" :fill="c[1]" />
      <path v-for="i in 9" :key="i" :d="`M${20 + i * 40 - 40} 66 l12 24`" stroke="#fff" stroke-opacity="0.35" stroke-width="10" />
      <!-- vitrin -->
      <rect x="40" y="100" width="210" height="170" fill="#cfe0ef" stroke="#555" stroke-width="4" />
      <g v-for="row in 3" :key="row">
        <rect x="44" :y="100 + row * 54" width="202" height="5" fill="#7a5233" />
        <rect v-for="i in 13" :key="i" :x="30 + i * 15" :y="100 + row * 54 - 38" width="12" height="38" :fill="spines[(i + row * 4) % spines.length]" />
      </g>
      <rect x="120" y="112" width="60" height="22" fill="#e23b2e" />
      <text x="150" y="128" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12" fill="#fff">YENİ</text>
      <!-- kapı -->
      <rect x="275" y="110" width="85" height="160" fill="#8a6a4e" stroke="#555" stroke-width="4" />
      <rect x="285" y="122" width="65" height="90" fill="#cfe0ef" />
      <circle cx="342" cy="232" r="4" fill="#e8c35a" />
      <rect x="20" y="270" width="360" height="30" fill="#bdb5a8" />
    </g>
  </svg>
</template>

<style scoped>
.store-ill { display: block; width: 100%; height: 100%; }
</style>
