<script setup lang="ts">
const props = defineProps<{ value: string; name: string; id?: string }>()
const model = defineModel<string>({ default: '' })
const checked = computed(() => model.value === props.value)
</script>

<template>
  <label class="radio" :class="{ 'radio--checked': checked }">
    <input :id="id" v-model="model" type="radio" :name="name" :value="value" class="radio__input">
    <span class="radio__dot" aria-hidden="true" />
    <span class="radio__label"><slot /></span>
  </label>
</template>

<style scoped>
.radio { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; }
.radio__input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.radio__dot { width: 20px; height: 20px; border: 2px solid var(--navy-700); border-radius: 50%; display: grid; place-items: center; flex-shrink: 0; }
.radio--checked .radio__dot::after { content: ''; width: 10px; height: 10px; border-radius: 50%; background: var(--navy-700); }
.radio__input:focus-visible + .radio__dot { outline: 2px solid var(--orange-500); outline-offset: 2px; }
</style>
