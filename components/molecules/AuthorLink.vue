<script setup lang="ts">
defineProps<{ name: string; slug: string }>()
</script>

<template>
  <NuxtLink :to="`/yazar/${slug}`" class="author-link">{{ name }}</NuxtLink>
</template>

<style scoped>
.author-link { color: var(--author); display: inline-block; }
.author-link:hover { text-decoration: underline; }
</style>
