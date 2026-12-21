<script setup lang="ts">
/** Kurumsal ve yasal sayfalar için ortak şablon (SSG ile üretilir) */
import type { StaticPageContent } from '~/content/pages'

const props = defineProps<{ page: StaticPageContent }>()
usePageSeo({ title: props.page.title, description: props.page.description })
</script>

<template>
  <div class="container sp">
    <Breadcrumb :items="[...(page.parent ? [page.parent] : []), { label: page.title }]" />
    <h1 class="page-title">{{ page.title }}</h1>
    <p v-if="page.lead" class="sp__lead">{{ page.lead }}</p>
    <div class="sp__body prose">
      <section v-for="(s, i) in page.sections" :key="i">
        <h2 v-if="s.heading">{{ s.heading }}</h2>
        <p v-for="(p, j) in s.paragraphs ?? []" :key="j">{{ p }}</p>
        <ul v-if="s.list"><li v-for="(li, k) in s.list" :key="k">{{ li }}</li></ul>
      </section>
      <slot />
    </div>
    <p class="sp__note">Bu metin eğitim projesi için hazırlanmış örnek bir metindir ve hukuki geçerliliği yoktur. Son güncelleme: {{ page.updated }}</p>
  </div>
</template>

<style scoped>
.sp { max-width: 980px; padding-top: 10px; }
.sp__lead { font-size: 16px; color: #444; margin-bottom: 20px; }
.sp__body { background: #fff; }
.sp__note { margin-top: 30px; font-size: 12px; color: var(--muted); border-top: 1px solid var(--line); padding-top: 12px; }
</style>
