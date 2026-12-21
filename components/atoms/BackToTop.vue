<script setup lang="ts">
/** Sağ alttaki turuncu yuvarlak "yukarı çık" düğmesi (referanstaki gibi) */
const visible = ref(false)
function onScroll() {
  visible.value = window.scrollY > 400
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
function top() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <button v-show="visible" type="button" class="btt" aria-label="Sayfanın başına dön" @click="top">
    <BaseIcon name="chevron-up" :size="22" />
  </button>
</template>

<style scoped>
.btt { position: fixed; right: 22px; bottom: 34px; z-index: 700; width: 32px; height: 32px; border-radius: 50%; border: 0; background: var(--orange-500); color: #fff; display: grid; place-items: center; box-shadow: 0 2px 8px rgb(0 0 0 / 25%); }
.btt:hover { background: var(--orange-600); }
@media (max-width: 1023px) { .btt { bottom: calc(var(--mobile-nav-h) + 14px); } }
</style>
