<script setup lang="ts">
/** Breadcrumb + lacivert başlık + sağda araç çubuğu (çok satanlar dönemi ve sıralama) */
import type { BreadcrumbItem } from '~/types/ui'

defineProps<{ title: string; breadcrumb: BreadcrumbItem[]; description?: string; count?: number | null }>()
</script>

<template>
  <div class="lh">
    <Breadcrumb :items="breadcrumb" />
    <div class="lh__row">
      <h1 class="page-title lh__title">{{ title }}</h1>
      <div class="lh__tools"><slot name="tools" /></div>
    </div>
    <p v-if="description" class="lh__desc">{{ description }}<span v-if="count != null" class="lh__count"> · {{ count }} kitap</span></p>
  </div>
</template>

<style scoped>
.lh__row { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.lh__title { margin: 6px 0 10px; }
.lh__tools { display: flex; align-items: stretch; gap: 0; }
.lh__desc { color: #555; font-size: 13.5px; margin: 0 0 20px; }
.lh__count { color: var(--muted); }
@media (min-width: 1200px) { .lh__title { font-size: 25px; margin: 8px 0 0; } .lh__row { margin-bottom: 44px; } }
@media (max-width: 760px) { .lh__tools { width: 100%; } }
</style>
