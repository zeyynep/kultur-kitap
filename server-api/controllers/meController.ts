import { randomUUID } from 'node:crypto'
import type { Request, Response } from 'express'
import type { Address } from '../../types'
import { badRequest, bodyObj, notFound, ok, str } from '../lib/http'
import { authOf } from '../middleware/auth'
import { getUserStore, orderAccessToken } from '../services/authService'
import { findBookById, getBooks, saveBooks, toSummaries } from '../services/catalogService'
import { sanitizeCartItems } from '../services/orderService'

// --- Profil ---
export async function getProfile(req: Request, res: Response): Promise<void> {
  const user = await (await getUserStore()).getUser(authOf(req).uid)
  if (!user) throw notFound('Kullanıcı')
  ok(res, user)
}

export async function updateProfile(req: Request, res: Response): Promise<void> {
  const auth = authOf(req)
  const b = bodyObj(req)
  const displayName = str(b, 'displayName', 80)
  const phone = str(b, 'phone', 20)
  const errors: Record<string, string> = {}
  if (displayName.length < 3) errors.displayName = 'Ad soyad en az 3 karakter olmalıdır.'
  if (phone && !/^[0-9+()\s-]{10,20}$/.test(phone)) errors.phone = 'Geçerli bir telefon numarası girin.'
  if (Object.keys(errors).length) throw badRequest('Profil bilgilerinde hatalı alanlar var.', errors)
  const store = await getUserStore()
  const user = await store.getUser(auth.uid)
  if (!user) throw notFound('Kullanıcı')
  const updated = { ...user, displayName, phone }
  await store.saveUser(updated)
  ok(res, updated)
}

// --- Sepet ---
export async function getCart(req: Request, res: Response): Promise<void> {
  ok(res, await (await getUserStore()).getCart(authOf(req).uid))
}

export async function putCart(req: Request, res: Response): Promise<void> {
  const items = sanitizeCartItems((req.body as { items?: unknown } | undefined)?.items).filter((i) => findBookById(i.bookId))
  await (await getUserStore()).setCart(authOf(req).uid, items)
  ok(res, items)
}

/** POST /api/me/cart/merge — giriş sonrası misafir sepetini üye sepetiyle birleştirir (adetler toplanır, stokla sınırlanır) */
export async function mergeCart(req: Request, res: Response): Promise<void> {
  const uid = authOf(req).uid
  const store = await getUserStore()
  const guest = sanitizeCartItems((req.body as { items?: unknown } | undefined)?.items)
  const current = await store.getCart(uid)
  const merged = sanitizeCartItems([...current, ...guest])
    .map((i) => {
      const book = findBookById(i.bookId)
      return book ? { bookId: i.bookId, quantity: Math.min(i.quantity, Math.max(book.stock, 0)) } : null
    })
    .filter((i): i is { bookId: string; quantity: number } => Boolean(i && i.quantity > 0))
  await store.setCart(uid, merged)
  ok(res, merged)
}

// --- Okuma listesi ---
export async function getReadingList(req: Request, res: Response): Promise<void> {
  const ids = await (await getUserStore()).getReadingList(authOf(req).uid)
  const books = getBooks()
  ok(res, { bookIds: ids, books: toSummaries(ids.map((id) => books.find((b) => b.id === id)).filter((b): b is NonNullable<typeof b> => Boolean(b))) })
}

function adjustReadingCount(bookId: string, delta: number): number {
  const books = getBooks()
  const book = books.find((b) => b.id === bookId)
  if (!book) return 0
  book.readingListCount = Math.max(0, book.readingListCount + delta)
  saveBooks(books)
  return book.readingListCount
}

export async function addToReadingList(req: Request, res: Response): Promise<void> {
  const uid = authOf(req).uid
  const bookId = String(req.params.bookId)
  if (!findBookById(bookId)) throw notFound('Kitap')
  const store = await getUserStore()
  const ids = await store.getReadingList(uid)
  let count = findBookById(bookId)?.readingListCount ?? 0
  if (!ids.includes(bookId)) {
    await store.setReadingList(uid, [bookId, ...ids])
    count = adjustReadingCount(bookId, 1)
  }
  ok(res, { bookId, inList: true, readingListCount: count })
}

export async function removeFromReadingList(req: Request, res: Response): Promise<void> {
  const uid = authOf(req).uid
  const bookId = String(req.params.bookId)
  const store = await getUserStore()
  const ids = await store.getReadingList(uid)
  let count = findBookById(bookId)?.readingListCount ?? 0
  if (ids.includes(bookId)) {
    await store.setReadingList(uid, ids.filter((id) => id !== bookId))
    count = adjustReadingCount(bookId, -1)
  }
  ok(res, { bookId, inList: false, readingListCount: count })
}

// --- Adresler ---
function parseAddressBody(b: Record<string, unknown>): Omit<Address, 'id'> {
  const a = {
    title: str(b, 'title', 40),
    fullName: str(b, 'fullName', 80),
    phone: str(b, 'phone', 20),
    city: str(b, 'city', 40),
    district: str(b, 'district', 40),
    line: str(b, 'line', 300),
    postalCode: str(b, 'postalCode', 10),
    isDefault: b.isDefault === true
  }
  const errors: Record<string, string> = {}
  if (!a.title) errors.title = 'Adres başlığı zorunludur.'
  if (a.fullName.length < 3) errors.fullName = 'Ad soyad zorunludur.'
  if (!/^[0-9+()\s-]{10,20}$/.test(a.phone)) errors.phone = 'Geçerli bir telefon numarası girin.'
  if (!a.city) errors.city = 'İl zorunludur.'
  if (!a.district) errors.district = 'İlçe zorunludur.'
  if (a.line.length < 10) errors.line = 'Açık adres en az 10 karakter olmalıdır.'
  if (a.postalCode && !/^\d{5}$/.test(a.postalCode)) errors.postalCode = 'Posta kodu 5 haneli olmalıdır.'
  if (Object.keys(errors).length) throw badRequest('Adres bilgilerinde hatalı alanlar var.', errors)
  return a
}

export async function listAddresses(req: Request, res: Response): Promise<void> {
  ok(res, await (await getUserStore()).listAddresses(authOf(req).uid))
}

export async function createAddress(req: Request, res: Response): Promise<void> {
  const uid = authOf(req).uid
  const store = await getUserStore()
  const existing = await store.listAddresses(uid)
  if (existing.length >= 10) throw badRequest('En fazla 10 adres kaydedebilirsiniz.')
  const data = parseAddressBody(bodyObj(req))
  const address: Address = { ...data, id: randomUUID(), isDefault: data.isDefault || existing.length === 0 }
  await store.saveAddress(uid, address)
  ok(res, address, 201)
}

export async function updateAddress(req: Request, res: Response): Promise<void> {
  const uid = authOf(req).uid
  const store = await getUserStore()
  const existing = (await store.listAddresses(uid)).find((a) => a.id === req.params.id)
  if (!existing) throw notFound('Adres')
  const address: Address = { ...parseAddressBody(bodyObj(req)), id: existing.id }
  await store.saveAddress(uid, address)
  ok(res, address)
}

export async function deleteAddress(req: Request, res: Response): Promise<void> {
  const uid = authOf(req).uid
  const store = await getUserStore()
  const list = await store.listAddresses(uid)
  const target = list.find((a) => a.id === req.params.id)
  if (!target) throw notFound('Adres')
  await store.deleteAddress(uid, target.id)
  if (target.isDefault) {
    const next = list.find((a) => a.id !== target.id)
    if (next) await store.saveAddress(uid, { ...next, isDefault: true })
  }
  ok(res, { id: target.id })
}

// --- Siparişler ---
export async function myOrders(req: Request, res: Response): Promise<void> {
  ok(res, await (await getUserStore()).listOrdersByUser(authOf(req).uid))
}

export async function myOrder(req: Request, res: Response): Promise<void> {
  const order = await (await getUserStore()).getOrder(String(req.params.id))
  if (!order || order.userId !== authOf(req).uid) throw notFound('Sipariş')
  ok(res, { order, accessToken: orderAccessToken(order.orderNo) })
}
