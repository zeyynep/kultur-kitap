<script setup lang="ts">
/** Erişilebilir modal: ESC ve dışarı tıklama ile kapanır, odak içeride tutulur */
const props = withDefaults(defineProps<{ open: boolean; title?: string; width?: string; hideTitle?: boolean }>(), { title: '', width: '450px', hideTitle: false })
const emit = defineEmits<{ (e: 'close'): void }>()
const panel = ref<HTMLElement | null>(null)
const titleId = useId()
let lastFocus: HTMLElement | null = null

function focusables(): HTMLElement[] {
  return panel.value ? Array.from(panel.value.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])')) : []
}
function onKey(e: KeyboardEvent) {
  if (!props.open) return
  if (e.key === 'Escape') {
    e.stopPropagation()
    emit('close')
  } else if (e.key === 'Tab') {
    const f = focusables()
    if (!f.length) return
    const first = f[0]!
    const last = f[f.length - 1]!
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}
watch(() => props.open, async (v) => {
  if (!import.meta.client) return
  if (v) {
    lastFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    await nextTick()
    ;(focusables().find((el) => el.tagName === 'INPUT') ?? focusables()[0])?.focus()
  } else {
    document.body.style.overflow = ''
    lastFocus?.focus?.()
  }
})
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="modal" @mousedown.self="emit('close')">
      <div ref="panel" class="modal__panel" role="dialog" aria-modal="true" :aria-labelledby="title ? titleId : undefined" :style="{ maxWidth: width }">
        <button type="button" class="modal__close" aria-label="Kapat" @click="emit('close')">X</button>
        <h2 v-if="title" :id="titleId" class="modal__title" :class="{ 'sr-only': hideTitle }">{{ title }}</h2>
        <slot />
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal { position: fixed; inset: 0; z-index: 1000; background: rgb(24 60 160 / 72%); display: grid; place-items: center; padding: 16px; overflow-y: auto; }
.modal__panel { position: relative; width: 100%; background: #fff; border-radius: 10px; padding: 34px 44px 28px; box-shadow: var(--shadow-pop); }
.modal__close { position: absolute; top: 12px; right: 12px; width: 30px; height: 30px; border-radius: 50%; border: 1.5px solid var(--navy-700); background: #fff; color: var(--navy-700); font-weight: 700; font-size: 15px; }
.modal__close:hover { background: var(--navy-700); color: #fff; }
.modal__title { font-weight: 400; font-size: 22px; text-align: center; margin-bottom: 18px; color: #222; }
@media (max-width: 520px) { .modal__panel { padding: 30px 18px 22px; } }
</style>
