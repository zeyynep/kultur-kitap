<script setup lang="ts">
import type { Address } from '~/types'

definePageMeta({ layout: 'account', middleware: ['auth'] })
usePageSeo({ title: 'Adreslerim', noindex: true })
const ui = useUiStore()
const toast = useToast()
const addresses = ref<Address[]>([])
const loading = ref(true)
const error = ref<unknown>(null)
const modal = reactive<{ open: boolean; editing: Address | null }>({ open: false, editing: null })

async function load() {
  loading.value = true
  error.value = null
  try {
    addresses.value = await apiFetch<Address[]>('/api/me/addresses')
  } catch (e) {
    error.value = toApiError(e)
  } finally {
    loading.value = false
  }
}
onMounted(load)
async function remove(a: Address) {
  if (!(await ui.ask({ title: 'Adresi sil', message: `“${a.title}” adresi silinsin mi? Bu işlem geri alınamaz.`, confirmText: 'Sil', danger: true }))) return
  try {
    await apiFetch(`/api/me/addresses/${a.id}`, { method: 'DELETE' })
    toast.info('Adres silindi.')
    await load()
  } catch (e) {
    toast.error(toApiError(e).message)
  }
}
async function makeDefault(a: Address) {
  try {
    await apiFetch(`/api/me/addresses/${a.id}`, { method: 'PUT', body: { ...a, isDefault: true } })
    toast.success('Varsayılan adres güncellendi.')
    await load()
  } catch (e) {
    toast.error(toApiError(e).message)
  }
}
</script>

<template>
  <div>
    <div class="ad__head">
      <h1 class="page-title">Adreslerim</h1>
      <BaseButton icon="plus" @click="modal.editing = null; modal.open = true">Yeni Adres Ekle</BaseButton>
    </div>
    <DataState :loading="loading" :error="error" skeleton="list" :empty="!addresses.length" empty-icon="box" empty-text="Kayıtlı adresiniz bulunmuyor." @retry="load">
      <div class="ad__grid">
        <AddressCard v-for="a in addresses" :key="a.id" :address="a" @edit="modal.editing = a; modal.open = true" @delete="remove(a)" @default="makeDefault(a)" />
      </div>
    </DataState>
    <AddressFormModal :open="modal.open" :address="modal.editing" save-to-account @close="modal.open = false" @saved="load" />
  </div>
</template>

<style scoped>
.ad__head { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
.ad__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
@media (max-width: 760px) { .ad__grid { grid-template-columns: 1fr; } }
</style>
