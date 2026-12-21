import type { BookSummary } from '~/types'

export function useReadingList() {
  const store = useReadingListStore()
  const toast = useToast()
  const busy = ref(false)

  async function toggle(book: BookSummary): Promise<number | null> {
    busy.value = true
    try {
      const r = await store.toggle(book)
      if (!r) return null
      if (r.inList) toast.success(`“${book.title}” okuma listenize eklendi.`, { actionLabel: 'Okuma Listem', actionTo: '/hesabim/okuma-listem' })
      else toast.info(`“${book.title}” okuma listenizden çıkarıldı.`)
      return r.readingListCount
    } catch (e) {
      toast.error(toApiError(e).message)
      return null
    } finally {
      busy.value = false
    }
  }

  return { store, busy, toggle, has: (id: string) => store.has(id) }
}
