import type { OrderStatus, PaymentMethod, ShippingCarrier } from '~/types'

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  beklemede: 'Beklemede',
  hazirlaniyor: 'Hazırlanıyor',
  kargoda: 'Kargoya verildi',
  'teslim-edildi': 'Teslim edildi',
  iptal: 'İptal edildi'
}

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  'kredi-karti': 'Kredi Kartı (simülasyon)',
  havale: 'Havale / EFT (simülasyon)'
}

export const CARRIER_LABELS: Record<ShippingCarrier, string> = {
  yurtici: 'Yurtiçi Kargo',
  aras: 'Aras Kargo'
}

export function useOrders() {
  const store = useOrderStore()
  return {
    store,
    orders: computed(() => store.orders),
    loading: computed(() => store.loading),
    error: computed(() => store.error),
    fetch: () => store.fetchMine()
  }
}
