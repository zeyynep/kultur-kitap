<script setup lang="ts">
import type { BlogPost, PaginatedResponse } from '~/types'

const route = useRoute()
const page = computed(() => parsePage(route.query.page))
const { data, pending, error, refresh } = await useAsyncData<PaginatedResponse<BlogPost> | null>(
  'blog-list',
  async () => {
    try {
      return await $fetch<PaginatedResponse<BlogPost>>('/api/blog', { query: { page: page.value, limit: 6 } })
    } catch (e) {
      throw toApiError(e)
    }
  },
  { watch: [page], default: () => null }
)
usePageSeo({ title: 'Blog', description: 'Kitaplar, yazarlar ve okuma üzerine yazılar.' })
</script>

<template>
  <div class="container bl">
    <Breadcrumb :items="[{ label: 'Blog' }]" />
    <h1 class="page-title">Blog</h1>
    <DataState :loading="pending && !data" :error="error" skeleton="list" :empty="!!data && !data.data.length" empty-text="Henüz blog yazısı bulunmuyor." @retry="refresh()">
      <template v-if="data">
        <BlogCard v-for="p in data.data" :key="p.id" :post="p" layout="row" />
        <Pagination :page="data.pagination.page" :total-pages="data.pagination.totalPages" />
      </template>
    </DataState>
  </div>
</template>

<style scoped>
.bl { max-width: 1100px; }
</style>
