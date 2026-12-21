<script setup lang="ts">
/** Okuma listesinin favorileri — kullanıcıların okuma listelerine en çok eklediği kitaplar */
import type { BookSummary } from '~/types'

const { data, pending, error, refresh } = await useApiData<(BookSummary & { readingListCount: number })[]>('reading-favorites', '/api/reading-list-favorites', { query: () => ({ limit: 50 }) })
usePageSeo({ title: 'Okuma Listesinin Favorileri', description: 'Okurlarımızın okuma listelerine en çok eklediği kitaplar.' })
</script>

<template>
  <ListingLayout>
    <ListingHeader title="Okuma Listesinin Favorileri" :breadcrumb="[{ label: 'Okuma Listesinin Favorileri' }]" description="Beğenilen ve çok okunan kitapları keşfedin: okurlarımızın okuma listelerine en çok eklediği kitaplar." />
    <DataState :loading="pending && !data" :error="error" skeleton="grid" :empty="!!data && !data.length" @retry="refresh()">
      <ol class="book-grid rf__list">
        <li v-for="(b, i) in data ?? []" :key="b.id" class="rf__item">
          <span class="rf__badge"><BaseIcon name="heart-filled" :size="12" /> {{ b.readingListCount }}</span>
          <span class="rf__rank">{{ i + 1 }}</span>
          <BookCard :book="b" :eager="i < 5" />
        </li>
      </ol>
    </DataState>
  </ListingLayout>
</template>

<style scoped>
.rf__list { list-style: none; margin: 0; padding: 0; }
.rf__item { position: relative; }
.rf__rank { position: absolute; left: -6px; top: -6px; z-index: 2; width: 28px; height: 28px; border-radius: 50%; background: var(--navy-700); color: #fff; font-weight: 700; display: grid; place-items: center; font-size: 12px; }
.rf__badge { position: absolute; right: 6px; top: 6px; z-index: 2; background: #fff; color: var(--red-500); border-radius: 10px; padding: 2px 7px; font-size: 11px; font-weight: 700; display: inline-flex; gap: 3px; align-items: center; box-shadow: 0 1px 4px rgb(0 0 0 / 20%); }
</style>
