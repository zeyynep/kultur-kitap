import type { SearchSuggestion, SearchType } from '~/types'
import type { SelectOption } from '~/types/ui'

export const SEARCH_TYPE_OPTIONS: (SelectOption & { value: SearchType })[] = [
  { value: 'all', label: 'Tümü' },
  { value: 'title', label: 'Kitap Adı' },
  { value: 'author', label: 'Yazar' },
  { value: 'isbn', label: 'ISBN' },
  { value: 'keyword', label: 'Anahtar Kelime' },
  { value: 'series', label: 'Kitap Dizisi' },
  { value: 'category', label: 'Kategori' },
  { value: 'translator', label: 'Çevirmen' }
]

/** Anlık arama önerileri (300 ms debounce) */
export function useSearchSuggestions(query: Ref<string>, type: Ref<SearchType>) {
  const debounced = useDebounce(query, 300)
  const suggestions = ref<SearchSuggestion | null>(null)
  const loading = ref(false)
  const error = ref('')
  let requestId = 0

  watch([debounced, type], async ([q, t]) => {
    const term = q.trim()
    if (term.length < 2) {
      suggestions.value = null
      return
    }
    const id = ++requestId
    loading.value = true
    error.value = ''
    try {
      const r = await apiFetch<SearchSuggestion>('/api/search/suggestions', { query: { q: term, type: t }, auth: false })
      if (id === requestId) suggestions.value = r
    } catch (e) {
      if (id === requestId) error.value = toApiError(e).message
    } finally {
      if (id === requestId) loading.value = false
    }
  })

  return { suggestions, loading, error, debounced }
}
