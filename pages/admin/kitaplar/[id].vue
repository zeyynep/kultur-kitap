<script setup lang="ts">
/** Kitap ekleme / düzenleme (id = "yeni" ise yeni kitap) */
import type { Book, CoverShape, CoverType } from '~/types'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
const route = useRoute()
const id = String(route.params.id)
const isNew = id === 'yeni'
useHead({ title: isNew ? 'Yeni Kitap' : 'Kitap Düzenle' })
const admin = useAdminStore()
const toast = useToast()
const loading = ref(true)
const saving = ref(false)
const uploading = ref(false)
const loadError = ref<unknown>(null)

interface BookForm {
  title: string
  slug: string
  isbn: string
  authorId: string
  translatorId: string
  categoryIds: string[]
  seriesId: string
  seriesNo: number | null
  description: string
  coverImage: string
  coverShape: CoverShape
  listPrice: number | null
  salePrice: number | null
  pageCount: number | null
  publishDate: string
  editionNo: number
  coverType: CoverType
  width: number
  height: number
  stock: number
  isNew: boolean
  isReprint: boolean
  isRecommended: boolean
}
const form = reactive<BookForm>({
  title: '', slug: '', isbn: '', authorId: '', translatorId: '', categoryIds: [], seriesId: '', seriesNo: null, description: '',
  coverImage: '', coverShape: 'portrait', listPrice: null, salePrice: null, pageCount: null,
  publishDate: new Date().toISOString().slice(0, 10), editionNo: 1, coverType: 'Karton Kapak', width: 12.5, height: 20.5, stock: 0,
  isNew: false, isReprint: false, isRecommended: false
})
const errors = ref<Record<string, string>>({})

onMounted(async () => {
  try {
    await admin.loadMeta()
    if (!isNew) {
      const b = await apiFetch<Book>(`/api/admin/books/${id}`)
      Object.assign(form, { ...b, translatorId: b.translatorId ?? '', seriesId: b.seriesId ?? '' })
    }
  } catch (e) {
    loadError.value = toApiError(e)
  } finally {
    loading.value = false
  }
})

const authorOptions = computed(() => admin.authors.map((a) => ({ value: a.id, label: a.name })))
const translatorOptions = computed(() => [{ value: '', label: '— Yok —' }, ...admin.translators.map((t) => ({ value: t.id, label: t.name }))])
const seriesOptions = computed(() => [{ value: '', label: '— Dizi yok —' }, ...admin.series.map((s) => ({ value: s.id, label: s.name }))])
const topCategories = computed(() => admin.categories.filter((c) => !c.parentId).sort((a, b) => compareTr(a.name, b.name)))
const childrenOf = (pid: string) => admin.categories.filter((c) => c.parentId === pid)
const coverTypes = ['Karton Kapak', 'Sert Kapak', 'Ciltli'].map((v) => ({ value: v, label: v }))
const shapes = [{ value: 'portrait', label: 'Dikey (roman)' }, { value: 'square', label: 'Kare (çocuk)' }, { value: 'landscape', label: 'Yatay (albüm)' }]
const discount = computed(() => (form.listPrice && form.salePrice ? Math.round((1 - form.salePrice / form.listPrice) * 100) : 0))

function toggleCategory(cid: string) {
  form.categoryIds = form.categoryIds.includes(cid) ? form.categoryIds.filter((x) => x !== cid) : [...form.categoryIds, cid]
}

async function onFile(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  if (file.size > 2 * 1024 * 1024) {
    toast.error('Görsel en fazla 2 MB olabilir.')
    return
  }
  uploading.value = true
  try {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const r = new FileReader()
      r.onload = () => resolve(String(r.result))
      r.onerror = () => reject(new Error('Dosya okunamadı'))
      r.readAsDataURL(file)
    })
    const res = await apiFetch<{ url: string }>('/api/admin/uploads', { method: 'POST', body: { dataUrl } })
    form.coverImage = res.url
    toast.success('Kapak görseli yüklendi.')
  } catch (err) {
    toast.error(toApiError(err).message)
  } finally {
    uploading.value = false
  }
}

async function save() {
  errors.value = {}
  if (!form.title.trim()) errors.value.title = 'Kitap adı zorunludur.'
  if (!form.authorId) errors.value.authorId = 'Yazar seçin.'
  if (!form.categoryIds.length) errors.value.categoryIds = 'En az bir kategori seçin.'
  if (Object.keys(errors.value).length) {
    toast.error('Lütfen zorunlu alanları doldurun.')
    return
  }
  saving.value = true
  try {
    const body = { ...form, translatorId: form.translatorId || null, seriesId: form.seriesId || null }
    const saved = isNew
      ? await apiFetch<Book>('/api/admin/books', { method: 'POST', body })
      : await apiFetch<Book>(`/api/admin/books/${id}`, { method: 'PUT', body })
    toast.success(isNew ? 'Kitap eklendi.' : 'Kitap güncellendi.')
    if (isNew) await navigateTo(`/admin/kitaplar/${saved.id}`)
  } catch (e) {
    const err = toApiError(e)
    errors.value = err.fields
    toast.error(err.message)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <NuxtLink to="/admin/kitaplar" class="ab__back"><BaseIcon name="chevron-left" :size="12" /> Kitaplar</NuxtLink>
    <h1 class="adm-title">{{ isNew ? 'Yeni Kitap' : `Düzenle: ${form.title}` }}</h1>
    <DataState :loading="loading" :error="loadError">
      <form class="ab" novalidate @submit.prevent="save">
        <div class="adm-card ab__main form-grid">
          <FormField class="full" label="Kitap Adı" for="b-title" :error="errors.title" required><BaseInput id="b-title" v-model="form.title" /></FormField>
          <FormField label="Bağlantı (slug)" for="b-slug" :error="errors.slug" hint="Boş bırakılırsa addan üretilir."><BaseInput id="b-slug" v-model="form.slug" /></FormField>
          <FormField label="ISBN" for="b-isbn" :error="errors.isbn" required><BaseInput id="b-isbn" v-model="form.isbn" inputmode="numeric" /></FormField>
          <FormField label="Yazar" for="b-author" :error="errors.authorId" required><BaseSelect id="b-author" v-model="form.authorId" :options="authorOptions" placeholder="Yazar seçin" /></FormField>
          <FormField label="Çevirmen" for="b-tr" :error="errors.translatorId"><BaseSelect id="b-tr" v-model="form.translatorId" :options="translatorOptions" /></FormField>
          <FormField label="Kitap Dizisi" for="b-series" :error="errors.seriesId"><BaseSelect id="b-series" v-model="form.seriesId" :options="seriesOptions" /></FormField>
          <FormField label="Dizi No" for="b-sno"><BaseInput id="b-sno" v-model.number="form.seriesNo" type="number" /></FormField>
          <FormField class="full" label="Açıklama" for="b-desc" hint="Paragrafları boş satırla ayırın."><BaseTextarea id="b-desc" v-model="form.description" :rows="7" /></FormField>
          <FormField class="full" label="Kategoriler" :error="errors.categoryIds" required>
            <div class="ab__cats">
              <div v-for="c in topCategories" :key="c.id" class="ab__cat">
                <BaseCheckbox :model-value="form.categoryIds.includes(c.id)" @update:model-value="toggleCategory(c.id)">{{ c.name }}</BaseCheckbox>
                <div v-if="childrenOf(c.id).length" class="ab__subcats">
                  <BaseCheckbox v-for="ch in childrenOf(c.id)" :key="ch.id" :model-value="form.categoryIds.includes(ch.id)" @update:model-value="toggleCategory(ch.id)">{{ ch.name }}</BaseCheckbox>
                </div>
              </div>
            </div>
          </FormField>
        </div>
        <div class="ab__side">
          <div class="adm-card">
            <h2 class="ab__h">Kapak Görseli</h2>
            <div class="ab__cover"><img v-if="form.coverImage" :src="form.coverImage" alt="Kapak önizleme"><span v-else class="muted">Görsel yok</span></div>
            <FormField label="Görsel URL" for="b-cover"><BaseInput id="b-cover" v-model="form.coverImage" placeholder="/covers/... veya yükleyin" /></FormField>
            <label class="ab__upload">
              <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" @change="onFile">
              <span><BaseIcon name="plus" :size="14" /> {{ uploading ? 'Yükleniyor…' : 'Görsel yükle (en fazla 2 MB)' }}</span>
            </label>
            <FormField label="Kapak biçimi" for="b-shape"><BaseSelect id="b-shape" v-model="form.coverShape" :options="shapes" /></FormField>
          </div>
          <div class="adm-card form-grid">
            <FormField label="Liste Fiyatı (₺)" for="b-lp" :error="errors.listPrice" required><BaseInput id="b-lp" v-model.number="form.listPrice" type="number" step="0.01" /></FormField>
            <FormField label="Satış Fiyatı (₺)" for="b-sp" :error="errors.salePrice" required><BaseInput id="b-sp" v-model.number="form.salePrice" type="number" step="0.01" /></FormField>
            <p class="full muted">İndirim oranı: <strong>%{{ discount }}</strong></p>
            <FormField label="Stok" for="b-stock" :error="errors.stock" required><BaseInput id="b-stock" v-model.number="form.stock" type="number" min="0" /></FormField>
            <FormField label="Sayfa Sayısı" for="b-pages" :error="errors.pageCount" required><BaseInput id="b-pages" v-model.number="form.pageCount" type="number" min="1" /></FormField>
            <FormField label="Baskı Tarihi" for="b-date" :error="errors.publishDate" required><BaseInput id="b-date" v-model="form.publishDate" type="date" /></FormField>
            <FormField label="Baskı No" for="b-ed"><BaseInput id="b-ed" v-model.number="form.editionNo" type="number" min="1" /></FormField>
            <FormField label="Kapak Türü" for="b-ct"><BaseSelect id="b-ct" v-model="form.coverType" :options="coverTypes" /></FormField>
            <FormField label="En × Boy (cm)" for="b-w"><div class="ab__dims"><BaseInput id="b-w" v-model.number="form.width" type="number" step="0.1" /><BaseInput v-model.number="form.height" type="number" step="0.1" aria-label="Boy" /></div></FormField>
            <div class="full ab__flags">
              <BaseCheckbox v-model="form.isNew">Yeni çıkan</BaseCheckbox>
              <BaseCheckbox v-model="form.isReprint">Tekrar baskı</BaseCheckbox>
              <BaseCheckbox v-model="form.isRecommended">Önerilen</BaseCheckbox>
            </div>
          </div>
          <BaseButton type="submit" block size="lg" :loading="saving">{{ isNew ? 'Kitabı Ekle' : 'Değişiklikleri Kaydet' }}</BaseButton>
        </div>
      </form>
    </DataState>
  </div>
</template>

<style scoped>
.ab__back { font-size: 13px; color: #1d4ed8; display: inline-flex; gap: 4px; align-items: center; }
.ab { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 18px; align-items: start; }
.ab__side { display: flex; flex-direction: column; gap: 14px; }
.ab__h { font-size: 15px; margin-bottom: 10px; }
.ab__cats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 16px; max-height: 360px; overflow-y: auto; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; }
.ab__subcats { display: flex; flex-direction: column; gap: 4px; margin: 4px 0 0 22px; }
.ab__cover { display: grid; place-items: center; min-height: 160px; background: #f8fafc; border-radius: 6px; margin-bottom: 10px; }
.ab__cover img { max-height: 200px; width: auto; }
.ab__upload { display: block; margin: 8px 0 12px; }
.ab__upload input { position: absolute; opacity: 0; width: 1px; }
.ab__upload span { display: inline-flex; gap: 6px; align-items: center; border: 1px dashed #94a3b8; border-radius: 6px; padding: 8px 12px; font-size: 13px; cursor: pointer; }
.ab__dims { display: flex; gap: 6px; }
.ab__flags { display: flex; gap: 14px; flex-wrap: wrap; }
@media (max-width: 1100px) { .ab { grid-template-columns: 1fr; } }
</style>
