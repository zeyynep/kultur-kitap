<script setup lang="ts">
/** "Çok Satan Kitaplarımız ———— Tümünü gör ❯" başlığı */
withDefaults(defineProps<{ title: string; to?: string; level?: 'h1' | 'h2' | 'h3'; centered?: boolean }>(), { to: undefined, level: 'h2', centered: false })
</script>

<template>
  <div class="sh" :class="{ 'sh--centered': centered }">
    <component :is="level" class="section-title">{{ title }}<slot name="suffix" /></component>
    <NuxtLink v-if="to" :to="to" class="sh__all">Tümünü gör <span aria-hidden="true">❯</span></NuxtLink>
  </div>
</template>

<style scoped>
.sh { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; border-bottom: 1px solid #dcdcdc; padding-bottom: 8px; margin-bottom: 26px; }
.sh--centered { justify-content: center; border-bottom: 0; text-align: center; }
.sh__all { background: #e3e3e3; color: #777; font-size: 11px; font-weight: 600; padding: 4px 12px; border-radius: 5px; line-height: 16px; white-space: nowrap; }
.sh__all:hover { background: var(--navy-700); color: #fff; }
</style>
