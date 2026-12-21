import { defineStore } from 'pinia'
import type { CategoryNode } from '~/types'

/** Kategori ağacı gibi sık kullanılan katalog verilerinin önbelleği */
export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    categories: [] as CategoryNode[],
    status: 'idle' as 'idle' | 'loading' | 'ready' | 'error',
    recentlyViewed: [] as string[]
  }),
  getters: {
    flatCategories: (s) => s.categories.flatMap((c) => [c, ...c.children]),
    bySlug(): (slug: string) => CategoryNode | undefined {
      return (slug: string) => this.flatCategories.find((c) => c.slug === slug)
    }
  },
  actions: {
    async fetchCategories(force = false) {
      if (this.status === 'ready' && !force) return this.categories
      this.status = 'loading'
      try {
        this.categories = await apiFetch<CategoryNode[]>('/api/categories', { auth: false })
        this.status = 'ready'
      } catch {
        this.status = 'error'
      }
      return this.categories
    },
    /** "Son Gezdiklerim" — referans sitedeki gibi kitap detayında listelenir */
    trackView(slug: string) {
      if (!import.meta.client) return
      const list = [slug, ...this.loadRecent().filter((s) => s !== slug)].slice(0, 12)
      this.recentlyViewed = list
      localStorage.setItem('kk_recent', JSON.stringify(list))
    },
    loadRecent(): string[] {
      if (!import.meta.client) return []
      try {
        const v: unknown = JSON.parse(localStorage.getItem('kk_recent') ?? '[]')
        this.recentlyViewed = Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
      } catch {
        this.recentlyViewed = []
      }
      return this.recentlyViewed
    }
  }
})
