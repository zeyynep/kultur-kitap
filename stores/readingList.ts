import { defineStore } from 'pinia'
import type { BookSummary } from '~/types'

/** Okuma listesi — yalnızca üyeler için; Firestore'da (API üzerinden) saklanır */
export const useReadingListStore = defineStore('readingList', {
  state: () => ({
    ids: [] as string[],
    books: [] as BookSummary[],
    loaded: false,
    loading: false,
    error: '' as string
  }),
  getters: {
    has: (s) => (bookId: string) => s.ids.includes(bookId),
    count: (s) => s.ids.length
  },
  actions: {
    async load() {
      const auth = useAuthStore()
      await auth.init()
      if (!auth.isLoggedIn) {
        this.reset()
        return
      }
      this.loading = true
      this.error = ''
      try {
        const r = await apiFetch<{ bookIds: string[]; books: BookSummary[] }>('/api/me/reading-list')
        this.ids = r.bookIds
        this.books = r.books
        this.loaded = true
      } catch (e) {
        this.error = toApiError(e).message
      } finally {
        this.loading = false
      }
    },

    /** Giriş yapılmamışsa giriş penceresini açar ve false döner */
    async toggle(book: BookSummary): Promise<{ inList: boolean; readingListCount: number } | null> {
      const auth = useAuthStore()
      if (!auth.isLoggedIn) {
        useUiStore().openLogin('Okuma listenize kitap eklemek için lütfen giriş yapın.')
        return null
      }
      const inList = this.has(book.id)
      const r = await apiFetch<{ bookId: string; inList: boolean; readingListCount: number }>(`/api/me/reading-list/${book.id}`, { method: inList ? 'DELETE' : 'POST' })
      if (r.inList) {
        this.ids = [book.id, ...this.ids.filter((id) => id !== book.id)]
        this.books = [book, ...this.books.filter((b) => b.id !== book.id)]
      } else {
        this.ids = this.ids.filter((id) => id !== book.id)
        this.books = this.books.filter((b) => b.id !== book.id)
      }
      return r
    },

    reset() {
      this.ids = []
      this.books = []
      this.loaded = false
    }
  }
})
