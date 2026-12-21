<script setup lang="ts">
import type { BookSeriesWithCount } from '~/types'

const { data: series, pending, error, refresh } = await useApiData<BookSeriesWithCount[]>('series', '/api/series')
usePageSeo({ title: 'Kitap Dizileri', description: 'Klasikler, Modern Klasikler, Türk Edebiyatı Klasikleri ve diğer kitap dizilerimiz.' })
</script>

<template>
  <ListingLayout>
    <ListingHeader title="Kitap Dizileri" :breadcrumb="[{ label: 'Kitap Dizileri' }]" description="Yayın programımızın omurgasını oluşturan diziler." />
    <DataState :loading="pending && !series" :error="error" skeleton="list" :empty="!!series && !series.length" @retry="refresh()">
      <div class="dz">
        <NuxtLink v-for="s in series ?? []" :key="s.id" :to="`/dizi/${s.slug}`" class="dz__card">
          <span class="dz__spine" :style="{ background: s.color }" aria-hidden="true" />
          <span class="dz__body">
            <strong>{{ s.name }}</strong>
            <small>{{ s.description }}</small>
            <em>{{ s.bookCount }} kitap <BaseIcon name="arrow-right" :size="12" /></em>
          </span>
        </NuxtLink>
      </div>
    </DataState>
  </ListingLayout>
</template>

<style scoped>
.dz { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.dz__card { display: flex; background: #fff; border-radius: 8px; box-shadow: var(--shadow-card); overflow: hidden; min-height: 120px; }
.dz__card:hover { box-shadow: 0 10px 26px rgb(0 0 0 / 14%); }
.dz__spine { width: 18px; flex-shrink: 0; border-right: 1px solid rgb(0 0 0 / 10%); }
.dz__body { display: flex; flex-direction: column; gap: 6px; padding: 16px 18px; }
.dz__body strong { font-family: var(--font-head); color: var(--navy-500); font-size: 20px; }
.dz__body small { color: #555; font-size: 13px; }
.dz__body em { margin-top: auto; font-style: normal; color: var(--author); font-size: 12.5px; display: inline-flex; align-items: center; gap: 4px; }
@media (max-width: 760px) { .dz { grid-template-columns: 1fr; } }
</style>
