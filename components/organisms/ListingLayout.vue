<script setup lang="ts">
/** Listeleme sayfalarının iskeleti: solda "Kategoriler" sütunu, sağda içerik (referanstaki kategori sayfası) */
import type { CategoryNode } from '~/types'

defineProps<{ activeSlug?: string }>()
const { data: categories } = await useApiData<CategoryNode[]>('categories', '/api/categories')
</script>

<template>
  <div class="ll container">
    <CategoryMenu class="ll__side" :categories="categories ?? []" :active-slug="activeSlug" />
    <div class="ll__main">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.ll { display: grid; grid-template-columns: 200px 1fr; gap: 40px; padding-top: 6px; align-items: start; }
.ll__main { min-width: 0; padding-top: 4px; }
@media (min-width: 1200px) { .ll { padding-top: 0; } .ll__main { padding-right: 11px; padding-top: 0; } }
@media (max-width: 1023px) { .ll { grid-template-columns: 1fr; gap: 14px; } }
</style>
