import type { Book, PaginatedResponse } from '~/types'

/** Yönetim panelinde kitap seçimi için tüm kitapları (sayfalı API'den) toplar */
export async function fetchAllAdminBooks(): Promise<Book[]> {
  const all: Book[] = []
  for (let page = 1; page <= 20; page++) {
    const r: PaginatedResponse<Book> = await apiFetchPage<Book>('/api/admin/books', { page, limit: 100 })
    all.push(...r.data)
    if (page >= r.pagination.totalPages) break
  }
  return all
}
