import type { BookSummary } from '~/types'

/** Sepete ekleme vb. işlemleri bildirimlerle birlikte sunar */
export function useCart() {
  const cart = useCartStore()
  const toast = useToast()
  const adding = ref<string | null>(null)

  async function addToCart(book: BookSummary, quantity = 1): Promise<boolean> {
    adding.value = book.id
    try {
      const r = await cart.add(book, quantity)
      if (r.limited) toast.warning(`Stok sınırı nedeniyle sepetinize ${r.added} adet eklendi.`)
      else toast.success(`“${book.title}” sepetinize eklendi.`, { actionLabel: 'Sepeti Görüntüle', actionTo: '/sepet' })
      return true
    } catch (e) {
      toast.error(toApiError(e).message)
      return false
    } finally {
      adding.value = null
    }
  }

  return {
    cart,
    adding,
    addToCart,
    count: computed(() => cart.count),
    subtotal: computed(() => cart.subtotal)
  }
}
