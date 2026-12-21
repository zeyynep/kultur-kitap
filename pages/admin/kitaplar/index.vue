<script setup lang="ts">
/** Kitap yönetimi: arama, sayfalama, hızlı fiyat/stok güncelleme, silme */
import type { Book, Pagination } from '~/types'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'Kitap Yönetimi' })
const route = useRoute()
const router = useRouter()
const ui = useUiStore()
const toast = useToast()
const admin = useAdminStore()
const q = ref(typeof route.query.q === 'string' ? route.query.q : '')
const dq = useDebounce(q, 350)
const lowStock = ref(route.query.lowStock === '1')
const books = ref<Book[]>([])
const pagination = ref<Pagination | null>(null)
const loading = ref(true)
const error = ref<unknown>(null)
const edits = reactive<Record<string, { stock: number; salePrice: number; listPrice: number; saving: boolean }>>({})

async function load() {
  loading.value = true
  error.value = null
  try {
    const r = await apiFetchPage<Book>('/api/admin/books', { q: dq.value || undefined, page: parsePage(route.query.page), limit: 20, lowStock: lowStock.value ? 1 : undefined })
    books.value = r.data
    pagination.value = r.pagination
    r.data.forEach((b) => {
      edits[b.id] = { stock: b.stock, salePrice: b.salePrice, listPrice: b.listPrice, saving: false }
    })
  } catch (e) {
    error.value = toApiError(e)
  } finally {
    loading.value = false
  }
}
watch([dq, lowStock], () => router.replace({ query: { q: dq.value || undefined, lowStock: lowStock.value ? '1' : undefined } }))
watch(() => route.query, load)
onMounted(async () => {
  await admin.loadMeta().catch(() => undefined)
  await load()
})
const authorName = (id: string) => admin.authors.find((a) => a.id === id)?.name ?? '—'
function dirty(b: Book) {
  const e = edits[b.id]
  return e && (e.stock !== b.stock || e.salePrice !== b.salePrice || e.listPrice !== b.listPrice)
}
async function saveQuick(b: Book) {
  const e = edits[b.id]
  if (!e) return
  e.saving = true
  try {
    const updated = await apiFetch<Book>(`/api/admin/books/${b.id}/stock-price`, { method: 'PATCH', body: { stock: Number(e.stock), salePrice: Number(e.salePrice), listPrice: Number(e.listPrice) } })
    Object.assign(b, updated)
    toast.success(`“${b.title}” güncellendi.`)
  } catch (err) {
    const ae = toApiError(err)
    toast.error(Object.values(ae.fields)[0] ?? ae.message)
  } finally {
    e.saving = false
  }
}
async function remove(b: Book) {
  if (!(await ui.ask({ title: 'Kitabı sil', message: `“${b.title}” kalıcı olarak silinecek. Bu işlem geri alınamaz.`, confirmText: 'Sil', danger: true }))) return
  try {
    await apiFetch(`/api/admin/books/${b.id}`, { method: 'DELETE' })
    toast.info('Kitap silindi.')
    await load()
  } catch (err) {
    toast.error(toApiError(err).message)
  }
}
</script>

<template>
  <div>
    <div class="ak__head">
      <h1 class="adm-title">Kitap Yönetimi</h1>
      <BaseButton to="/admin/kitaplar/yeni" icon="plus">Yeni Kitap</BaseButton>
    </div>
    <div class="adm-card">
      <div class="ak__tools">
        <BaseInput v-model="q" type="search" placeholder="Kitap adı, ISBN veya yazar ara…" aria-label="Kitap ara" class="ak__search" />
        <BaseCheckbox v-model="lowStock">Yalnızca düşük stoklu (≤ 5)</BaseCheckbox>
        <span v-if="pagination" class="muted">{{ pagination.total }} kitap</span>
      </div>
      <DataState :loading="loading && !books.length" :error="error" skeleton="list" :empty="!books.length" empty-text="Kitap bulunamadı." @retry="load">
        <div class="ak__scroll">
          <table class="table ak__table">
            <thead><tr><th /><th>Kitap</th><th>Yazar</th><th>Liste ₺</th><th>Satış ₺</th><th>Stok</th><th>İşlemler</th></tr></thead>
            <tbody>
              <tr v-for="b in books" :key="b.id">
                <td><img :src="b.coverImage" :alt="''" width="26" height="40"></td>
                <td><NuxtLink :to="`/admin/kitaplar/${b.id}`" class="ak__title">{{ b.title }}</NuxtLink><small>{{ b.isbn }}</small></td>
                <td>{{ authorName(b.authorId) }}</td>
                <td><input v-if="edits[b.id]" v-model.number="edits[b.id]!.listPrice" type="number" min="0" step="0.01" class="ak__num" :aria-label="`${b.title} liste fiyatı`"></td>
                <td><input v-if="edits[b.id]" v-model.number="edits[b.id]!.salePrice" type="number" min="0" step="0.01" class="ak__num" :aria-label="`${b.title} satış fiyatı`"></td>
                <td><input v-if="edits[b.id]" v-model.number="edits[b.id]!.stock" type="number" min="0" step="1" class="ak__num ak__num--s" :class="{ 'is-low': b.stock <= 5 }" :aria-label="`${b.title} stok`"></td>
                <td class="ak__actions">
                  <BaseButton v-if="dirty(b)" size="sm" variant="navy" :loading="edits[b.id]?.saving" @click="saveQuick(b)">Kaydet</BaseButton>
                  <BaseButton size="sm" variant="outline" :to="`/admin/kitaplar/${b.id}`">Düzenle</BaseButton>
                  <BaseButton size="sm" variant="ghost" :to="`/kitap/${b.slug}`" title="Sitede görüntüle" icon="eye" />
                  <BaseButton size="sm" variant="danger" icon="trash" :aria-label="`${b.title} sil`" @click="remove(b)" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <Pagination v-if="pagination" :page="pagination.page" :total-pages="pagination.totalPages" />
      </DataState>
    </div>
  </div>
</template>

<style scoped>
.ak__head { display: flex; justify-content: space-between; align-items: center; }
.ak__tools { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; margin-bottom: 14px; }
.ak__search { max-width: 340px; }
.ak__scroll { overflow-x: auto; }
.ak__table th { background: #1e293b; }
.ak__title { font-weight: 700; color: #1e3a8a; }
.ak__table small { display: block; color: #94a3b8; font-size: 11px; }
.ak__num { width: 86px; border: 1px solid #cbd5e1; border-radius: 4px; padding: 4px 6px; }
.ak__num--s { width: 64px; }
.ak__num.is-low { border-color: #f97316; background: #fff7ed; }
.ak__actions { display: flex; gap: 6px; align-items: center; white-space: nowrap; }
</style>
