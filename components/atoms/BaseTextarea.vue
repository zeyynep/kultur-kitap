<script setup lang="ts">
withDefaults(defineProps<{ id?: string; placeholder?: string; rows?: number; invalid?: boolean; maxlength?: number }>(), {
  id: undefined,
  placeholder: '',
  rows: 4,
  invalid: false,
  maxlength: undefined
})
const model = defineModel<string>({ default: '' })
</script>

<template>
  <textarea
    :id="id"
    v-model="model"
    class="textarea"
    :class="{ 'textarea--invalid': invalid }"
    :rows="rows"
    :maxlength="maxlength"
    :placeholder="placeholder"
    :aria-invalid="invalid || undefined"
  />
</template>

<style scoped>
.textarea {
  width: 100%;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  resize: vertical;
  min-height: 80px;
  outline: none;
}
.textarea:focus { border-color: var(--navy-600); box-shadow: 0 0 0 3px rgb(27 61 143 / 12%); }
.textarea--invalid { border-color: var(--red-500); }
</style>
