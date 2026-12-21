<script setup lang="ts">
/** SSG: derleme sırasında statik HTML olarak üretilir (nuxt.config routeRules prerender) */
import { staticPages } from '~/content/pages'

const page = staticPages['sik-sorulan-sorular']!
</script>

<template>
  <StaticPage :page="page" />
</template>
