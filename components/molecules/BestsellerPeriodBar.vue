<script setup lang="ts">
/** "KATEGORİNİN ÇOK SATANLARI ❯ | Haftalık | Aylık | Yıllık" araç çubuğu */
import type { BestsellerPeriod } from '~/types'

defineProps<{ active?: BestsellerPeriod | null; label?: string }>()
const emit = defineEmits<{ (e: 'select', p: BestsellerPeriod | null): void }>()
const periods: { value: BestsellerPeriod; label: string; sub: string }[] = [
  { value: 'haftalik', label: 'Haftalık', sub: 'Son 7 Gün' },
  { value: 'aylik', label: 'Aylık', sub: 'Son 30 Gün' },
  { value: 'yillik', label: 'Yıllık', sub: 'Son 365 Gün' }
]
</script>

<template>
  <div class="pb" role="group" aria-label="Kategorinin çok satanları">
    <span class="pb__label"><small>{{ label ?? 'KATEGORİNİN' }}</small>ÇOK SATANLARI <span class="pb__arrow" aria-hidden="true">❯</span></span>
    <button
      v-for="p in periods"
      :key="p.value"
      type="button"
      class="pb__opt"
      :class="{ 'is-active': active === p.value }"
      :aria-pressed="active === p.value"
      @click="emit('select', active === p.value ? null : p.value)"
    >
      {{ p.label }}<small>{{ p.sub }}</small>
    </button>
    <slot />
  </div>
</template>

<style scoped>
.pb { display: inline-flex; align-items: stretch; background: #fff; border-radius: 4px; box-shadow: 0 3px 10px rgb(0 0 0 / 22%); }
.pb__label { display: flex; flex-direction: column; justify-content: center; font-size: 9px; font-weight: 700; color: #444; padding: 4px 34px 4px 12px; position: relative; border-right: 1px solid #ddd; line-height: 1.25; }
.pb__label small { font-size: 7px; text-align: center; }
.pb__arrow { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); font-size: 20px; color: #888; }
.pb__opt { border: 0; border-right: 2px solid #eee; background: #fff; padding: 3px 16px; font-size: 12px; color: #444; display: flex; flex-direction: column; align-items: center; line-height: 1.25; }
.pb__opt small { color: var(--author); font-size: 8.5px; }
.pb__opt:hover { background: #f6f6f6; }
.pb__opt.is-active { background: var(--navy-700); color: #fff; }
.pb__opt.is-active small { color: #ffd3c2; }
@media (min-width: 1200px) {
  .pb__opt, .pb__label { min-height: 0; height: 36px; }
  .pb :slotted(*) { min-height: 0; height: 36px; }
}
@media (max-width: 760px) {
  .pb { width: 100%; }
  .pb__label { display: none; }
  .pb__opt { flex: 1; padding: 6px 8px; }
}
</style>
