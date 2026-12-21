import { describe, expect, it } from 'vitest'
import { FREE_SHIPPING_THRESHOLD, couponDiscount, findCoupon, formatPrice, shippingFee, splitPrice } from '../../utils/money'

describe('fiyat yardımcıları', () => {
  it('formatPrice ve splitPrice referans biçimini üretir', () => {
    expect(formatPrice(159.6)).toBe('159.60')
    expect(splitPrice(65.8)).toEqual({ whole: '65', cents: '80' })
  })
  it('750 TL ve üzeri kargo ücretsizdir', () => {
    expect(shippingFee(FREE_SHIPPING_THRESHOLD, 120)).toBe(0)
    expect(shippingFee(749.99, 120)).toBe(120)
    expect(shippingFee(0, 120)).toBe(0)
  })
  it('indirim kodları', () => {
    expect(couponDiscount(findCoupon('kitap10'), 200)).toBe(20)
    expect(couponDiscount(findCoupon('OKUMA50'), 250)).toBe(0)
    expect(couponDiscount(findCoupon('OKUMA50'), 300)).toBe(50)
    expect(findCoupon('YOK')).toBeNull()
  })
})
