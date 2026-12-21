import type { BookSummary, PaginatedResponse, SortOption } from '~/types'
import type { SelectOption } from '~/types/ui'

/** Referanstaki "Sırala" menüsündeki seçenekler */
export const SORT_CHOICES: (SelectOption & { value: SortOption; icon: string })[] = [
  { value: 'name-asc', label: 'İsime Göre Sırala', icon: 'A-Z' },
  { value: 'name-desc', label: 'İsime Göre Sırala', icon: 'Z-A' },
  { value: 'price-asc', label: 'Fiyata Göre Sırala', icon: '↓' },
  { value: 'price-desc', label: 'Fiyata Göre Sırala', icon: '↑' },
  { value: 'date-desc', label: 'Yeniden Eskiye Sırala', icon: '⚟' },
  { value: 'date-asc', label: 'Eskiden Yeniye Sırala', icon: '⚞' }
]

export const SORT_LABELS: Record<SortOption, string> = {
  featured: 'Önerilen',
  'name-asc': 'A-Z İsime Göre',
  'name-desc': 'Z-A İsime Göre',
  'price-asc': 'Fiyata Göre Artan',
  'price-desc': 'Fiyata Göre Azalan',
  'date-desc': 'Yeniden Eskiye',
  'date-asc': 'Eskiden Yeniye',
  bestseller: 'Çok Satanlar'
}

const SORT_VALUES = Object.keys(SORT_LABELS) as SortOption[]

export function parseSort(v: unknown): SortOption {
  return typeof v === 'string' && (SORT_VALUES as string[]).includes(v) ? (v as SortOption) : 'featured'
}

export function parsePage(v: unknown): number {
  const n = Number(Array.isArray(v) ? v[0] : v)
  return Number.isInteger(n) && n > 0 ? n : 1
}

/**
 * Listeleme sayfaları için URL query tabanlı durum: ?sort=price-asc&page=2&showOutOfStock=1
 * Sayfa yenilendiğinde sıralama ve filtreler korunur.
 */
export function useListingQuery() {
  const route = useRoute()
  const router = useRouter()
  const sort = computed(() => parseSort(route.query.sort))
  const page = computed(() => parsePage(route.query.page))
  const showOutOfStock = computed(() => route.query.showOutOfStock === '1')

  function update(patch: Record<string, string | number | null | undefined>, resetPage = true) {
    const query: Record<string, string> = {}
    Object.entries({ ...route.query, ...(resetPage ? { page: null } : {}), ...patch }).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '' && !(k === 'page' && String(v) === '1')) query[k] = String(v)
    })
    return router.push({ query })
  }

  return { sort, page, showOutOfStock, update }
}

/** Kitap listesi (SSR) — /api/books uç noktası */
export function useBooks(key: string, query: () => Record<string, unknown>) {
  const route = useRoute()
  return useAsyncData<PaginatedResponse<BookSummary> | null>(
    key,
    async () => {
      try {
        return await $fetch<PaginatedResponse<BookSummary>>('/api/books', { query: query() })
      } catch (e) {
        throw toApiError(e)
      }
    },
    { watch: [() => route.query], default: () => null }
  )
}
