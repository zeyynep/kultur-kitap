<script setup lang="ts">
/** Referanstaki turuncu filtre ikonu + açılır "Sırala" menüsü ve "Tükenenleri Göster" seçeneği */
import type { SortOption } from '~/types'

const props = withDefaults(defineProps<{ modelValue: SortOption; showOutOfStock?: boolean; showStockToggle?: boolean }>(), { showOutOfStock: false, showStockToggle: true })
const emit = defineEmits<{ (e: 'update:modelValue', v: SortOption): void; (e: 'update:showOutOfStock', v: boolean): void }>()
const open = ref(false)
const root = ref<HTMLElement | null>(null)
const menuId = useId()

function choose(v: SortOption) {
  emit('update:modelValue', v)
  open.value = false
}
function onDoc(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) open.value = false
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}
onMounted(() => {
  document.addEventListener('click', onDoc)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDoc)
  document.removeEventListener('keydown', onKey)
})
const stock = computed({ get: () => props.showOutOfStock, set: (v: boolean) => emit('update:showOutOfStock', v) })
</script>

<template>
  <div ref="root" class="sort">
    <BaseTooltip text="Sırala" placement="top">
      <button type="button" class="sort__trigger" :aria-expanded="open" :aria-controls="menuId" aria-haspopup="true" @click="open = !open">
        <BaseIcon name="sliders" :size="22" />
        <span class="sr-only">Sırala</span>
      </button>
    </BaseTooltip>
    <div v-show="open" :id="menuId" class="sort__menu" role="menu">
      <button
        v-for="o in SORT_CHOICES"
        :key="o.value"
        type="button"
        role="menuitemradio"
        :aria-checked="modelValue === o.value"
        class="sort__opt"
        :class="{ 'is-active': modelValue === o.value }"
        @click="choose(o.value)"
      >
        <span class="sort__icon">{{ o.icon }}</span>{{ o.label }}
      </button>
      <div v-if="showStockToggle" class="sort__opt sort__opt--check">
        <BaseCheckbox v-model="stock">Tükenenleri Göster</BaseCheckbox>
      </div>
      <button v-if="modelValue !== 'featured'" type="button" class="sort__reset" @click="choose('featured')">Sıralamayı temizle</button>
    </div>
  </div>
</template>

<style scoped>
.sort { position: relative; }
.sort__trigger { border: 0; background: transparent; color: var(--orange-500); width: 46px; height: 100%; min-height: 40px; display: grid; place-items: center; }
.sort__menu { position: absolute; right: 0; top: calc(100% + 4px); width: 200px; background: #fff; box-shadow: var(--shadow-pop); border-radius: 4px; z-index: 30; padding: 4px 0; }
.sort__opt { display: flex; align-items: center; width: 100%; gap: 6px; border: 0; background: #fff; padding: 7px 10px; font-size: 13px; text-align: left; border-bottom: 1px solid #eee; }
.sort__opt:hover, .sort__opt.is-active { background: #f3f5fb; color: var(--navy-700); }
.sort__icon { width: 38px; font-weight: 800; font-size: 15px; color: #222; text-align: left; }
.sort__opt--check { padding-left: 12px; }
.sort__reset { border: 0; background: none; color: var(--author); font-size: 12px; padding: 6px 12px; }
</style>
