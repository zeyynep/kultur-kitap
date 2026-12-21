<script setup lang="ts">
/** Kategori yönetimi: ekleme, düzenleme, alt kategori oluşturma, silme */
import type { Category, CategoryNode } from '~/types'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'Kategori Yönetimi' })
const ui = useUiStore()
const toast = useToast()
const catalog = useCatalogStore()
const tree = ref<CategoryNode[]>([])
const loading = ref(true)
const error = ref<unknown>(null)
const modal = reactive<{ open: boolean; editing: Category | null; parentId: string }>({ open: false, editing: null, parentId: '' })
const form = reactive({ name: '', slug: '', description: '', parentId: '' })
const formErrors = ref<Record<string, string>>({})
const saving = ref(false)

async function load() {
  loading.value = true
  error.value = null
  try {
    tree.value = await catalog.fetchCategories(true)
  } catch (e) {
    error.value = toApiError(e)
  } finally {
    loading.value = false
  }
}
onMounted(load)
const parentOptions = computed(() => [{ value: '', label: '— Ana kategori —' }, ...tree.value.map((c) => ({ value: c.id, label: c.name }))])

function open(editing: Category | null, parentId = '') {
  modal.editing = editing
  modal.parentId = parentId
  formErrors.value = {}
  Object.assign(form, editing ? { name: editing.name, slug: editing.slug, description: editing.description, parentId: editing.parentId ?? '' } : { name: '', slug: '', description: '', parentId })
  modal.open = true
}
async function save() {
  formErrors.value = {}
  if (form.name.trim().length < 2) {
    formErrors.value.name = 'Kategori adı zorunludur.'
    return
  }
  saving.value = true
  try {
    const body = { ...form, parentId: form.parentId || null }
    if (modal.editing) await apiFetch(`/api/admin/categories/${modal.editing.id}`, { method: 'PUT', body })
    else await apiFetch('/api/admin/categories', { method: 'POST', body })
    toast.success(modal.editing ? 'Kategori güncellendi.' : 'Kategori eklendi.')
    modal.open = false
    await load()
  } catch (e) {
    const err = toApiError(e)
    formErrors.value = err.fields
    toast.error(err.message)
  } finally {
    saving.value = false
  }
}
async function remove(c: Category) {
  if (!(await ui.ask({ title: 'Kategoriyi sil', message: `“${c.name}” silinsin mi?`, confirmText: 'Sil', danger: true }))) return
  try {
    await apiFetch(`/api/admin/categories/${c.id}`, { method: 'DELETE' })
    toast.info('Kategori silindi.')
    await load()
  } catch (e) {
    toast.error(toApiError(e).message)
  }
}
</script>

<template>
  <div>
    <div class="ac__head">
      <h1 class="adm-title">Kategori Yönetimi</h1>
      <BaseButton icon="plus" @click="open(null)">Yeni Kategori</BaseButton>
    </div>
    <div class="adm-card">
      <DataState :loading="loading" :error="error" skeleton="list" @retry="load">
        <table class="table">
          <thead><tr><th>Kategori</th><th>Bağlantı</th><th>Kitap</th><th>İşlemler</th></tr></thead>
          <tbody>
            <template v-for="c in tree" :key="c.id">
              <tr class="ac__top">
                <td><strong>{{ c.name }}</strong></td>
                <td><code>/kategori/{{ c.slug }}</code></td>
                <td>{{ c.bookCount }}</td>
                <td class="ac__actions">
                  <BaseButton size="sm" variant="outline" icon="plus" @click="open(null, c.id)">Alt kategori</BaseButton>
                  <BaseButton size="sm" variant="ghost" icon="edit" @click="open(c)">Düzenle</BaseButton>
                  <BaseButton size="sm" variant="danger" icon="trash" :aria-label="`${c.name} sil`" @click="remove(c)" />
                </td>
              </tr>
              <tr v-for="ch in c.children" :key="ch.id" class="ac__child">
                <td>↳ {{ ch.name }}</td>
                <td><code>/kategori/{{ c.slug }}/{{ ch.slug }}</code></td>
                <td>{{ ch.bookCount }}</td>
                <td class="ac__actions">
                  <BaseButton size="sm" variant="ghost" icon="edit" @click="open(ch)">Düzenle</BaseButton>
                  <BaseButton size="sm" variant="danger" icon="trash" :aria-label="`${ch.name} sil`" @click="remove(ch)" />
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </DataState>
    </div>
    <AppModal :open="modal.open" :title="modal.editing ? 'Kategoriyi Düzenle' : 'Yeni Kategori'" width="520px" @close="modal.open = false">
      <form class="ac__form" novalidate @submit.prevent="save">
        <FormField label="Kategori Adı" for="c-name" :error="formErrors.name" required><BaseInput id="c-name" v-model="form.name" /></FormField>
        <FormField label="Üst Kategori" for="c-parent" :error="formErrors.parentId"><BaseSelect id="c-parent" v-model="form.parentId" :options="parentOptions" /></FormField>
        <FormField label="Bağlantı (slug)" for="c-slug" :error="formErrors.slug" hint="Boş bırakılırsa otomatik üretilir."><BaseInput id="c-slug" v-model="form.slug" /></FormField>
        <FormField label="Açıklama" for="c-desc"><BaseTextarea id="c-desc" v-model="form.description" :rows="3" /></FormField>
        <div class="ac__btns"><BaseButton variant="outline" @click="modal.open = false">Vazgeç</BaseButton><BaseButton type="submit" :loading="saving">Kaydet</BaseButton></div>
      </form>
    </AppModal>
  </div>
</template>

<style scoped>
.ac__head { display: flex; justify-content: space-between; align-items: center; }
.ac__top td { background: #f8fafc; }
.ac__child td:first-child { padding-left: 28px; color: #475569; }
.ac__actions { display: flex; gap: 6px; flex-wrap: wrap; }
.ac__form { display: flex; flex-direction: column; gap: 12px; }
.ac__btns { display: flex; justify-content: flex-end; gap: 8px; }
code { font-size: 12px; color: #64748b; }
</style>
