<script setup lang="ts">
/** Arama kutusu: arama türü seçimi + anlık öneriler (debounce) + arama geçmişi */
import type { SearchType } from '~/types'

const props = withDefaults(defineProps<{ autofocus?: boolean; initialQuery?: string; initialType?: SearchType; variant?: 'header' | 'page' | 'inline' }>(), {
  autofocus: false,
  initialQuery: '',
  initialType: 'all',
  variant: 'header'
})
const emit = defineEmits<{ (e: 'submitted'): void }>()
const searchStore = useSearchStore()
const q = ref(props.initialQuery)
const type = ref<SearchType>(props.initialType)
const focused = ref(false)
const activeIndex = ref(-1)
const input = ref<HTMLInputElement | null>(null)
const listId = useId()
const { suggestions, loading } = useSearchSuggestions(q, type)

watch(() => props.initialQuery, (v) => {
  q.value = v
})

const showPanel = computed(() => focused.value && (q.value.trim().length >= 2 || searchStore.history.length > 0))
const options = computed(() => suggestions.value?.books ?? [])

async function submit() {
  const term = q.value.trim()
  if (!term) {
    input.value?.focus()
    return
  }
  if (activeIndex.value >= 0 && options.value[activeIndex.value]) {
    const b = options.value[activeIndex.value]!
    focused.value = false
    emit('submitted')
    await navigateTo(`/kitap/${b.slug}`)
    return
  }
  searchStore.remember(term)
  focused.value = false
  emit('submitted')
  await navigateTo({ path: '/arama', query: { q: term, ...(type.value !== 'all' ? { tur: type.value } : {}) } })
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIndex.value = Math.min(activeIndex.value + 1, options.value.length - 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIndex.value = Math.max(activeIndex.value - 1, -1)
  } else if (e.key === 'Escape') {
    focused.value = false
  }
}
function onBlur() {
  setTimeout(() => {
    focused.value = false
  }, 150)
}
watch(q, () => {
  activeIndex.value = -1
})
onMounted(() => {
  if (props.autofocus) input.value?.focus()
})
</script>

<template>
  <form class="sb" :class="`sb--${variant}`" role="search" @submit.prevent="submit">
    <template v-if="variant !== 'inline'">
      <label class="sr-only" :for="`${listId}-type`">Arama türü</label>
      <select :id="`${listId}-type`" v-model="type" class="sb__type" aria-label="Arama türü">
        <option v-for="o in SEARCH_TYPE_OPTIONS" :key="o.value" :value="o.value">{{ o.label }}</option>
      </select>
    </template>
    <div class="sb__field">
      <input
        ref="input"
        v-model="q"
        class="sb__input"
        type="search"
        name="q"
        autocomplete="off"
        :placeholder="variant === 'inline' ? 'Kitap, Yazar, ISBN Ara' : 'Kitap, yazar, ISBN veya anahtar kelime ara…'"
        aria-label="Arama"
        role="combobox"
        :aria-expanded="showPanel"
        :aria-controls="listId"
        :aria-activedescendant="activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined"
        @focus="focused = true"
        @blur="onBlur"
        @keydown="onKey"
      >
      <BaseSpinner v-if="loading" :size="16" class="sb__spin" />
      <div v-if="showPanel" :id="listId" class="sb__panel" role="listbox">
        <template v-if="q.trim().length >= 2">
          <p v-if="suggestions && !suggestions.total && !loading" class="sb__empty">“{{ q }}” için sonuç bulunamadı.</p>
          <template v-else-if="suggestions">
            <p class="sb__count">{{ suggestions.total }} kitap bulundu</p>
            <NuxtLink
              v-for="(b, i) in options"
              :id="`${listId}-${i}`"
              :key="b.id"
              :to="`/kitap/${b.slug}`"
              role="option"
              :aria-selected="i === activeIndex"
              class="sb__opt"
              :class="{ 'is-active': i === activeIndex }"
              @click="emit('submitted')"
            >
              <img :src="b.coverImage" :alt="''" width="32" height="50" loading="lazy">
              <span><strong>{{ b.title }}</strong><small v-if="b.author">{{ b.author.name }}</small></span>
              <BasePrice :value="b.salePrice" size="sm" />
            </NuxtLink>
            <div v-if="suggestions.authors.length" class="sb__authors">
              <span>Yazarlar:</span>
              <NuxtLink v-for="a in suggestions.authors" :key="a.slug" :to="`/yazar/${a.slug}`" @click="emit('submitted')">{{ a.name }}</NuxtLink>
            </div>
            <button v-if="suggestions.total > options.length" type="submit" class="sb__all">Tüm sonuçları göster ({{ suggestions.total }})</button>
          </template>
        </template>
        <div v-else class="sb__history">
          <div class="sb__history-head"><span>Son aramalarınız</span><button type="button" @click="searchStore.clearHistory()">Temizle</button></div>
          <NuxtLink v-for="h in searchStore.history" :key="h" :to="{ path: '/arama', query: { q: h } }" class="sb__hist" @click="emit('submitted')">
            <BaseIcon name="search" :size="12" /> {{ h }}
          </NuxtLink>
        </div>
      </div>
    </div>
    <button type="submit" class="sb__submit" aria-label="Ara"><BaseIcon name="search" :size="20" /></button>
  </form>
</template>

<style scoped>
.sb { display: flex; align-items: stretch; background: #fff; border-radius: 6px; box-shadow: 0 6px 20px rgb(0 0 0 / 18%); position: relative; }
.sb__type { border: 0; border-right: 1px solid var(--line); background: #f6f7fa; padding: 0 10px; font-size: 13px; color: var(--navy-700); border-radius: 6px 0 0 6px; max-width: 140px; }
.sb__field { position: relative; flex: 1; min-width: 0; }
.sb__input { width: 100%; height: 48px; border: 0; padding: 0 14px; font-size: 15px; outline: none; }
.sb__spin { position: absolute; right: 10px; top: 16px; }
.sb__submit { width: 54px; border: 0; background: var(--orange-500); color: #fff; border-radius: 0 6px 6px 0; display: grid; place-items: center; }
.sb__submit:hover { background: var(--orange-600); }
.sb__panel { position: absolute; left: 0; right: -54px; top: calc(100% + 6px); background: #fff; border-radius: 6px; box-shadow: var(--shadow-pop); z-index: 60; max-height: 70vh; overflow-y: auto; padding: 6px 0; }
.sb__count, .sb__empty { font-size: 12px; color: var(--muted); padding: 6px 14px; margin: 0; }
.sb__opt { display: grid; grid-template-columns: 32px 1fr auto; gap: 12px; align-items: center; padding: 6px 14px; }
.sb__opt img { width: 32px; height: auto; box-shadow: 0 1px 3px rgb(0 0 0 / 20%); }
.sb__opt strong { display: block; font-size: 13.5px; color: #333; }
.sb__opt small { color: var(--author); font-size: 11.5px; }
.sb__opt:hover, .sb__opt.is-active { background: #f2f5fb; }
.sb__authors { display: flex; flex-wrap: wrap; gap: 8px; padding: 8px 14px; font-size: 12.5px; border-top: 1px solid var(--line); }
.sb__authors span { color: var(--muted); }
.sb__authors a { color: var(--navy-700); font-weight: 600; }
.sb__all { width: 100%; border: 0; border-top: 1px solid var(--line); background: #fafafa; padding: 10px; color: var(--navy-700); font-weight: 700; font-size: 13px; }
.sb__history-head { display: flex; justify-content: space-between; padding: 6px 14px; font-size: 12px; color: var(--muted); }
.sb__history-head button { border: 0; background: none; color: var(--author); font-size: 12px; }
.sb__hist { display: flex; align-items: center; gap: 8px; padding: 6px 14px; font-size: 13.5px; }
.sb__hist:hover { background: #f2f5fb; }
.sb--page { box-shadow: 0 0 0 1px var(--line-strong); }
/* Masaüstü header'daki satır içi arama kutusu (referans: beyaz kutu + gri büyüteç düğmesi) */
.sb--inline { border-radius: 4px; box-shadow: none; }
.sb--inline .sb__input { height: 32px; font-size: 15px; padding: 0 9px; border-radius: 4px 0 0 4px; color: #333; }
.sb--inline .sb__input::placeholder { color: #777; }
.sb--inline .sb__spin { top: 8px; }
.sb--inline .sb__submit { width: 38px; background: #ced7e8; color: #8a93a3; border-radius: 0 4px 4px 0; }
.sb--inline .sb__submit:hover { background: #b9c4da; color: #555; }
.sb--inline .sb__panel { right: -38px; min-width: 360px; color: #333; }
@media (max-width: 560px) {
  .sb__type { max-width: 92px; font-size: 12px; padding: 0 4px; }
  .sb__panel { right: -54px; }
}
</style>
