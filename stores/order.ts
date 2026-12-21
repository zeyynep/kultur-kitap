import { defineStore } from 'pinia'
import type { CreateOrderPayload, CreateOrderResult, Order } from '~/types'

/** Sipariş oluşturma ve kullanıcının siparişleri */
export const useOrderStore = defineStore('order', {
  state: () => ({
    orders: [] as Order[],
    loading: false,
    error: '' as string,
    lastResult: null as CreateOrderResult | null
  }),
  actions: {
    async place(payload: CreateOrderPayload): Promise<CreateOrderResult> {
      const result = await apiFetch<CreateOrderResult>('/api/orders', { method: 'POST', body: payload })
      this.lastResult = result
      const cart = useCartStore()
      cart.setCoupon(null)
      await cart.clear()
      return result
    },
    async fetchMine() {
      this.loading = true
      this.error = ''
      try {
        this.orders = await apiFetch<Order[]>('/api/me/orders')
      } catch (e) {
        this.error = toApiError(e).message
      } finally {
        this.loading = false
      }
    }
  }
})
