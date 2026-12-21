/**
 * Fiyat ve sepet hesaplama yardımcıları (istemci ve API ortak).
 * Referans site fiyatları "159.60 TL" biçiminde (nokta ondalık ayırıcı) gösterir.
 */

export const FREE_SHIPPING_THRESHOLD = 750
export const CARRIERS = [
  { id: 'yurtici', name: 'Yurtiçi Kargo', fee: 120 },
  { id: 'aras', name: 'Aras Kargo', fee: 120 }
] as const

export interface Coupon {
  code: string
  description: string
  type: 'percent' | 'fixed'
  value: number
  minSubtotal: number
}

export const COUPONS: Coupon[] = [
  { code: 'KITAP10', description: 'Sepette %10 indirim', type: 'percent', value: 10, minSubtotal: 0 },
  { code: 'OKUMA50', description: '300 TL ve üzeri alışverişte 50 TL indirim', type: 'fixed', value: 50, minSubtotal: 300 }
]

export function roundMoney(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

/** "159.60" */
export function formatPrice(n: number): string {
  return roundMoney(n).toFixed(2)
}

/** Fiyatı tam ve kuruş olarak ayırır: 159.6 → { whole: '159', cents: '60' } */
export function splitPrice(n: number): { whole: string; cents: string } {
  const [whole = '0', cents = '00'] = formatPrice(n).split('.')
  return { whole, cents }
}

export function findCoupon(code: string | null | undefined): Coupon | null {
  if (!code) return null
  const c = code.trim().toUpperCase().replace(/İ/g, 'I')
  return COUPONS.find((x) => x.code === c) ?? null
}

export function couponDiscount(coupon: Coupon | null, subtotal: number): number {
  if (!coupon || subtotal < coupon.minSubtotal) return 0
  const d = coupon.type === 'percent' ? subtotal * (coupon.value / 100) : coupon.value
  return roundMoney(Math.min(d, subtotal))
}

export function shippingFee(subtotalAfterDiscount: number, carrierFee: number): number {
  if (subtotalAfterDiscount <= 0) return 0
  return subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : carrierFee
}
