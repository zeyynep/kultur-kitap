<script setup lang="ts">
/** Yönetim paneli: sıralı kitap listesi seçici (ana sayfa listeleri, öneriler) */
import type { Book } from '~/types'

const props = defineProps<{ books: Book[]; label: string; max?: number }>()
const model = defineModel<string[]>({ required: true })
const q = ref('')
const results = computed(() => {
  const n = q.value.trim().toLocaleLowerCase('tr-TR')
  if (n.length < 2) return []
  return props.books.filter((b) => !model.value.includes(b.id) && (b.title.toLocaleLowerCase('tr-TR').includes(n) || b.isbn.includes(n))).slice(0, 8)
})
const selected = computed(() => model.value.map((id) => props.books.find((b) => b.id === id)).filter((b): b is Book => Boolean(b)))
function add(id: string) {
  if (props.max && model.value.length >= props.max) return
  model.value = [...model.value, id]
  q.value = ''
}
function remove(id: string) {
  model.value = model.value.filter((x) => x !== id)
}
function move(i: number, dir: -1 | 1) {
  const arr = [...model.value]
  const j = i + dir
  if (j < 0 || j >= arr.length) return
  ;[arr[i], arr[j]] = [arr[j]!, arr[i]!]
  model.value = arr
}
</script>

<template>
  <div class="bpk">
    <div class="bpk__head"><strong>{{ label }}</strong><small>{{ model.length }}{{ max ? ` / ${max}` : '' }} kitap</small></div>
    <div class="bpk__search">
      <BaseInput v-model="q" type="search" placeholder="Kitap adı veya ISBN ile ekle…" :aria-label="`${label} listesine kitap ekle`" />
      <ul v-if="results.length" class="bpk__results">
        <li v-for="b in results" :key="b.id"><button type="button" @click="add(b.id)"><BaseIcon name="plus" :size="12" /> {{ b.title }} <small>{{ b.isbn }}</small></button></li>
      </ul>
    </div>
    <ol class="bpk__list">
      <li v-for="(b, i) in selected" :key="b.id">
        <span class="bpk__n">{{ i + 1 }}</span>
        <img :src="b.coverImage" :alt="''" width="22" height="34">
        <span class="bpk__title">{{ b.title }}</span>
        <button type="button" :disabled="i === 0" aria-label="Yukarı taşı" @click="move(i, -1)"><BaseIcon name="chevron-up" :size="12" /></button>
        <button type="button" :disabled="i === selected.length - 1" aria-label="Aşağı taşı" @click="move(i, 1)"><BaseIcon name="chevron-down" :size="12" /></button>
        <button type="button" class="bpk__rm" aria-label="Listeden çıkar" @click="remove(b.id)"><BaseIcon name="close" :size="12" /></button>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.bpk { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; background: #fff; }
.bpk__head { display: flex; justify-content: space-between; margin-bottom: 8px; }
.bpk__head small { color: #64748b; }
.bpk__search { position: relative; }
.bpk__results { position: absolute; left: 0; right: 0; top: 100%; z-index: 10; list-style: none; margin: 2px 0 0; padding: 4px 0; background: #fff; box-shadow: var(--shadow-pop); border-radius: 6px; }
.bpk__results button { width: 100%; text-align: left; border: 0; background: none; padding: 6px 10px; font-size: 13px; }
.bpk__results button:hover { background: #eff6ff; }
.bpk__results small { color: #94a3b8; }
.bpk__list { list-style: none; padding: 0; margin: 10px 0 0; max-height: 320px; overflow-y: auto; }
.bpk__list li { display: grid; grid-template-columns: 22px 22px 1fr auto auto auto; gap: 8px; align-items: center; padding: 4px 0; border-bottom: 1px solid #f1f5f9; font-size: 13px; }
.bpk__n { color: #94a3b8; font-size: 11px; }
.bpk__list button { border: 1px solid #e2e8f0; background: #fff; border-radius: 4px; width: 24px; height: 24px; display: grid; place-items: center; }
.bpk__list button:disabled { opacity: 0.3; }
.bpk__rm { color: #dc2626; }
.bpk__title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
</style>
