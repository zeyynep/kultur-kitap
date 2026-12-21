<script setup lang="ts">
/** Yazar yönetimi: ekleme, düzenleme, silme */
import type { Author, AuthorWithCount } from '~/types'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'Yazar Yönetimi' })
const ui = useUiStore()
const toast = useToast()
const authors = ref<AuthorWithCount[]>([])
const loading = ref(true)
const error = ref<unknown>(null)
const q = ref('')
const modal = reactive<{ open: boolean; editing: Author | null }>({ open: false, editing: null })
const form = reactive({ name: '', slug: '', biography: '', birthYear: null as number | null, deathYear: null as number | null, image: '' })
const formErrors = ref<Record<string, string>>({})
const saving = ref(false)

async function load() {
  loading.value = true
  try {
    authors.value = await apiFetch<AuthorWithCount[]>('/api/admin/authors')
  } catch (e) {
    error.value = toApiError(e)
  } finally {
    loading.value = false
  }
}
onMounted(load)
const filtered = computed(() => {
  const n = q.value.trim().toLocaleLowerCase('tr-TR')
  return n ? authors.value.filter((a) => a.name.toLocaleLowerCase('tr-TR').includes(n)) : authors.value
})
function open(a: Author | null) {
  modal.editing = a
  formErrors.value = {}
  Object.assign(form, a ? { name: a.name, slug: a.slug, biography: a.biography, birthYear: a.birthYear, deathYear: a.deathYear, image: a.image ?? '' } : { name: '', slug: '', biography: '', birthYear: null, deathYear: null, image: '' })
  modal.open = true
}
async function save() {
  formErrors.value = {}
  if (form.name.trim().length < 2) {
    formErrors.value.name = 'Yazar adı zorunludur.'
    return
  }
  saving.value = true
  try {
    if (modal.editing) await apiFetch(`/api/admin/authors/${modal.editing.id}`, { method: 'PUT', body: { ...form } })
    else await apiFetch('/api/admin/authors', { method: 'POST', body: { ...form } })
    toast.success(modal.editing ? 'Yazar güncellendi.' : 'Yazar eklendi.')
    modal.open = false
    useAdminStore().loaded = false
    await load()
  } catch (e) {
    const err = toApiError(e)
    formErrors.value = err.fields
    toast.error(err.message)
  } finally {
    saving.value = false
  }
}
async function remove(a: AuthorWithCount) {
  if (!(await ui.ask({ title: 'Yazarı sil', message: `“${a.name}” silinsin mi?`, confirmText: 'Sil', danger: true }))) return
  try {
    await apiFetch(`/api/admin/authors/${a.id}`, { method: 'DELETE' })
    toast.info('Yazar silindi.')
    await load()
  } catch (e) {
    toast.error(toApiError(e).message)
  }
}
</script>

<template>
  <div>
    <div class="ay__head">
      <h1 class="adm-title">Yazar Yönetimi</h1>
      <BaseButton icon="plus" @click="open(null)">Yeni Yazar</BaseButton>
    </div>
    <div class="adm-card">
      <BaseInput v-model="q" type="search" placeholder="Yazar ara…" aria-label="Yazar ara" class="ay__search" />
      <DataState :loading="loading" :error="error" skeleton="list" :empty="!filtered.length" @retry="load">
        <table class="table">
          <thead><tr><th>Ad</th><th>Yıllar</th><th>Kitap</th><th>İşlemler</th></tr></thead>
          <tbody>
            <tr v-for="a in filtered" :key="a.id">
              <td><strong>{{ a.name }}</strong><small class="ay__slug">/yazar/{{ a.slug }}</small></td>
              <td>{{ a.birthYear ?? '—' }}{{ a.deathYear ? ` – ${a.deathYear}` : '' }}</td>
              <td>{{ a.bookCount }}</td>
              <td class="ay__actions">
                <BaseButton size="sm" variant="ghost" icon="edit" @click="open(a)">Düzenle</BaseButton>
                <BaseButton size="sm" variant="danger" icon="trash" :disabled="a.bookCount > 0" :title="a.bookCount > 0 ? 'Kitabı olan yazar silinemez' : 'Sil'" :aria-label="`${a.name} sil`" @click="remove(a)" />
              </td>
            </tr>
          </tbody>
        </table>
      </DataState>
    </div>
    <AppModal :open="modal.open" :title="modal.editing ? 'Yazarı Düzenle' : 'Yeni Yazar'" width="560px" @close="modal.open = false">
      <form class="form-grid" novalidate @submit.prevent="save">
        <FormField class="full" label="Ad Soyad" for="y-name" :error="formErrors.name" required><BaseInput id="y-name" v-model="form.name" /></FormField>
        <FormField label="Doğum Yılı" for="y-b"><BaseInput id="y-b" v-model.number="form.birthYear" type="number" /></FormField>
        <FormField label="Ölüm Yılı" for="y-d" :error="formErrors.deathYear"><BaseInput id="y-d" v-model.number="form.deathYear" type="number" /></FormField>
        <FormField class="full" label="Bağlantı (slug)" for="y-slug" :error="formErrors.slug"><BaseInput id="y-slug" v-model="form.slug" /></FormField>
        <FormField class="full" label="Görsel URL" for="y-img"><BaseInput id="y-img" v-model="form.image" /></FormField>
        <FormField class="full" label="Biyografi" for="y-bio"><BaseTextarea id="y-bio" v-model="form.biography" :rows="5" /></FormField>
        <div class="full ay__btns"><BaseButton variant="outline" @click="modal.open = false">Vazgeç</BaseButton><BaseButton type="submit" :loading="saving">Kaydet</BaseButton></div>
      </form>
    </AppModal>
  </div>
</template>

<style scoped>
.ay__head { display: flex; justify-content: space-between; align-items: center; }
.ay__search { max-width: 320px; margin-bottom: 12px; }
.ay__slug { display: block; color: #94a3b8; font-size: 11px; }
.ay__actions { display: flex; gap: 6px; }
.ay__btns { display: flex; justify-content: flex-end; gap: 8px; }
</style>
