<script setup lang="ts">
/** Kategori listesi öğesi: alt kategorisi varsa yanında "→" kutusu ile açılır */
import type { CategoryNode } from '~/types'

const props = defineProps<{ category: CategoryNode; activeSlug?: string }>()
const emit = defineEmits<{ (e: 'navigate'): void }>()
const hasChildren = computed(() => props.category.children.length > 0)
const isActive = computed(() => props.activeSlug === props.category.slug || props.category.children.some((c) => c.slug === props.activeSlug))
const open = ref(isActive.value)
const panelId = `cat-${props.category.id}`
</script>

<template>
  <li class="nav-item" :class="{ 'is-active': isActive }">
    <div class="nav-item__row">
      <NuxtLink :to="`/kategori/${category.slug}`" class="nav-item__link" @click="emit('navigate')">{{ category.name }}</NuxtLink>
      <button
        v-if="hasChildren"
        type="button"
        class="nav-item__toggle"
        :aria-expanded="open"
        :aria-controls="panelId"
        :aria-label="`${category.name} alt kategorilerini ${open ? 'gizle' : 'göster'}`"
        @click="open = !open"
      >
        <BaseIcon :name="open ? 'chevron-down' : 'arrow-right'" :size="14" />
      </button>
    </div>
    <ul v-if="hasChildren" v-show="open" :id="panelId" class="nav-item__children">
      <li v-for="c in category.children" :key="c.id">
        <NuxtLink
          :to="`/kategori/${category.slug}/${c.slug}`"
          class="nav-item__child"
          :class="{ 'is-current': c.slug === activeSlug }"
          @click="emit('navigate')"
        >
          {{ c.name }}
        </NuxtLink>
      </li>
    </ul>
  </li>
</template>

<style scoped>
.nav-item { list-style: none; }
.nav-item__row { display: flex; align-items: center; justify-content: space-between; gap: 6px; min-height: 32px; }
.nav-item__link { font-size: 12.5px; color: #333; padding: 6px 0; flex: 1; }
.nav-item__link:hover, .is-active > .nav-item__row .nav-item__link { color: var(--navy-700); font-weight: 700; }
.nav-item__toggle { width: 32px; height: 28px; border: 1px solid #cfd3dc; background: #fff; border-radius: 3px; color: #555; display: grid; place-items: center; }
.nav-item__toggle:hover { border-color: var(--navy-700); color: var(--navy-700); }
.nav-item__children { margin: 0 0 6px 10px; padding: 0 0 0 10px; border-left: 2px solid var(--navy-100); }
.nav-item__child { display: block; font-size: 12px; padding: 4px 0; color: #555; }
.nav-item__child:hover, .nav-item__child.is-current { color: var(--navy-700); font-weight: 700; }
</style>
