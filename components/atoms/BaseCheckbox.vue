<script setup lang="ts">
withDefaults(defineProps<{ id?: string; round?: boolean; invalid?: boolean }>(), { id: undefined, round: false, invalid: false })
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label class="check" :class="{ 'check--round': round, 'check--invalid': invalid }">
    <input :id="id" v-model="model" type="checkbox" class="check__input">
    <span class="check__box" aria-hidden="true"><BaseIcon v-if="model" name="check" :size="12" /></span>
    <span class="check__label"><slot /></span>
  </label>
</template>

<style scoped>
.check { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; font-size: 13.5px; }
.check__input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.check__box {
  width: 18px; height: 18px; border: 1.5px solid #888; border-radius: 3px;
  display: grid; place-items: center; color: #fff; background: #fff; flex-shrink: 0;
}
.check--round .check__box { border-radius: 50%; width: 20px; height: 20px; border-color: var(--navy-700); }
.check__input:checked + .check__box { background: var(--navy-700); border-color: var(--navy-700); }
.check__input:focus-visible + .check__box { outline: 2px solid var(--orange-500); outline-offset: 2px; }
.check--invalid .check__box { border-color: var(--red-500); }
</style>
