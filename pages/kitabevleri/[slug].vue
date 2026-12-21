<script setup lang="ts">
/**
 * Kitabevi detay — referanstaki düzen: solda vitrin görseli üzerinde mağaza adı, tematik kitap seçkisi (#1, #2 … sıralı slider);
 * sağda iletişim ve çalışma saatleri kartı. Tüm mağaza bilgileri örnektir.
 */
import type { BookSummary } from '~/types'
import { findStore } from '~/content/stores'

const route = useRoute()
const store = findStore(String(route.params.slug))
if (!store) throw createError({ statusCode: 404, statusMessage: 'Kitabevi bulunamadı', fatal: true })

const { data: picks, pending, error, refresh } = await useAsyncData<BookSummary[]>(`store-picks-${store.slug}`, async () => {
  const list = await apiFetch<BookSummary[]>('/api/books/batch', { method: 'POST', body: { slugs: store.picks }, auth: false })
  return store.picks.map((s) => list.find((b) => b.slug === s)).filter((b): b is BookSummary => Boolean(b))
}, { default: () => [] })

const [themeLead, ...themeRest] = store.theme.title.split(' Başlıklı ')
usePageSeo({ title: store.name, description: `${store.name} — iletişim bilgileri, çalışma saatleri ve kitap önerileri (örnek bilgiler).` })
</script>

<template>
  <div v-if="store" class="container sd">
    <Breadcrumb :items="[{ label: 'Kitabevlerimiz', to: '/kitabevleri' }, { label: store.name }]" />
    <div class="sd__layout">
      <div class="sd__main">
        <div class="sd__hero">
          <StoreIllustration :tone="store.tone" wide />
          <h1 class="sd__name">{{ store.name }}</h1>
        </div>
        <section class="sd__theme">
          <h2 class="sd__theme-title">{{ themeLead }} <strong v-if="themeRest.length">Başlıklı {{ themeRest.join(' ') }}</strong></h2>
          <p v-for="(p, i) in store.theme.paragraphs" :key="i">{{ p }}</p>
        </section>
        <DataState :loading="pending && !picks.length" :error="error" skeleton="grid" :empty="!pending && !picks.length" empty-text="Bu kitabevinin seçkisi henüz hazırlanmadı." @retry="refresh()">
          <BookCarousel :books="picks" :label="store.theme.title" ranked />
        </DataState>
      </div>
      <aside class="sd__side" aria-label="Kitabevi bilgileri">
        <div class="sd__side-head">
          <BaseLogo :width="120" />
          <span>Kitabevimize hoş geldiniz</span>
        </div>
        <dl class="sd__info">
          <div><dt>Email</dt><dd>: {{ store.email }}</dd></div>
          <div><dt>Telefon</dt><dd>: {{ store.phone }}</dd></div>
          <div><dt>Adres</dt><dd>: {{ store.address }}</dd></div>
        </dl>
        <dl class="sd__info sd__info--hours">
          <div v-for="h in store.hours" :key="h.day"><dt>{{ h.day }}</dt><dd>: {{ h.hours }}</dd></div>
        </dl>
        <div class="sd__thumbs">
          <StoreIllustration :tone="store.tone" />
          <StoreIllustration :tone="store.tone === 'navy' ? 'teal' : 'navy'" />
        </div>
        <p class="sd__demo">Bu bilgiler eğitim projesi için oluşturulmuş örnek bilgilerdir.</p>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.sd { padding-top: 10px; padding-bottom: 60px; }
.sd__layout { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 30px; align-items: start; margin-top: 10px; }
.sd__hero { position: relative; aspect-ratio: 4.5 / 1; overflow: hidden; border-radius: 4px; }
.sd__hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 45%, rgb(0 0 0 / 55%)); }
.sd__name { position: absolute; left: 22px; bottom: 14px; z-index: 1; color: #fff; font-family: var(--font-head); font-size: 34px; font-weight: 700; text-shadow: 0 2px 8px rgb(0 0 0 / 40%); }
.sd__theme { text-align: center; color: #666; padding: 40px 3% 10px; }
.sd__theme-title { font-size: 18px; font-weight: 600; color: #555; margin-bottom: 18px; }
.sd__theme-title strong { font-weight: 700; }
.sd__theme p { font-size: 15px; line-height: 1.5; }
.sd__side { position: sticky; top: 16px; margin-top: -14px; background: #fff; border-radius: 10px; box-shadow: 0 6px 24px rgb(0 0 0 / 16%); padding: 10px 10px 16px; }
.sd__side-head { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; height: 200px; background: linear-gradient(160deg, var(--navy-700), #2c56b8); color: #fff; font-size: 20px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
.sd__info { margin: 0; padding: 12px 10px; border-bottom: 1px dashed #ddd; }
.sd__info div { display: grid; grid-template-columns: 100px 1fr; padding: 8px 0; font-size: 13px; color: #555; }
.sd__info dt { font-weight: 700; color: #444; }
.sd__info dd { margin: 0; }
.sd__info--hours { border-bottom: 0; }
.sd__thumbs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; height: 110px; }
.sd__thumbs :deep(svg) { border-radius: 2px; }
.sd__demo { margin: 10px 4px 0; font-size: 11px; color: var(--muted); text-align: center; }
@media (max-width: 1023px) {
  .sd__layout { grid-template-columns: minmax(0, 1fr); }
  .sd__hero { aspect-ratio: 2.6 / 1; }
  .sd__side { position: static; margin-top: 0; }
}
@media (max-width: 560px) { .sd__name { font-size: 24px; } .sd__hero { aspect-ratio: 1.8 / 1; } }
</style>
