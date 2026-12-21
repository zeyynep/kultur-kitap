<script setup lang="ts">
/** Projede kullanılan tüm ikonlar — harici ikon fontu yerine satır içi SVG */
import type { IconName } from '~/types/ui'

const props = withDefaults(defineProps<{ name: IconName; size?: number | string; title?: string }>(), {
  size: 18,
  title: ''
})

const paths: Record<IconName, string> = {
  search: '<circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="m16.5 16.5 5 5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  user: '<circle cx="12" cy="7.5" r="4.5" fill="currentColor"/><path d="M3.5 21c0-4.4 3.8-8 8.5-8s8.5 3.6 8.5 8z" fill="currentColor"/>',
  basket: '<path d="M2 9h20l-2.2 10.2a2 2 0 0 1-2 1.6H6.2a2 2 0 0 1-2-1.6z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 9 11 3M17 9 13 3M8 13v4M12 13v4M16 13v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  menu: '<path d="M4 6h16M8 12h12M4 18h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  close: '<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  heart: '<path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1C19.5 15.9 12 20.5 12 20.5z" fill="none" stroke="currentColor" stroke-width="2"/>',
  'heart-filled': '<path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1C19.5 15.9 12 20.5 12 20.5z" fill="currentColor"/>',
  'chevron-left': '<path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  'chevron-right': '<path d="m9 4 8 8-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  'chevron-down': '<path d="m4 9 8 8 8-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  'chevron-up': '<path d="m4 15 8-8 8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  'arrow-right': '<path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  'arrow-up': '<path d="M12 20V5m-6 6 6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  'arrow-down': '<path d="M12 4v15m-6-6 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  home: '<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z" fill="currentColor"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  plus: '<path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  minus: '<path d="M4 12h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  check: '<path d="m4 12.5 5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>',
  eye: '<path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z" fill="currentColor"/><circle cx="12" cy="12" r="3.6" fill="#fff"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>',
  'eye-off': '<path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 3l18 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="2"/>',
  sliders: '<path d="M3 6h11M18 6h3M3 12h3M10 12h11M3 18h13M20 18h1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="6" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="12" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="18" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/>',
  truck: '<path d="M2 6h12v10H2zM14 9h4l3 3.5V16h-7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="6" cy="17.5" r="2" fill="#fff" stroke="currentColor" stroke-width="1.8"/><circle cx="17" cy="17.5" r="2" fill="#fff" stroke="currentColor" stroke-width="1.8"/>',
  gift: '<rect x="3" y="9" width="18" height="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 13v8h14v-8M12 9v12M12 9S10 4 7.5 5.5 9 9 12 9zm0 0s2-5 4.5-3.5S15 9 12 9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  question: '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M9.2 9.3a3 3 0 1 1 4.4 2.6c-1 .6-1.6 1.2-1.6 2.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.6" r="1.3" fill="currentColor"/>',
  facebook: '<path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7h3l.5-4h-3.5V9c0-.6.4-1 1-1z" fill="currentColor"/>',
  x: '<path d="M4 3h4.5l4.2 5.8L17.8 3H20l-6.3 7.3L20.8 21h-4.5l-4.6-6.3L6.2 21H4l6.7-7.7z" fill="currentColor"/>',
  linkedin: '<path d="M4.5 9h3.6v11H4.5zM6.3 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10.3 9h3.4v1.6c.5-.9 1.7-1.9 3.6-1.9 3.6 0 4.2 2.4 4.2 5.4V20h-3.6v-5.1c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20h-3.6z" fill="currentColor"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/>',
  youtube: '<path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8z" fill="currentColor"/><path d="m10 15.2 5.2-3.2L10 8.8z" fill="#fff"/>',
  spotify: '<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M6.5 9.5c3.8-1.1 8-.8 11 1M7.2 12.6c3-.8 6.3-.5 8.8.9M7.8 15.4c2.4-.6 4.8-.4 6.8.7" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
  phone: '<path d="M6.6 2.8 9 2.2l1.8 4.6-2.2 1.6a12 12 0 0 0 7 7l1.6-2.2 4.6 1.8-.6 2.4A3 3 0 0 1 18.3 20C10.4 19.6 4.4 13.6 4 5.7a3 3 0 0 1 2.6-2.9z" fill="currentColor"/>',
  mail: '<rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3 6.5 9 6.5 9-6.5" fill="none" stroke="currentColor" stroke-width="2"/>',
  'map-pin': '<path d="M12 22s7-6.6 7-12.2A7 7 0 0 0 5 9.8C5 15.4 12 22 12 22z" fill="currentColor"/><circle cx="12" cy="9.8" r="2.6" fill="#fff"/>',
  book: '<path d="M3 4.5C5.5 3.5 9 3.5 12 5.5c3-2 6.5-2 9-1V19c-2.5-1-6-1-9 1-3-2-6.5-2-9-1z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 5.5V20" stroke="currentColor" stroke-width="1.9"/>',
  info: '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.5" r="1.4" fill="currentColor"/>',
  alert: '<path d="M12 3 2 20h20z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.3" r="1.2" fill="currentColor"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m13.5 6.5 4 4" stroke="currentColor" stroke-width="2"/>',
  logout: '<path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M3 7.5 12 12l9-4.5M12 12v9" fill="none" stroke="currentColor" stroke-width="1.9"/>',
  star: '<path d="m12 2.8 2.8 6 6.4.6-4.8 4.3 1.4 6.4L12 16.8l-5.8 3.3 1.4-6.4-4.8-4.3 6.4-.6z" fill="currentColor"/>',
  tag: '<path d="M3 12V3h9l9 9-9 9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="7.5" cy="7.5" r="1.6" fill="currentColor"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="1" fill="currentColor"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1" fill="currentColor"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1" fill="currentColor"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1" fill="currentColor"/>',
  users: '<circle cx="9" cy="8" r="3.6" fill="currentColor"/><path d="M2 20c0-3.6 3.1-6.5 7-6.5s7 2.9 7 6.5z" fill="currentColor"/><circle cx="17" cy="9" r="2.8" fill="currentColor" opacity=".6"/><path d="M15.5 13.6c3.6-.4 6.5 2.2 6.5 5.4h-4.6" fill="currentColor" opacity=".6"/>',
  file: '<path d="M6 2h8l5 5v15H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 2v5h5M9 13h7M9 17h7" stroke="currentColor" stroke-width="2"/>',
  'house-plus': '<path d="M3 11 12 3l9 8M5 9.5V21h14V9.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="17" cy="17" r="4.5" fill="currentColor"/><path d="M17 15v4M15 17h4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 10h20" stroke="currentColor" stroke-width="2.5"/><path d="M6 15h4" stroke="currentColor" stroke-width="2"/>',
  bank: '<path d="M2 9 12 3l10 6zM4 10v8M9 10v8M15 10v8M20 10v8M2 21h20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  'double-right': '<path d="m5 5 7 7-7 7M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
}

const svg = computed(() => paths[props.name])
const px = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
</script>

<template>
  <svg
    class="base-icon"
    viewBox="0 0 24 24"
    :width="px"
    :height="px"
    :role="title ? 'img' : undefined"
    :aria-hidden="title ? undefined : 'true'"
    :aria-label="title || undefined"
    focusable="false"
    v-html="svg"
  />
</template>

<style scoped>
.base-icon {
  display: inline-block;
  flex-shrink: 0;
  vertical-align: middle;
}
</style>
