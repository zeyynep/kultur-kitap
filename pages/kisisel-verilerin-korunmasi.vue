<script setup lang="ts">
/** SSG: derleme sırasında statik HTML olarak üretilir (nuxt.config routeRules prerender) */
import { staticPages } from '~/content/pages'

const page = staticPages['kisisel-verilerin-korunmasi']!
</script>

<template>
  <StaticPage :page="page" />
</template>
