<script setup lang="ts">
const props = withDefaults(defineProps<{ name: string; src?: string | null; size?: number }>(), { src: null, size: 40 })
const initials = computed(() =>
  props.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p.charAt(0).toLocaleUpperCase('tr-TR'))
    .join('')
)
</script>

<template>
  <span class="avatar" :style="{ width: `${size}px`, height: `${size}px`, fontSize: `${Math.round(size / 2.6)}px` }">
    <img v-if="src" :src="src" :alt="name" :width="size" :height="size" loading="lazy">
    <span v-else aria-hidden="true">{{ initials }}</span>
    <span v-if="!src" class="sr-only">{{ name }}</span>
  </span>
</template>

<style scoped>
.avatar { display: inline-grid; place-items: center; border-radius: 50%; background: var(--navy-100); color: var(--navy-700); font-weight: 700; overflow: hidden; flex-shrink: 0; }
.avatar img { width: 100%; height: 100%; object-fit: cover; }
</style>
