<script setup lang="ts">
/** Silme / sipariş onayı gibi işlemler için genel onay penceresi */
const ui = useUiStore()
</script>

<template>
  <AppModal :open="ui.confirm.open" :title="ui.confirm.title" width="420px" @close="ui.answer(false)">
    <p class="cd__msg">{{ ui.confirm.message }}</p>
    <div class="cd__actions">
      <BaseButton variant="outline" @click="ui.answer(false)">Vazgeç</BaseButton>
      <BaseButton :variant="ui.confirm.danger ? 'danger' : 'primary'" @click="ui.answer(true)">{{ ui.confirm.confirmText }}</BaseButton>
    </div>
  </AppModal>
</template>

<style scoped>
.cd__msg { text-align: center; color: #444; }
.cd__actions { display: flex; justify-content: center; gap: 12px; margin-top: 18px; }
</style>
