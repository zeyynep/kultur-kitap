<script setup lang="ts">
import type { ToastMessage } from '~/types/ui'

defineProps<{ toast: ToastMessage }>()
const emit = defineEmits<{ (e: 'close'): void }>()
const icons = { success: 'check', error: 'alert', info: 'info', warning: 'alert' } as const
</script>

<template>
  <div class="toast" :class="`toast--${toast.type}`" :role="toast.type === 'error' ? 'alert' : 'status'">
    <BaseIcon :name="icons[toast.type]" :size="18" />
    <span class="toast__msg">{{ toast.message }}</span>
    <NuxtLink v-if="toast.actionLabel && toast.actionTo" :to="toast.actionTo" class="toast__action" @click="emit('close')">{{ toast.actionLabel }}</NuxtLink>
    <button type="button" class="toast__close" aria-label="Bildirimi kapat" @click="emit('close')"><BaseIcon name="close" :size="14" /></button>
  </div>
</template>

<style scoped>
.toast { display: flex; align-items: center; gap: 10px; min-width: 280px; max-width: 420px; padding: 12px 14px; border-radius: 6px; color: #fff; box-shadow: var(--shadow-pop); font-size: 13.5px; }
.toast--success { background: #2f7d43; }
.toast--error { background: #c2332e; }
.toast--info { background: var(--navy-700); }
.toast--warning { background: #c77712; }
.toast__msg { flex: 1; }
.toast__action { background: rgb(255 255 255 / 18%); padding: 4px 8px; border-radius: 3px; white-space: nowrap; font-weight: 700; font-size: 12px; }
.toast__action:hover { background: rgb(255 255 255 / 30%); }
.toast__close { border: 0; background: none; color: #fff; opacity: 0.8; padding: 2px; }
</style>
