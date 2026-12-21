<script setup lang="ts">
/** SSG: derleme sırasında statik HTML olarak üretilir (nuxt.config routeRules prerender) */
import { staticPages } from '~/content/pages'

const page = staticPages['satis-ve-iade-hakkinda']!
</script>

<template>
  <StaticPage :page="page" />
</template>
