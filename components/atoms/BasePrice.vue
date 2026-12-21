<script setup lang="ts">
/** Referanstaki fiyat görünümü: büyük tam kısım + küçük ".80" + küçük "TL" */
const props = withDefaults(defineProps<{ value: number; size?: 'sm' | 'md' | 'lg' | 'xl'; strike?: boolean; currency?: string }>(), {
  size: 'md',
  strike: false,
  currency: 'TL'
})
const parts = computed(() => splitPrice(props.value))
</script>

<template>
  <span class="price" :class="[`price--${size}`, { 'price--strike': strike }]" :aria-label="`${formatPrice(value)} ${currency}`">
    <template v-if="strike">{{ formatPrice(value) }} {{ currency }}</template>
    <template v-else>
      <span class="price__whole">{{ parts.whole }}</span><span class="price__cents">.{{ parts.cents }}</span>
      <span class="price__cur">{{ currency }}</span>
    </template>
  </span>
</template>

<style scoped>
.price { color: var(--navy-700); font-weight: 700; white-space: nowrap; display: inline-flex; align-items: baseline; }
.price__cur { margin-left: 5px; }
.price--sm .price__whole { font-size: 16px; }
.price--sm .price__cents, .price--sm .price__cur { font-size: 11px; }
.price--md .price__whole { font-size: 21px; }
.price--md .price__cents, .price--md .price__cur { font-size: 14px; }
.price--lg .price__whole { font-size: 28px; }
.price--lg .price__cents { font-size: 20px; }
.price--lg .price__cur { font-size: 13px; }
.price--xl .price__whole { font-size: 38px; }
.price--xl .price__cents { font-size: 24px; }
.price--xl .price__cur { font-size: 14px; }
.price--strike { text-decoration: line-through; color: #444; font-weight: 400; font-size: 13px; }
</style>
