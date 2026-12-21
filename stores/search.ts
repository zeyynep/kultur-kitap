import { defineStore } from 'pinia'
import type { SearchType } from '~/types'

const HISTORY_KEY = 'kk_search_history'

/** Arama geçmişi ve son arama türü */
export const useSearchStore = defineStore('search', {
  state: () => ({
    history: [] as string[],
    type: 'all' as SearchType
  }),
  actions: {
    loadHistory() {
      if (!import.meta.client) return
      try {
        const v: unknown = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]')
        this.history = Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, 8) : []
      } catch {
        this.history = []
      }
    },
    remember(q: string) {
      const query = q.trim()
      if (query.length < 2 || !import.meta.client) return
      this.history = [query, ...this.history.filter((h) => h.toLocaleLowerCase('tr-TR') !== query.toLocaleLowerCase('tr-TR'))].slice(0, 8)
      localStorage.setItem(HISTORY_KEY, JSON.stringify(this.history))
    },
    clearHistory() {
      this.history = []
      if (import.meta.client) localStorage.removeItem(HISTORY_KEY)
    }
  }
})
