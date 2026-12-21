<script setup lang="ts">
import type { BreadcrumbItem } from '~/types/ui'

const props = defineProps<{ items: BreadcrumbItem[] }>()
const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
// Arama motorları için BreadcrumbList yapılandırılmış verisi
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [{ label: 'Anasayfa', to: '/' }, ...props.items].map((it, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: it.label,
          ...(it.to ? { item: `${siteUrl}${it.to}` } : {})
        }))
      })
    }
  ]
})
</script>

<template>
  <nav class="bc" aria-label="Sayfa konumu">
    <ol>
      <li><NuxtLink to="/" class="bc__home"><BaseIcon name="home" :size="11" /> Anasayfa</NuxtLink></li>
      <li v-for="(it, i) in items" :key="i">
        <BaseIcon name="chevron-right" :size="9" class="bc__sep" />
        <NuxtLink v-if="it.to && i < items.length - 1" :to="it.to">{{ it.label }}</NuxtLink>
        <span v-else aria-current="page">{{ it.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.bc ol { list-style: none; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 0 0 8px; padding: 0; font-size: 11px; color: #222; }
.bc li { display: inline-flex; align-items: center; gap: 6px; }
.bc a, .bc span[aria-current] { background: #e8e8e8; padding: 2px 9px; border-radius: 4px; }
.bc a { font-weight: 300; }
.bc span[aria-current] { background: transparent; padding-left: 0; }
.bc__home { display: inline-flex; align-items: center; gap: 4px; color: #555; }
.bc a:hover { background: var(--navy-100); }
.bc__sep { color: #444; }
</style>
