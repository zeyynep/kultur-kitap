<script setup lang="ts">
/** Kitap kapağı büyütme penceresi */
const ui = useUiStore()
</script>

<template>
  <AppModal :open="!!ui.lightboxSrc" :title="ui.lightboxAlt" hide-title width="560px" @close="ui.closeLightbox()">
    <img v-if="ui.lightboxSrc" :src="ui.lightboxSrc" :alt="ui.lightboxAlt" class="lb__img">
  </AppModal>
</template>

<style scoped>
.lb__img { max-height: 78vh; width: auto; margin: 0 auto; box-shadow: var(--shadow-card); }
</style>
