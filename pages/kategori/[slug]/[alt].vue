<script setup lang="ts">
/** Alt kategori: /kategori/modern-klasikler/roman-modern-klasikler (iç içe dinamik route) */
const route = useRoute()
const parent = computed(() => String(route.params.slug))
const alt = computed(() => String(route.params.alt))
</script>

<template>
  <CategoryListing :key="alt" :slug="alt" :parent-slug="parent" />
</template>
