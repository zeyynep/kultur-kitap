<script setup lang="ts">
/** Katalog — proje içinde üretilmiş (izinli) PDF katalogları görüntüleme / indirme */
import type { Catalog } from '~/types'

usePageSeo({ title: 'Katalog', description: 'Kültür Kitap Yayınları PDF katalogları.' })
const { data: catalogs, pending, error, refresh } = await useApiData<Catalog[]>('catalogs', '/api/catalogs')
const preview = ref<Catalog | null>(null)
</script>

<template>
  <div class="container kt">
    <Breadcrumb :items="[{ label: 'Kurumsal', to: '/hakkimizda' }, { label: 'Katalog' }]" />
    <h1 class="page-title">Katalog</h1>
    <DataState :loading="pending && !catalogs" :error="error" skeleton="list" :empty="!!catalogs && !catalogs.length" @retry="refresh()">
      <div class="kt__grid">
        <article v-for="c in catalogs ?? []" :key="c.id" class="kt__card">
          <div class="kt__thumb" aria-hidden="true"><BaseIcon name="file" :size="46" /><span>PDF</span></div>
          <div class="kt__body">
            <h2>{{ c.title }}</h2>
            <p>{{ c.description }}</p>
            <div class="kt__actions">
              <BaseButton size="sm" variant="navy" @click="preview = c">Görüntüle</BaseButton>
              <BaseButton size="sm" variant="outline" :href="c.file" download>İndir</BaseButton>
            </div>
          </div>
        </article>
      </div>
    </DataState>
    <section v-if="preview" class="kt__preview">
      <div class="kt__preview-head"><h2>{{ preview.title }}</h2><BaseButton size="sm" variant="ghost" icon="close" @click="preview = null">Kapat</BaseButton></div>
      <iframe :src="preview.file" :title="preview.title" />
    </section>
  </div>
</template>

<style scoped>
.kt__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.kt__card { display: flex; gap: 18px; padding: 18px; border: 1px solid var(--line); border-radius: 8px; background: #fff; }
.kt__thumb { width: 90px; height: 120px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; background: var(--navy-700); color: #fff; border-radius: 4px; font-weight: 700; }
.kt__body h2 { font-family: var(--font-head); color: var(--navy-500); font-size: 20px; margin-bottom: 6px; }
.kt__body p { font-size: 13px; color: #555; }
.kt__actions { display: flex; gap: 8px; }
.kt__preview { margin-top: 24px; }
.kt__preview-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.kt__preview iframe { width: 100%; height: 75vh; border: 1px solid var(--line); border-radius: 6px; }
@media (max-width: 760px) { .kt__grid { grid-template-columns: 1fr; } }
</style>
