<script setup lang="ts">
withDefaults(defineProps<{ label?: string; for?: string; error?: string; hint?: string; required?: boolean }>(), {
  label: '',
  for: undefined,
  error: '',
  hint: '',
  required: false
})
</script>

<template>
  <div class="field" :class="{ 'field--error': error }">
    <BaseLabel v-if="label" :for="$props.for" :required="required">{{ label }}</BaseLabel>
    <slot />
    <p v-if="error" :id="$props.for ? `${$props.for}-error` : undefined" class="field__error" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.field { display: flex; flex-direction: column; min-width: 0; }
.field__error { color: var(--red-500); font-size: 12px; margin: 5px 0 0; }
.field__hint { color: var(--muted); font-size: 12px; margin: 5px 0 0; }
</style>
