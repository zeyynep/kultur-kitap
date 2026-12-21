import { defineStore } from 'pinia'
import type { Author, BookSeries, Category, Translator } from '~/types'

/** Yönetim paneli için seçim listeleri (yazar, kategori, dizi, çevirmen) */
export const useAdminStore = defineStore('admin', {
  state: () => ({
    authors: [] as Author[],
    categories: [] as Category[],
    series: [] as BookSeries[],
    translators: [] as Translator[],
    loaded: false
  }),
  actions: {
    async loadMeta(force = false) {
      if (this.loaded && !force) return
      const m = await apiFetch<{ authors: Author[]; categories: Category[]; series: BookSeries[]; translators: Translator[] }>('/api/admin/meta')
      this.authors = [...m.authors].sort((a, b) => compareTr(a.name, b.name))
      this.categories = m.categories
      this.series = m.series
      this.translators = m.translators
      this.loaded = true
    }
  }
})
