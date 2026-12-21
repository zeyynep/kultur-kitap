<script setup lang="ts">
/** Sepetteki lacivert adet kutusu: "— [ 1 ] ✚" */
const props = withDefaults(defineProps<{ max?: number; min?: number; disabled?: boolean; label?: string }>(), { max: 99, min: 1, disabled: false, label: 'Adet' })
const model = defineModel<number>({ required: true })
const draft = ref(String(model.value))
watch(model, (v) => {
  draft.value = String(v)
})
function set(v: number) {
  const n = Math.max(props.min, Math.min(props.max, Math.floor(v)))
  draft.value = String(n)
  if (n !== model.value) model.value = n
}
function commit() {
  const n = Number(draft.value)
  set(Number.isFinite(n) && n > 0 ? n : props.min)
}
</script>

<template>
  <div class="qty" role="group" :aria-label="label">
    <button type="button" class="qty__btn" :disabled="disabled || model <= min" aria-label="Adedi azalt" @click="set(model - 1)">
      <BaseIcon name="minus" :size="12" />
    </button>
    <input
      v-model="draft"
      class="qty__input"
      type="text"
      inputmode="numeric"
      :aria-label="label"
      :disabled="disabled"
      @blur="commit"
      @keydown.enter.prevent="commit"
    >
    <button type="button" class="qty__btn" :disabled="disabled || model >= max" aria-label="Adedi artır" @click="set(model + 1)">
      <BaseIcon name="plus" :size="12" />
    </button>
  </div>
</template>

<style scoped>
.qty { display: inline-flex; align-items: center; background: var(--navy-700); border-radius: 4px; padding: 4px; gap: 4px; }
.qty__btn { width: 30px; height: 34px; border: 0; background: transparent; color: #fff; display: grid; place-items: center; }
.qty__btn:disabled { opacity: 0.4; cursor: not-allowed; }
.qty__input { width: 56px; height: 36px; border: 0; border-radius: 3px; text-align: center; font-size: 18px; font-weight: 700; }
</style>
