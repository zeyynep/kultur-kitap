<script setup lang="ts">
/** İçerik yönetimi: ana sayfa kitap listeleri, Kitapçılarımız Öneriyor, bannerlar, kampanyalar ve blog yazıları */
import type { Banner, BlogPost, Book, BooksellerPick, BooksellerRecommendations, Campaign, HomeLists } from '~/types'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'İçerik Yönetimi' })
const ui = useUiStore()
const toast = useToast()
type Tab = 'lists' | 'picks' | 'banners' | 'campaigns' | 'blog'
const tab = ref<Tab>('lists')
const tabs: { id: Tab; label: string }[] = [
  { id: 'lists', label: 'Ana Sayfa Listeleri' },
  { id: 'picks', label: 'Kitapçılarımız Öneriyor' },
  { id: 'banners', label: 'Bannerlar' },
  { id: 'campaigns', label: 'Kampanyalar' },
  { id: 'blog', label: 'Blog Yazıları' }
]
const loading = ref(true)
const error = ref<unknown>(null)
const allBooks = ref<Book[]>([])
const lists = reactive<HomeLists>({ bestsellers: [], newBooks: [], reprints: [], featured: [] })
const recs = reactive<BooksellerRecommendations>({ month: '', intro: '', picks: [] })
const banners = ref<Banner[]>([])
const campaigns = ref<Campaign[]>([])
const posts = ref<BlogPost[]>([])
const saving = ref(false)

async function load() {
  loading.value = true
  error.value = null
  try {
    const [content, books, blog] = await Promise.all([
      apiFetch<{ homeLists: HomeLists; recommendations: BooksellerRecommendations; banners: Banner[]; campaigns: Campaign[] }>('/api/admin/content'),
      fetchAllAdminBooks(),
      apiFetch<BlogPost[]>('/api/blog', { query: { limit: 50 }, auth: false })
    ])
    Object.assign(lists, content.homeLists)
    Object.assign(recs, content.recommendations)
    banners.value = content.banners
    campaigns.value = content.campaigns
    allBooks.value = books
    posts.value = blog
  } catch (e) {
    error.value = toApiError(e)
  } finally {
    loading.value = false
  }
}
onMounted(load)

async function run(fn: () => Promise<unknown>, msg: string) {
  saving.value = true
  try {
    await fn()
    toast.success(msg)
  } catch (e) {
    toast.error(toApiError(e).message)
  } finally {
    saving.value = false
  }
}
const saveLists = () => run(() => apiFetch('/api/admin/content/home-lists', { method: 'PUT', body: { ...lists } }), 'Ana sayfa listeleri kaydedildi.')
const saveRecs = () => run(() => apiFetch('/api/admin/content/recommendations', { method: 'PUT', body: { ...recs } }), 'Kitapçılarımız Öneriyor seçkisi kaydedildi.')
const saveBanners = () => run(async () => { banners.value = await apiFetch<Banner[]>('/api/admin/content/banners', { method: 'PUT', body: { banners: banners.value } }) }, 'Bannerlar kaydedildi.')
const saveCampaigns = () => run(async () => { campaigns.value = await apiFetch<Campaign[]>('/api/admin/content/campaigns', { method: 'PUT', body: { campaigns: campaigns.value } }) }, 'Kampanyalar kaydedildi.')

const bookOptions = computed(() => allBooks.value.map((b) => ({ value: b.id, label: b.title })).sort((a, b) => compareTr(a.label, b.label)))
function addPick(group: 'yetiskin' | 'cocuk') {
  const rank = recs.picks.filter((p) => p.group === group).length + 1
  recs.picks.push({ id: '', bookId: allBooks.value[0]?.id ?? '', group, rank, note: '', bookstore: '' } as BooksellerPick)
}
function addBanner() {
  banners.value.push({ id: '', title: 'Yeni Banner', subtitle: '', text: '', link: '/', theme: 'navy', active: true, order: banners.value.length + 1 })
}
function moveBanner(i: number, d: -1 | 1) {
  const arr = [...banners.value]
  const j = i + d
  if (j < 0 || j >= arr.length) return
  ;[arr[i], arr[j]] = [arr[j]!, arr[i]!]
  banners.value = arr
}
const bannerThemes = ['navy', 'teal', 'orange', 'plum', 'forest', 'sand', 'sky', 'wine'].map((t) => ({ value: t, label: t }))
const campaignThemes = ['mint', 'peach', 'ice', 'rose'].map((t) => ({ value: t, label: t }))

// Blog
const postModal = reactive<{ open: boolean; editing: BlogPost | null }>({ open: false, editing: null })
const postForm = reactive({ title: '', slug: '', excerpt: '', content: '', image: '', publishedAt: '', relatedBookIds: [] as string[] })
const postErrors = ref<Record<string, string>>({})
function openPost(p: BlogPost | null) {
  postModal.editing = p
  postErrors.value = {}
  Object.assign(postForm, p
    ? { title: p.title, slug: p.slug, excerpt: p.excerpt, content: p.content.join('\n\n'), image: p.image, publishedAt: p.publishedAt, relatedBookIds: [...p.relatedBookIds] }
    : { title: '', slug: '', excerpt: '', content: '', image: '', publishedAt: new Date().toISOString().slice(0, 10), relatedBookIds: [] })
  postModal.open = true
}
async function savePost() {
  postErrors.value = {}
  saving.value = true
  try {
    if (postModal.editing) await apiFetch(`/api/admin/blog/${postModal.editing.id}`, { method: 'PUT', body: { ...postForm } })
    else await apiFetch('/api/admin/blog', { method: 'POST', body: { ...postForm } })
    toast.success('Blog yazısı kaydedildi.')
    postModal.open = false
    posts.value = await apiFetch<BlogPost[]>('/api/blog', { query: { limit: 50 }, auth: false })
  } catch (e) {
    const err = toApiError(e)
    postErrors.value = err.fields
    toast.error(err.message)
  } finally {
    saving.value = false
  }
}
async function deletePost(p: BlogPost) {
  if (!(await ui.ask({ title: 'Yazıyı sil', message: `“${p.title}” silinsin mi?`, confirmText: 'Sil', danger: true }))) return
  await run(async () => {
    await apiFetch(`/api/admin/blog/${p.id}`, { method: 'DELETE' })
    posts.value = posts.value.filter((x) => x.id !== p.id)
  }, 'Blog yazısı silindi.')
}
</script>

<template>
  <div>
    <h1 class="adm-title">İçerik Yönetimi</h1>
    <div class="ic__tabs" role="tablist">
      <button v-for="t in tabs" :key="t.id" type="button" role="tab" :aria-selected="tab === t.id" :class="{ 'is-active': tab === t.id }" @click="tab = t.id">{{ t.label }}</button>
    </div>
    <DataState :loading="loading" :error="error" @retry="load">
      <!-- Ana sayfa listeleri -->
      <section v-if="tab === 'lists'" class="ic__panel">
        <div class="ic__grid">
          <BookPicker v-model="lists.bestsellers" :books="allBooks" label="Çok Satan Kitaplarımız" :max="20" />
          <BookPicker v-model="lists.newBooks" :books="allBooks" label="Yeni Çıkan Kitaplar" :max="40" />
          <BookPicker v-model="lists.reprints" :books="allBooks" label="Tekrar Baskılar" :max="30" />
          <BookPicker v-model="lists.featured" :books="allBooks" label="Sıradaki kitabı seçmenize yardımcı olalım" :max="8" />
        </div>
        <BaseButton :loading="saving" @click="saveLists">Listeleri Kaydet</BaseButton>
      </section>

      <!-- Kitapçılarımız Öneriyor -->
      <section v-if="tab === 'picks'" class="ic__panel adm-card">
        <div class="form-grid">
          <FormField label="Ay" for="r-month"><BaseInput id="r-month" v-model="recs.month" placeholder="Aralık 2026" /></FormField>
          <FormField class="full" label="Giriş metni" for="r-intro"><BaseTextarea id="r-intro" v-model="recs.intro" :rows="2" /></FormField>
        </div>
        <div v-for="g in (['yetiskin', 'cocuk'] as const)" :key="g" class="ic__group">
          <h2 class="ic__h">{{ g === 'yetiskin' ? 'Yetişkin' : 'Çocuk' }} Seçkisi</h2>
          <div v-for="(p, i) in recs.picks.filter((x) => x.group === g)" :key="`${g}-${i}`" class="ic__pick">
            <BaseInput v-model.number="p.rank" type="number" min="1" aria-label="Sıra" class="ic__rank" />
            <BaseSelect v-model="p.bookId" :options="bookOptions" aria-label="Kitap" />
            <BaseInput v-model="p.bookstore" placeholder="Öneren kitabevi" aria-label="Kitabevi" />
            <BaseInput v-model="p.note" placeholder="Kitapçının notu" aria-label="Not" />
            <BaseButton size="sm" variant="danger" icon="trash" aria-label="Seçkiden çıkar" @click="recs.picks.splice(recs.picks.indexOf(p), 1)" />
          </div>
          <BaseButton size="sm" variant="outline" icon="plus" @click="addPick(g)">Kitap ekle</BaseButton>
        </div>
        <BaseButton :loading="saving" @click="saveRecs">Seçkiyi Kaydet</BaseButton>
      </section>

      <!-- Bannerlar -->
      <section v-if="tab === 'banners'" class="ic__panel">
        <div v-for="(b, i) in banners" :key="i" class="adm-card ic__row">
          <div class="ic__order">
            <button type="button" :disabled="i === 0" aria-label="Yukarı" @click="moveBanner(i, -1)"><BaseIcon name="chevron-up" :size="12" /></button>
            <span>{{ i + 1 }}</span>
            <button type="button" :disabled="i === banners.length - 1" aria-label="Aşağı" @click="moveBanner(i, 1)"><BaseIcon name="chevron-down" :size="12" /></button>
          </div>
          <div class="form-grid ic__fields">
            <FormField label="Başlık"><BaseInput v-model="b.title" /></FormField>
            <FormField label="Alt başlık"><BaseInput v-model="b.subtitle" /></FormField>
            <FormField class="full" label="Metin"><BaseInput v-model="b.text" /></FormField>
            <FormField label="Bağlantı"><BaseInput v-model="b.link" placeholder="/kitaplar" /></FormField>
            <FormField label="Tema"><BaseSelect v-model="b.theme" :options="bannerThemes" /></FormField>
            <div class="full ic__actions"><BaseCheckbox v-model="b.active">Yayında</BaseCheckbox><BaseButton size="sm" variant="danger" icon="trash" @click="banners.splice(i, 1)">Sil</BaseButton></div>
          </div>
        </div>
        <div class="ic__btns"><BaseButton variant="outline" icon="plus" @click="addBanner">Banner Ekle</BaseButton><BaseButton :loading="saving" @click="saveBanners">Bannerları Kaydet</BaseButton></div>
      </section>

      <!-- Kampanyalar -->
      <section v-if="tab === 'campaigns'" class="ic__panel">
        <div class="ic__camps">
          <div v-for="(c, i) in campaigns" :key="i" class="adm-card form-grid">
            <FormField label="Üst metin"><BaseInput v-model="c.title" /></FormField>
            <FormField label="Vurgu"><BaseInput v-model="c.highlight" /></FormField>
            <FormField class="full" label="Açıklama"><BaseInput v-model="c.text" /></FormField>
            <FormField label="Buton"><BaseInput v-model="c.buttonText" /></FormField>
            <FormField label="Bağlantı"><BaseInput v-model="c.link" /></FormField>
            <FormField label="Tema"><BaseSelect v-model="c.theme" :options="campaignThemes" /></FormField>
            <div class="ic__actions"><BaseCheckbox v-model="c.active">Yayında</BaseCheckbox><BaseButton size="sm" variant="danger" icon="trash" @click="campaigns.splice(i, 1)">Sil</BaseButton></div>
          </div>
        </div>
        <div class="ic__btns">
          <BaseButton variant="outline" icon="plus" @click="campaigns.push({ id: '', title: 'Yeni kampanya', highlight: 'Kitaplar', text: '', buttonText: 'Keşfet', link: '/', theme: 'mint', active: true })">Kampanya Ekle</BaseButton>
          <BaseButton :loading="saving" @click="saveCampaigns">Kampanyaları Kaydet</BaseButton>
        </div>
      </section>

      <!-- Blog -->
      <section v-if="tab === 'blog'" class="ic__panel adm-card">
        <div class="ic__btns ic__btns--top"><BaseButton icon="plus" @click="openPost(null)">Yeni Yazı</BaseButton></div>
        <table class="table">
          <thead><tr><th>Başlık</th><th>Yayın tarihi</th><th /></tr></thead>
          <tbody>
            <tr v-for="p in posts" :key="p.id">
              <td><strong>{{ p.title }}</strong><small class="ic__slug">/blog/{{ p.slug }}</small></td>
              <td>{{ formatDateTr(p.publishedAt) }}</td>
              <td class="ic__actions"><BaseButton size="sm" variant="ghost" icon="edit" @click="openPost(p)">Düzenle</BaseButton><BaseButton size="sm" variant="danger" icon="trash" :aria-label="`${p.title} sil`" @click="deletePost(p)" /></td>
            </tr>
          </tbody>
        </table>
      </section>
    </DataState>

    <AppModal :open="postModal.open" :title="postModal.editing ? 'Yazıyı Düzenle' : 'Yeni Blog Yazısı'" width="760px" @close="postModal.open = false">
      <form class="form-grid" novalidate @submit.prevent="savePost">
        <FormField class="full" label="Başlık" for="p-title" :error="postErrors.title" required><BaseInput id="p-title" v-model="postForm.title" /></FormField>
        <FormField label="Bağlantı (slug)" for="p-slug" :error="postErrors.slug"><BaseInput id="p-slug" v-model="postForm.slug" /></FormField>
        <FormField label="Yayın tarihi" for="p-date" :error="postErrors.publishedAt"><BaseInput id="p-date" v-model="postForm.publishedAt" type="date" /></FormField>
        <FormField class="full" label="Görsel URL" for="p-img"><BaseInput id="p-img" v-model="postForm.image" placeholder="/blog/..." /></FormField>
        <FormField class="full" label="Özet" for="p-ex"><BaseTextarea id="p-ex" v-model="postForm.excerpt" :rows="2" /></FormField>
        <FormField class="full" label="İçerik" for="p-content" :error="postErrors.content" hint="Paragrafları boş satırla ayırın." required><BaseTextarea id="p-content" v-model="postForm.content" :rows="9" /></FormField>
        <div class="full"><BookPicker v-model="postForm.relatedBookIds" :books="allBooks" label="Yazıda geçen kitaplar" :max="10" /></div>
        <div class="full ic__btns"><BaseButton variant="outline" @click="postModal.open = false">Vazgeç</BaseButton><BaseButton type="submit" :loading="saving">Kaydet</BaseButton></div>
      </form>
    </AppModal>
  </div>
</template>

<style scoped>
.ic__tabs { display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 16px; }
.ic__tabs button { border: 1px solid #cbd5e1; background: #fff; border-radius: 6px; padding: 8px 14px; font-size: 13.5px; }
.ic__tabs button.is-active { background: #1e3a8a; color: #fff; border-color: #1e3a8a; }
.ic__panel { display: flex; flex-direction: column; gap: 14px; }
.ic__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.ic__group { margin: 10px 0; }
.ic__h { font-size: 15px; margin-bottom: 8px; }
.ic__pick { display: grid; grid-template-columns: 60px 1.4fr 1fr 2fr auto; gap: 8px; margin-bottom: 8px; align-items: center; }
.ic__row { display: grid; grid-template-columns: 40px 1fr; gap: 12px; }
.ic__order { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.ic__order button { border: 1px solid #e2e8f0; background: #fff; border-radius: 4px; width: 26px; height: 24px; display: grid; place-items: center; }
.ic__actions { display: flex; gap: 10px; align-items: center; justify-content: space-between; }
.ic__btns { display: flex; gap: 10px; justify-content: flex-end; }
.ic__btns--top { margin-bottom: 10px; }
.ic__camps { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.ic__slug { display: block; color: #94a3b8; font-size: 11px; }
@media (max-width: 1100px) { .ic__grid, .ic__camps { grid-template-columns: 1fr; } .ic__pick { grid-template-columns: 1fr 1fr; } }
</style>
