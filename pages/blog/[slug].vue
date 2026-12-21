<script setup lang="ts">
import type { BlogPost, BookSummary } from '~/types'

const route = useRoute()
const slug = String(route.params.slug)
const { data, error } = await useApiData<{ post: BlogPost; relatedPosts: BlogPost[]; relatedBooks: BookSummary[] }>(`blog-${slug}`, `/api/blog/${slug}`)
if (error.value || !data.value) throw createError({ statusCode: 404, statusMessage: 'Blog yazısı bulunamadı', fatal: true })
const d = computed(() => data.value!)
usePageSeo({ title: () => d.value.post.title, description: () => d.value.post.excerpt, image: () => d.value.post.image, type: 'article' })
</script>

<template>
  <div class="container bp">
    <Breadcrumb :items="[{ label: 'Blog', to: '/blog' }, { label: d.post.title }]" />
    <article class="bp__article">
      <h1 class="page-title">{{ d.post.title }}</h1>
      <time class="bp__date" :datetime="d.post.publishedAt">{{ formatDateTr(d.post.publishedAt) }}</time>
      <img :src="d.post.image" :alt="d.post.title" width="500" height="300" class="bp__img">
      <div class="prose">
        <p class="bp__lead">{{ d.post.excerpt }}</p>
        <p v-for="(p, i) in d.post.content" :key="i">{{ p }}</p>
      </div>
    </article>
    <section v-if="d.relatedBooks.length" class="section">
      <SectionHeading title="Yazıda Geçen Kitaplar" />
      <BookCarousel :books="d.relatedBooks" label="Yazıda geçen kitaplar" />
    </section>
    <section v-if="d.relatedPosts.length" class="section">
      <SectionHeading title="İlgili Yazılar" to="/blog" />
      <div class="bp__related"><BlogCard v-for="p in d.relatedPosts" :key="p.id" :post="p" /></div>
    </section>
  </div>
</template>

<style scoped>
.bp__article { max-width: 820px; margin: 0 auto; }
.bp__date { display: block; color: var(--muted); font-size: 13px; margin: -10px 0 16px; }
.bp__img { width: 100%; height: auto; border-radius: 8px; margin-bottom: 20px; }
.bp__lead { font-size: 17px; color: #333; font-weight: 600; }
.bp__related { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
@media (max-width: 900px) { .bp__related { grid-template-columns: 1fr; } }
</style>
