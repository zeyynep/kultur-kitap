import { defineStore } from 'pinia'
import type { BookSummary, CartItem, CartValidation } from '~/types'

const GUEST_KEY = 'kk_guest_cart'
const COUPON_KEY = 'kk_coupon'

/**
 * Sepet. Misafir sepeti localStorage'da, üye sepeti Firestore'da (Express API üzerinden) saklanır.
 * Girişte misafir sepeti üye sepetiyle birleştirilir.
 */
export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
    books: {} as Record<string, BookSummary>,
    validation: null as CartValidation | null,
    couponCode: null as string | null,
    loaded: false,
    syncing: false,
    lastAddedId: null as string | null
  }),
  getters: {
    count: (s) => s.items.reduce((a, i) => a + i.quantity, 0),
    titleCount: (s) => s.items.length,
    lines: (s) => s.items.map((i) => ({ ...i, book: s.books[i.bookId] })).filter((l): l is CartItem & { book: BookSummary } => Boolean(l.book)),
    subtotal(): number {
      return roundMoney(this.lines.reduce((a, l) => a + l.book.salePrice * l.quantity, 0))
    },
    listTotal(): number {
      return roundMoney(this.lines.reduce((a, l) => a + l.book.listPrice * l.quantity, 0))
    },
    quantityOf: (s) => (bookId: string) => s.items.find((i) => i.bookId === bookId)?.quantity ?? 0,
    isEmpty: (s) => s.items.length === 0
  },
  actions: {
    async load() {
      if (!import.meta.client) return
      const auth = useAuthStore()
      await auth.init()
      this.couponCode = localStorage.getItem(COUPON_KEY)
      if (auth.isLoggedIn) {
        try {
          this.items = await apiFetch<CartItem[]>('/api/me/cart')
        } catch {
          this.items = []
        }
      } else {
        this.items = readGuestCart()
      }
      await this.hydrateBooks()
      this.loaded = true
    },

    async hydrateBooks() {
      const missing = this.items.map((i) => i.bookId).filter((id) => !this.books[id])
      if (!missing.length) return
      try {
        const list = await apiFetch<BookSummary[]>('/api/books/batch', { method: 'POST', body: { ids: missing }, auth: false })
        list.forEach((b) => {
          this.books[b.id] = b
        })
        // Katalogda artık olmayan kitapları sepetten düş
        const known = new Set(Object.keys(this.books))
        this.items = this.items.filter((i) => known.has(i.bookId))
      } catch {
        /* kart bilgileri sonra yeniden denenebilir */
      }
    },

    async persist() {
      if (!import.meta.client) return
      const auth = useAuthStore()
      if (auth.isLoggedIn) {
        this.syncing = true
        try {
          this.items = await apiFetch<CartItem[]>('/api/me/cart', { method: 'PUT', body: { items: this.items } })
        } finally {
          this.syncing = false
        }
      } else {
        localStorage.setItem(GUEST_KEY, JSON.stringify(this.items))
      }
    },

    /** Sepete ekler; stok kontrolü yapar. Başarısızsa ApiClientError fırlatır. */
    async add(book: BookSummary, quantity = 1) {
      if (!this.loaded) await this.load()
      if (book.stock <= 0) throw new ApiClientError('Bu kitap tükendi.', 409, 'OUT_OF_STOCK')
      const current = this.quantityOf(book.id)
      const target = Math.min(current + quantity, book.stock, 99)
      if (target === current) throw new ApiClientError(`Stokta yalnızca ${book.stock} adet bulunuyor.`, 409, 'STOCK_LIMIT')
      this.books[book.id] = book
      const existing = this.items.find((i) => i.bookId === book.id)
      if (existing) existing.quantity = target
      else this.items.push({ bookId: book.id, quantity: target })
      this.lastAddedId = book.id
      await this.persist()
      return { added: target - current, limited: target < current + quantity }
    },

    async setQuantity(bookId: string, quantity: number) {
      const book = this.books[bookId]
      const max = Math.min(book?.stock ?? 99, 99)
      const q = Math.max(0, Math.min(Math.floor(quantity), max))
      if (q === 0) return this.remove(bookId)
      const item = this.items.find((i) => i.bookId === bookId)
      if (item) item.quantity = q
      await this.persist()
      return q
    },

    async remove(bookId: string) {
      this.items = this.items.filter((i) => i.bookId !== bookId)
      await this.persist()
      return 0
    },

    async clear() {
      this.items = []
      this.validation = null
      await this.persist()
    },

    setCoupon(code: string | null) {
      this.couponCode = code
      if (code) localStorage.setItem(COUPON_KEY, code)
      else localStorage.removeItem(COUPON_KEY)
    },

    /** Sunucuda fiyat ve stok kontrolü; stoğu aşan adetleri düzeltir */
    async validate(): Promise<CartValidation> {
      const v = await apiFetch<CartValidation>('/api/cart/validate', { method: 'POST', body: { items: this.items, couponCode: this.couponCode }, auth: false })
      this.validation = v
      v.lines.forEach((l) => {
        if (l.book) this.books[l.bookId] = l.book
      })
      const adjusted = v.lines.some((l) => l.adjusted)
      if (adjusted) {
        this.items = v.lines.filter((l) => l.quantity > 0).map((l) => ({ bookId: l.bookId, quantity: l.quantity }))
        await this.persist()
      }
      if (this.couponCode && !v.couponCode) this.setCoupon(null)
      return v
    },

    /** Girişte misafir sepetini üye sepetiyle birleştir */
    async mergeAfterLogin() {
      const guest = readGuestCart()
      try {
        this.items = guest.length
          ? await apiFetch<CartItem[]>('/api/me/cart/merge', { method: 'POST', body: { items: guest } })
          : await apiFetch<CartItem[]>('/api/me/cart')
        localStorage.removeItem(GUEST_KEY)
      } catch {
        this.items = guest
      }
      await this.hydrateBooks()
      this.loaded = true
    },

    resetAfterLogout() {
      this.items = []
      this.validation = null
      this.loaded = true
      if (import.meta.client) localStorage.removeItem(GUEST_KEY)
    }
  }
})

function readGuestCart(): CartItem[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(GUEST_KEY) ?? '[]')
    if (!Array.isArray(raw)) return []
    return raw
      .filter((x): x is CartItem => Boolean(x && typeof x === 'object' && typeof (x as CartItem).bookId === 'string' && Number((x as CartItem).quantity) > 0))
      .map((x) => ({ bookId: x.bookId, quantity: Math.min(99, Math.floor(Number(x.quantity))) }))
  } catch {
    return []
  }
}
