<script setup lang="ts">
defineOptions({ inheritAttrs: false })
withDefaults(
  defineProps<{
    id?: string
    type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'search' | 'date' | 'url'
    placeholder?: string
    invalid?: boolean
    variant?: 'box' | 'line'
    autocomplete?: string
  }>(),
  { id: undefined, type: 'text', placeholder: '', invalid: false, variant: 'box', autocomplete: undefined }
)
const model = defineModel<string | number | null>({ default: '' })
</script>

<template>
  <input
    :id="id"
    v-model="model"
    :type="type"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :aria-invalid="invalid || undefined"
    class="input"
    :class="[`input--${variant}`, { 'input--invalid': invalid }]"
    v-bind="$attrs"
  >
</template>

<style scoped>
.input {
  width: 100%;
  font-size: 14px;
  color: var(--text);
  background: #fff;
  outline: none;
}
.input--box {
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
}
.input--box:focus { border-color: var(--navy-600); box-shadow: 0 0 0 3px rgb(27 61 143 / 12%); }
.input--line {
  border: 0;
  border-bottom: 1px solid #bbb;
  padding: 10px 2px;
  font-size: 15px;
}
.input--line:focus { border-bottom-color: var(--navy-700); }
.input--invalid { border-color: var(--red-500) !important; }
.input:disabled { background: var(--grey-bg); color: var(--muted); }
</style>
