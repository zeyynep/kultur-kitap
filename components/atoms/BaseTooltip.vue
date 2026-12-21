<script setup lang="ts">
withDefaults(defineProps<{ text: string; placement?: 'top' | 'bottom' }>(), { placement: 'top' })
</script>

<template>
  <span class="tooltip" :class="`tooltip--${placement}`">
    <slot />
    <span class="tooltip__bubble" role="tooltip">{{ text }}</span>
  </span>
</template>

<style scoped>
.tooltip { position: relative; display: inline-flex; }
.tooltip__bubble {
  position: absolute; left: 50%; transform: translateX(-50%);
  background: #c0473a; color: #fff; font-size: 13px; padding: 5px 10px; border-radius: 4px;
  white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity 0.15s; z-index: 20;
}
.tooltip--top .tooltip__bubble { bottom: calc(100% + 8px); }
.tooltip--bottom .tooltip__bubble { top: calc(100% + 8px); }
.tooltip:hover .tooltip__bubble, .tooltip:focus-within .tooltip__bubble { opacity: 1; }
</style>
