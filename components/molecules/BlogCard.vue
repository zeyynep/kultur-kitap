<script setup lang="ts">
/** Ana sayfadaki blog kartı: yuvarlak görsel, ortalı başlık, özet, turuncu "Devamı" */
import type { BlogPost } from '~/types'

withDefaults(defineProps<{ post: BlogPost; layout?: 'round' | 'row' }>(), { layout: 'round' })
</script>

<template>
  <article class="blog-card" :class="`blog-card--${layout}`">
    <NuxtLink :to="`/blog/${post.slug}`" class="blog-card__img" tabindex="-1">
      <img :src="post.image" :alt="post.title" width="500" height="300" loading="lazy">
    </NuxtLink>
    <div class="blog-card__body">
      <h3 class="blog-card__title"><NuxtLink :to="`/blog/${post.slug}`">{{ post.title }}</NuxtLink></h3>
      <p class="blog-card__excerpt">{{ post.excerpt }}</p>
      <time v-if="layout === 'row'" class="blog-card__date" :datetime="post.publishedAt">{{ formatDateTr(post.publishedAt) }}</time>
      <BaseButton :to="`/blog/${post.slug}`" size="sm" :icon-right="layout === 'round' ? 'chevron-right' : undefined">{{ layout === 'round' ? 'Devamı' : 'DEVAMI' }}</BaseButton>
    </div>
  </article>
</template>

<style scoped>
.blog-card--round { text-align: center; display: flex; flex-direction: column; align-items: center; }
.blog-card--round .blog-card__img img { width: 199px; height: 199px; border-radius: 50%; object-fit: cover; box-shadow: 0 6px 14px rgb(0 0 0 / 25%); }
.blog-card__title { font-family: var(--font-head); color: var(--navy-500); font-size: 18px; margin: 20px 0 30px; line-height: 21.6px; padding: 0 20px; }
.blog-card__title a:hover { text-decoration: underline; }
.blog-card__excerpt { font-size: 13px; line-height: 19.6px; color: #555; max-width: 440px; }
.blog-card--row { display: grid; grid-template-columns: 300px 1fr; gap: 24px; padding: 22px 0; border-bottom: 1px solid var(--line); }
.blog-card--row .blog-card__img img { width: 100%; height: auto; aspect-ratio: 5 / 3; object-fit: cover; border-radius: 6px; }
.blog-card--row .blog-card__title { margin-top: 0; font-size: 22px; }
.blog-card__date { display: block; color: var(--muted); font-size: 12px; margin: -4px 0 12px; }
@media (max-width: 700px) {
  .blog-card--row { grid-template-columns: 1fr; }
}
</style>
