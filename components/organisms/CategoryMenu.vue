<script setup lang="ts">
/** Listeleme sayfalarındaki sol "Kategoriler" sütunu (SSR ile gelir) */
import type { CategoryNode } from '~/types'

defineProps<{ categories: CategoryNode[]; activeSlug?: string }>()
const open = ref(false)
</script>

<template>
  <aside class="cm" aria-label="Kategoriler">
    <h2 class="cm__title">
      <button type="button" class="cm__toggle" :aria-expanded="open" @click="open = !open">
        Kategoriler <BaseIcon :name="open ? 'chevron-up' : 'chevron-down'" :size="14" class="cm__chev" />
      </button>
    </h2>
    <ul class="cm__list" :class="{ 'is-open': open }">
      <NavigationItem v-for="c in categories" :key="c.id" :category="c" :active-slug="activeSlug" @navigate="open = false" />
    </ul>
  </aside>
</template>

<style scoped>
.cm { width: 100%; }
.cm__title { margin-bottom: 24px; }
.cm__toggle { width: 100%; border: 0; background: var(--navy-700); color: #fff; font-size: 18px; font-weight: 400; padding: 8px 0 10px; border-radius: 6px 6px 0 0; position: relative; cursor: default; }
.cm__toggle::after { content: ''; position: absolute; left: 50%; bottom: -10px; transform: translateX(-50%); border-left: 46px solid transparent; border-right: 46px solid transparent; border-top: 10px solid var(--navy-700); }
.cm__chev { display: none; }
.cm__list { margin: 0; padding: 0 4px 0 8px; }
@media (max-width: 1023px) {
  .cm__toggle { cursor: pointer; border-radius: 6px; display: flex; align-items: center; justify-content: center; gap: 8px; }
  .cm__toggle::after { display: none; }
  .cm__chev { display: inline-block; }
  .cm__list { display: none; border: 1px solid var(--line); border-radius: 0 0 6px 6px; padding: 8px 12px; margin-top: -18px; }
  .cm__list.is-open { display: block; }
}
</style>
