import { randomUUID } from 'node:crypto'
import type {
  AddressInput, CartItem, CartValidation, CartValidationLine, CreateOrderPayload, Order, OrderItem, OrderStatus, PaymentMethod, ShippingCarrier
} from '../../types'
import { CARRIERS, FREE_SHIPPING_THRESHOLD, couponDiscount, findCoupon, roundMoney, shippingFee } from '../../utils/money'
import { ApiError, EMAIL_RE, badRequest } from '../lib/http'
import { findBookById, getAuthors, getBooks, saveBooks, toSummaries } from './catalogService'
import { recordSale } from './salesService'
import { getUserStore } from './authService'

export const ORDER_STATUSES: OrderStatus[] = ['beklemede', 'hazirlaniyor', 'kargoda', 'teslim-edildi', 'iptal']
export const MAX_QTY_PER_ITEM = 99

/** Sepet satırlarını temizler: geçersiz/çift kayıtları birleştirir, adetleri sınırlar */
export function sanitizeCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return []
  const merged = new Map<string, number>()
  for (const r of raw) {
    if (!r || typeof r !== 'object') continue
    const o = r as Record<string, unknown>
    const bookId = typeof o.bookId === 'string' ? o.bookId : ''
    const q = Math.floor(Number(o.quantity))
    if (!bookId || !Number.isFinite(q) || q <= 0) continue
    merged.set(bookId, Math.min(MAX_QTY_PER_ITEM, (merged.get(bookId) ?? 0) + q))
  }
  return [...merged.entries()].map(([bookId, quantity]) => ({ bookId, quantity }))
}

/**
 * Sepeti sunucu tarafındaki güncel fiyat ve stoklara göre doğrular.
 * Stoktan fazla istenen adetler düşürülür, tükenen ürünler 0 adede çekilir ve mesaj üretilir.
 */
export function validateCart(items: CartItem[], couponCode: string | null = null): CartValidation {
  const summaries = new Map(toSummaries(getBooks()).map((s) => [s.id, s]))
  const messages: string[] = []
  const lines: CartValidationLine[] = items.map((item) => {
    const book = findBookById(item.bookId)
    if (!book) {
      messages.push('Sepetinizdeki bir ürün artık satışta değil ve sepetten çıkarıldı.')
      return { bookId: item.bookId, requested: item.quantity, quantity: 0, available: 0, unitPrice: 0, unitListPrice: 0, lineTotal: 0, adjusted: true, book: null }
    }
    const quantity = Math.min(item.quantity, book.stock)
    const adjusted = quantity !== item.quantity
    if (adjusted) {
      messages.push(book.stock === 0
        ? `“${book.title}” tükendi ve sepetinizden çıkarıldı.`
        : `“${book.title}” için stokta yalnızca ${book.stock} adet bulunuyor; adet güncellendi.`)
    }
    return {
      bookId: book.id,
      requested: item.quantity,
      quantity,
      available: book.stock,
      unitPrice: book.salePrice,
      unitListPrice: book.listPrice,
      lineTotal: roundMoney(book.salePrice * quantity),
      adjusted,
      book: summaries.get(book.id) ?? null
    }
  })
  const valid = lines.filter((l) => l.quantity > 0)
  const subtotal = roundMoney(valid.reduce((acc, l) => acc + l.lineTotal, 0))
  const listTotal = roundMoney(valid.reduce((acc, l) => acc + l.unitListPrice * l.quantity, 0))
  const coupon = findCoupon(couponCode)
  let couponError: string | null = null
  if (couponCode && !coupon) couponError = 'Geçersiz indirim kodu.'
  else if (coupon && subtotal < coupon.minSubtotal) couponError = `Bu kod ${coupon.minSubtotal} TL ve üzeri alışverişlerde geçerlidir.`
  const discount = couponError ? 0 : couponDiscount(coupon, subtotal)
  const afterDiscount = roundMoney(subtotal - discount)
  return {
    lines,
    itemCount: valid.reduce((acc, l) => acc + l.quantity, 0),
    titleCount: valid.length,
    listTotal,
    subtotal,
    couponCode: coupon && !couponError ? coupon.code : null,
    couponDiscount: discount,
    couponError,
    freeShippingRemaining: afterDiscount > 0 ? roundMoney(Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount)) : FREE_SHIPPING_THRESHOLD,
    messages
  }
}

function parseAddress(raw: unknown, label: string): { value: AddressInput; errors: Record<string, string> } {
  const o = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const s = (k: string, max = 200): string => (typeof o[k] === 'string' ? (o[k] as string).trim().slice(0, max) : '')
  const value: AddressInput = {
    title: s('title', 40) || 'Adres',
    fullName: s('fullName', 80),
    phone: s('phone', 20),
    city: s('city', 40),
    district: s('district', 40),
    line: s('line', 300),
    postalCode: s('postalCode', 10),
    isDefault: o.isDefault === true
  }
  const errors: Record<string, string> = {}
  if (value.fullName.length < 3) errors[`${label}.fullName`] = 'Ad soyad zorunludur.'
  if (!/^[0-9+()\s-]{10,20}$/.test(value.phone)) errors[`${label}.phone`] = 'Geçerli bir telefon numarası girin.'
  if (!value.city) errors[`${label}.city`] = 'İl zorunludur.'
  if (!value.district) errors[`${label}.district`] = 'İlçe zorunludur.'
  if (value.line.length < 10) errors[`${label}.line`] = 'Açık adres en az 10 karakter olmalıdır.'
  if (value.postalCode && !/^\d{5}$/.test(value.postalCode)) errors[`${label}.postalCode`] = 'Posta kodu 5 haneli olmalıdır.'
  return { value, errors }
}

export function parseOrderPayload(raw: unknown): CreateOrderPayload {
  const o = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const errors: Record<string, string> = {}
  const items = sanitizeCartItems(o.items)
  if (!items.length) errors.items = 'Sepetiniz boş.'
  const c = o.contact && typeof o.contact === 'object' ? (o.contact as Record<string, unknown>) : {}
  const contact = {
    fullName: typeof c.fullName === 'string' ? c.fullName.trim().slice(0, 80) : '',
    email: typeof c.email === 'string' ? c.email.trim().toLowerCase().slice(0, 120) : '',
    phone: typeof c.phone === 'string' ? c.phone.trim().slice(0, 20) : ''
  }
  if (contact.fullName.length < 3) errors['contact.fullName'] = 'Ad soyad zorunludur.'
  if (!EMAIL_RE.test(contact.email)) errors['contact.email'] = 'Geçerli bir e-posta adresi girin.'
  if (!/^[0-9+()\s-]{10,20}$/.test(contact.phone)) errors['contact.phone'] = 'Geçerli bir telefon numarası girin.'
  const shipping = parseAddress(o.shippingAddress, 'shippingAddress')
  Object.assign(errors, shipping.errors)
  const billingSameAsShipping = o.billingSameAsShipping !== false
  let billingAddress: AddressInput | null = null
  if (!billingSameAsShipping) {
    const billing = parseAddress(o.billingAddress, 'billingAddress')
    Object.assign(errors, billing.errors)
    billingAddress = billing.value
  }
  const carrier = (CARRIERS.map((x) => x.id) as string[]).includes(String(o.carrier)) ? (o.carrier as ShippingCarrier) : null
  if (!carrier) errors.carrier = 'Lütfen bir kargo firması seçin.'
  const paymentMethod = o.paymentMethod === 'kredi-karti' || o.paymentMethod === 'havale' ? (o.paymentMethod as PaymentMethod) : null
  if (!paymentMethod) errors.paymentMethod = 'Lütfen bir ödeme yöntemi seçin.'
  if (o.acceptTerms !== true) errors.acceptTerms = 'Mesafeli satış sözleşmesini onaylamanız gerekir.'
  if (Object.keys(errors).length) throw badRequest('Sipariş bilgilerinde eksik veya hatalı alanlar var.', errors)
  return {
    items,
    contact,
    shippingAddress: shipping.value,
    billingSameAsShipping,
    billingAddress,
    carrier: carrier as ShippingCarrier,
    paymentMethod: paymentMethod as PaymentMethod,
    note: typeof o.note === 'string' ? o.note.trim().slice(0, 500) : '',
    couponCode: typeof o.couponCode === 'string' && o.couponCode.trim() ? o.couponCode.trim() : null,
    acceptTerms: true
  }
}

function makeOrderNo(): string {
  const d = new Date()
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  return `KK${ymd}${Math.floor(10000 + Math.random() * 90000)}`
}

/**
 * Siparişi oluşturur. Fiyatlar ve stoklar istemciden gelen değerlere değil, sunucudaki güncel katalog verisine göre hesaplanır.
 * Ödeme yalnızca simülasyondur; hiçbir kart bilgisi alınmaz veya saklanmaz.
 */
export async function createOrder(payload: CreateOrderPayload, userId: string | null): Promise<Order> {
  const store = await getUserStore()
  let orderNo = makeOrderNo()
  while (await store.getOrderByNo(orderNo)) orderNo = makeOrderNo()
  // Bu noktadan stok düşümüne kadar await yok: kontrol ve düşüm atomik çalışır.
  const books = getBooks()
  const authors = getAuthors()
  const problems: string[] = []
  for (const item of payload.items) {
    const book = books.find((b) => b.id === item.bookId)
    if (!book) problems.push('Sepetinizdeki bir ürün artık satışta değil.')
    else if (book.stock < item.quantity) {
      problems.push(book.stock === 0 ? `“${book.title}” tükendi.` : `“${book.title}” için stokta yalnızca ${book.stock} adet var.`)
    }
  }
  if (problems.length) throw new ApiError(409, 'STOCK_CHANGED', `Fiyat ve stok kontrolü başarısız: ${problems.join(' ')}`)

  const items: OrderItem[] = payload.items.map((item) => {
    const book = books.find((b) => b.id === item.bookId)!
    return {
      bookId: book.id,
      title: book.title,
      slug: book.slug,
      coverImage: book.coverImage,
      authorName: authors.find((a) => a.id === book.authorId)?.name ?? '',
      unitListPrice: book.listPrice,
      unitPrice: book.salePrice,
      quantity: item.quantity,
      lineTotal: roundMoney(book.salePrice * item.quantity)
    }
  })
  const subtotal = roundMoney(items.reduce((a, i) => a + i.lineTotal, 0))
  const coupon = findCoupon(payload.couponCode)
  const discountTotal = coupon ? couponDiscount(coupon, subtotal) : 0
  const carrier = CARRIERS.find((c) => c.id === payload.carrier)!
  const fee = shippingFee(subtotal - discountTotal, carrier.fee)
  const now = new Date().toISOString()

  const order: Order = {
    id: randomUUID(),
    orderNo,
    userId,
    createdAt: now,
    status: 'beklemede',
    statusHistory: [{ status: 'beklemede', at: now }],
    items,
    contact: payload.contact,
    shippingAddress: payload.shippingAddress,
    billingAddress: payload.billingSameAsShipping ? payload.shippingAddress : payload.billingAddress ?? payload.shippingAddress,
    carrier: payload.carrier,
    paymentMethod: payload.paymentMethod,
    note: payload.note,
    couponCode: coupon?.code ?? null,
    subtotal,
    discountTotal,
    shippingFee: fee,
    total: roundMoney(subtotal - discountTotal + fee),
    simulated: true
  }

  // Stokları düş ve satış kayıtlarını oluştur
  for (const item of items) {
    const book = books.find((b) => b.id === item.bookId)!
    book.stock -= item.quantity
    book.salesCount += item.quantity
    recordSale(book.id, item.quantity)
  }
  saveBooks(books)
  await store.createOrder(order)
  if (userId) await store.setCart(userId, [])
  return order
}
