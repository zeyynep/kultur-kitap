<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'solid' | 'dotted' | 'dashed'; spacing?: number }>(), { variant: 'solid', spacing: 16 })
</script>

<template>
  <hr class="divider" :class="`divider--${variant}`" :style="{ margin: `${spacing}px 0` }">
</template>

<style scoped>
.divider { border: 0; border-top: 1px solid var(--line); }
.divider--dotted { border-top: 2px dotted #c8c8c8; }
.divider--dashed { border-top: 1px dashed #bdbdbd; }
</style>
