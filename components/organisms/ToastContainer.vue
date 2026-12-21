<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div class="tc" aria-live="polite">
    <TransitionGroup name="toast">
      <ToastItem v-for="t in ui.toasts" :key="t.id" :toast="t" @close="ui.dismissToast(t.id)" />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.tc { position: fixed; right: 16px; top: 16px; z-index: 1100; display: flex; flex-direction: column; gap: 8px; }
.toast-enter-active, .toast-leave-active { transition: all 0.2s ease; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateX(20px); }
@media (max-width: 560px) { .tc { left: 10px; right: 10px; top: 10px; } }
</style>
