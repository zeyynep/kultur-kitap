<script setup lang="ts">
import type { SelectOption } from '~/types/ui'

withDefaults(defineProps<{ id?: string; options: SelectOption[]; placeholder?: string; invalid?: boolean }>(), {
  id: undefined,
  placeholder: '',
  invalid: false
})
const model = defineModel<string>({ default: '' })
</script>

<template>
  <select :id="id" v-model="model" class="select" :class="{ 'select--invalid': invalid }" :aria-invalid="invalid || undefined">
    <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
    <option v-for="o in options" :key="o.value" :value="o.value" :disabled="o.disabled">{{ o.label }}</option>
  </select>
</template>

<style scoped>
.select {
  width: 100%;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  padding: 10px 34px 10px 12px;
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='m4 9 8 8 8-8' fill='none' stroke='%23555' stroke-width='2.4'/%3E%3C/svg%3E") no-repeat right 12px center / 12px;
  appearance: none;
  outline: none;
}
.select:focus { border-color: var(--navy-600); }
.select--invalid { border-color: var(--red-500); }
</style>
