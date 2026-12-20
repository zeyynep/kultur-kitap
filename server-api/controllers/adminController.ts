import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Request, Response } from 'express'
import type { AdminStats, Author, Banner, BlogPost, Book, BooksellerRecommendations, Campaign, Category, CoverType, HomeLists, OrderStatus } from '../../types'
import { roundMoney } from '../../utils/money'
import { compareTr, slugifyTr } from '../../utils/text'
import { config } from '../config'
import { ApiError, badRequest, bodyObj, bool, notFound, num, ok, okPage, paginate, qNum, qStr, str } from '../lib/http'
import { getUserStore } from '../services/authService'
import {
  getAuthors, getBanners, getBlog, getBooks, getCampaigns, getCategories, getHomeLists, getRecommendations, getSeries, getTranslators,
  newId, saveAuthors, saveBanners, saveBlog, saveBooks, saveCampaigns, saveCategories, saveHomeLists, saveRecommendations, toSummaries
} from '../services/catalogService'
import { ORDER_STATUSES } from '../services/orderService'

export const LOW_STOCK_LIMIT = 5

export async function stats(_req: Request, res: Response): Promise<void> {
  const store = await getUserStore()
  const [orders, users] = await Promise.all([store.listOrders(), store.listUsers()])
  const books = getBooks()
  const result: AdminStats = {
    totalBooks: books.length,
    totalCategories: getCategories().length,
    totalAuthors: getAuthors().length,
    totalOrders: orders.length,
    totalUsers: users.length,
    totalSales: roundMoney(orders.filter((o) => o.status !== 'iptal').reduce((a, o) => a + o.total, 0)),
    lowStockBooks: toSummaries(books.filter((b) => b.stock <= LOW_STOCK_LIMIT).sort((a, b) => a.stock - b.stock)),
    recentOrders: orders.slice(0, 5),
    dataBackend: store.backend
  }
  ok(res, result)
}

// ---------------- Kitaplar ----------------
export function adminBooks(req: Request, res: Response): void {
  const q = qStr(req.query.q).toLocaleLowerCase('tr-TR')
  const authors = getAuthors()
  let list = [...getBooks()].sort((a, b) => compareTr(a.title, b.title))
  if (q) {
    list = list.filter((b) => b.title.toLocaleLowerCase('tr-TR').includes(q) || b.isbn.includes(q)
      || (authors.find((a) => a.id === b.authorId)?.name.toLocaleLowerCase('tr-TR').includes(q) ?? false))
  }
  if (qStr(req.query.lowStock) === '1') list = list.filter((b) => b.stock <= LOW_STOCK_LIMIT)
  const { items, pagination } = paginate(list, qNum(req.query.page, 1), qNum(req.query.limit, 20, 1, 100))
  okPage(res, items, pagination)
}

export function adminBook(req: Request, res: Response): void {
  const book = getBooks().find((b) => b.id === req.params.id)
  if (!book) throw notFound('Kitap')
  ok(res, book)
}

const COVER_TYPES: CoverType[] = ['Karton Kapak', 'Sert Kapak', 'Ciltli']

function parseBook(b: Record<string, unknown>, existing?: Book): Book {
  const errors: Record<string, string> = {}
  const title = str(b, 'title', 200)
  const isbn = str(b, 'isbn', 20).replace(/[^0-9X]/gi, '')
  const authorId = str(b, 'authorId', 40)
  const listPrice = num(b, 'listPrice')
  const salePrice = num(b, 'salePrice')
  const stock = num(b, 'stock')
  const pageCount = num(b, 'pageCount')
  const categoryIds = Array.isArray(b.categoryIds) ? b.categoryIds.filter((x): x is string => typeof x === 'string') : []
  const seriesId = str(b, 'seriesId', 40) || null
  const translatorId = str(b, 'translatorId', 40) || null
  const coverType = COVER_TYPES.includes(b.coverType as CoverType) ? (b.coverType as CoverType) : 'Karton Kapak'
  const publishDate = str(b, 'publishDate', 10)
  if (title.length < 1) errors.title = 'Kitap adı zorunludur.'
  if (!/^\d{10}(\d{3})?$/.test(isbn)) errors.isbn = 'ISBN 10 veya 13 haneli olmalıdır.'
  if (!getAuthors().some((a) => a.id === authorId)) errors.authorId = 'Geçerli bir yazar seçin.'
  if (!categoryIds.length || categoryIds.some((id) => !getCategories().some((c) => c.id === id))) errors.categoryIds = 'En az bir geçerli kategori seçin.'
  if (seriesId && !getSeries().some((s) => s.id === seriesId)) errors.seriesId = 'Geçersiz kitap dizisi.'
  if (translatorId && !getTranslators().some((t) => t.id === translatorId)) errors.translatorId = 'Geçersiz çevirmen.'
  if (listPrice === null || listPrice <= 0) errors.listPrice = 'Liste fiyatı 0’dan büyük olmalıdır.'
  if (salePrice === null || salePrice <= 0) errors.salePrice = 'Satış fiyatı 0’dan büyük olmalıdır.'
  if (listPrice !== null && salePrice !== null && salePrice > listPrice) errors.salePrice = 'Satış fiyatı liste fiyatından büyük olamaz.'
  if (stock === null || stock < 0 || !Number.isInteger(stock)) errors.stock = 'Stok 0 veya pozitif tam sayı olmalıdır.'
  if (pageCount === null || pageCount <= 0) errors.pageCount = 'Sayfa sayısı zorunludur.'
  if (!/^\d{4}-\d{2}-\d{2}$/.test(publishDate)) errors.publishDate = 'Baskı tarihi YYYY-AA-GG biçiminde olmalıdır.'
  const slug = slugifyTr(str(b, 'slug', 200) || title)
  if (getBooks().some((x) => x.slug === slug && x.id !== existing?.id)) errors.slug = 'Bu bağlantı (slug) başka bir kitapta kullanılıyor.'
  if (getBooks().some((x) => x.isbn === isbn && x.id !== existing?.id)) errors.isbn = 'Bu ISBN başka bir kitapta kayıtlı.'
  if (Object.keys(errors).length) throw badRequest('Kitap bilgilerinde hatalı alanlar var.', errors)
  const lp = listPrice ?? 0
  const sp = salePrice ?? 0
  return {
    id: existing?.id ?? newId('bk'),
    isbn,
    title,
    slug,
    authorId,
    translatorId,
    publisher: existing?.publisher ?? 'Kültür Kitap Yayınları',
    categoryIds,
    seriesId,
    seriesNo: num(b, 'seriesNo'),
    description: str(b, 'description', 8000),
    coverImage: str(b, 'coverImage', 500) || existing?.coverImage || '/covers/placeholder.svg',
    coverShape: b.coverShape === 'square' || b.coverShape === 'landscape' ? b.coverShape : 'portrait',
    listPrice: roundMoney(lp),
    salePrice: roundMoney(sp),
    discountRate: Math.round((1 - sp / lp) * 100),
    pageCount: Math.floor(pageCount ?? 0),
    publishDate,
    editionNo: Math.max(1, Math.floor(num(b, 'editionNo') ?? 1)),
    coverType,
    width: num(b, 'width') ?? 12.5,
    height: num(b, 'height') ?? 20.5,
    stock: Math.floor(stock ?? 0),
    salesCount: existing?.salesCount ?? 0,
    readingListCount: existing?.readingListCount ?? 0,
    viewCount: existing?.viewCount ?? 0,
    isNew: bool(b, 'isNew'),
    isReprint: bool(b, 'isReprint'),
    isRecommended: bool(b, 'isRecommended'),
    tags: existing?.tags ?? []
  }
}

export function createBook(req: Request, res: Response): void {
  const book = parseBook(bodyObj(req))
  saveBooks([...getBooks(), book])
  ok(res, book, 201)
}

export function updateBook(req: Request, res: Response): void {
  const books = getBooks()
  const idx = books.findIndex((b) => b.id === req.params.id)
  if (idx < 0) throw notFound('Kitap')
  const updated = parseBook(bodyObj(req), books[idx])
  books[idx] = updated
  saveBooks(books)
  ok(res, updated)
}

/** PATCH /api/admin/books/:id/stock-price — hızlı fiyat/stok güncelleme */
export function patchStockPrice(req: Request, res: Response): void {
  const books = getBooks()
  const book = books.find((b) => b.id === req.params.id)
  if (!book) throw notFound('Kitap')
  const b = bodyObj(req)
  const stock = num(b, 'stock')
  const salePrice = num(b, 'salePrice')
  const listPrice = num(b, 'listPrice')
  const errors: Record<string, string> = {}
  if (stock !== null && (stock < 0 || !Number.isInteger(stock))) errors.stock = 'Stok 0 veya pozitif tam sayı olmalıdır.'
  const lp = listPrice ?? book.listPrice
  const sp = salePrice ?? book.salePrice
  if (lp <= 0 || sp <= 0) errors.salePrice = 'Fiyatlar 0’dan büyük olmalıdır.'
  if (sp > lp) errors.salePrice = 'Satış fiyatı liste fiyatından büyük olamaz.'
  if (Object.keys(errors).length) throw badRequest('Geçersiz değerler.', errors)
  if (stock !== null) book.stock = stock
  book.listPrice = roundMoney(lp)
  book.salePrice = roundMoney(sp)
  book.discountRate = Math.round((1 - sp / lp) * 100)
  saveBooks(books)
  ok(res, book)
}

export function deleteBook(req: Request, res: Response): void {
  const books = getBooks()
  const book = books.find((b) => b.id === req.params.id)
  if (!book) throw notFound('Kitap')
  saveBooks(books.filter((b) => b.id !== book.id))
  const lists = getHomeLists()
  saveHomeLists({
    bestsellers: lists.bestsellers.filter((id) => id !== book.id),
    newBooks: lists.newBooks.filter((id) => id !== book.id),
    reprints: lists.reprints.filter((id) => id !== book.id),
    featured: lists.featured.filter((id) => id !== book.id)
  })
  ok(res, { id: book.id })
}

/** POST /api/admin/uploads — base64 kapak görseli yükleme (PNG/JPEG/WEBP/SVG, en fazla 2 MB) */
export function uploadImage(req: Request, res: Response): void {
  const b = bodyObj(req)
  const dataUrl = str(b, 'dataUrl', 3_000_000)
  const m = /^data:image\/(png|jpeg|webp|svg\+xml);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl)
  if (!m) throw badRequest('Yalnızca PNG, JPEG, WEBP veya SVG görsel yüklenebilir.')
  const ext = m[1] === 'jpeg' ? 'jpg' : m[1] === 'svg+xml' ? 'svg' : m[1]
  const buf = Buffer.from(m[2] ?? '', 'base64')
  if (buf.length > 2 * 1024 * 1024) throw badRequest('Görsel en fazla 2 MB olabilir.')
  if (ext === 'svg' && /<script|on\w+=/i.test(buf.toString('utf8'))) throw badRequest('Betik içeren SVG dosyaları kabul edilmez.')
  mkdirSync(config.uploadDir, { recursive: true })
  const name = `${newId('img')}.${ext}`
  writeFileSync(resolve(config.uploadDir, name), buf)
  ok(res, { url: `/api/uploads/${name}` }, 201)
}

// ---------------- Kategoriler ----------------
function parseCategory(b: Record<string, unknown>, existing?: Category): Category {
  const name = str(b, 'name', 80)
  const parentId = str(b, 'parentId', 60) || null
  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Kategori adı zorunludur.'
  const cats = getCategories()
  if (parentId) {
    const parent = cats.find((c) => c.id === parentId)
    if (!parent) errors.parentId = 'Üst kategori bulunamadı.'
    else if (parent.parentId) errors.parentId = 'Alt kategorinin altına kategori eklenemez (en fazla 2 seviye).'
    if (existing && parentId === existing.id) errors.parentId = 'Kategori kendisinin üst kategorisi olamaz.'
  }
  const parentSlug = parentId ? cats.find((c) => c.id === parentId)?.slug ?? '' : ''
  const slug = slugifyTr(str(b, 'slug', 120) || (parentId ? `${name}-${parentSlug}` : name))
  if (cats.some((c) => c.slug === slug && c.id !== existing?.id)) errors.slug = 'Bu bağlantı (slug) kullanımda.'
  if (Object.keys(errors).length) throw badRequest('Kategori bilgilerinde hatalı alanlar var.', errors)
  return {
    id: existing?.id ?? newId('cat'),
    name,
    slug,
    description: str(b, 'description', 1000),
    parentId,
    image: str(b, 'image', 500) || null,
    order: num(b, 'order') ?? existing?.order ?? cats.filter((c) => c.parentId === parentId).length + 1
  }
}

export function createCategory(req: Request, res: Response): void {
  const cat = parseCategory(bodyObj(req))
  saveCategories([...getCategories(), cat])
  ok(res, cat, 201)
}

export function updateCategory(req: Request, res: Response): void {
  const cats = getCategories()
  const idx = cats.findIndex((c) => c.id === req.params.id)
  if (idx < 0) throw notFound('Kategori')
  const updated = parseCategory(bodyObj(req), cats[idx])
  cats[idx] = updated
  saveCategories(cats)
  ok(res, updated)
}

export function deleteCategory(req: Request, res: Response): void {
  const cats = getCategories()
  const cat = cats.find((c) => c.id === req.params.id)
  if (!cat) throw notFound('Kategori')
  if (cats.some((c) => c.parentId === cat.id)) throw new ApiError(409, 'HAS_CHILDREN', 'Alt kategorisi olan kategori silinemez.')
  if (getBooks().some((b) => b.categoryIds.includes(cat.id))) throw new ApiError(409, 'HAS_BOOKS', 'Bu kategoride kitaplar var; önce kitapları başka kategoriye taşıyın.')
  saveCategories(cats.filter((c) => c.id !== cat.id))
  ok(res, { id: cat.id })
}

// ---------------- Yazarlar ----------------
function parseAuthor(b: Record<string, unknown>, existing?: Author): Author {
  const name = str(b, 'name', 120)
  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Yazar adı zorunludur.'
  const slug = slugifyTr(str(b, 'slug', 120) || name)
  if (getAuthors().some((a) => a.slug === slug && a.id !== existing?.id)) errors.slug = 'Bu bağlantı (slug) kullanımda.'
  const birth = num(b, 'birthYear')
  const death = num(b, 'deathYear')
  if (birth !== null && death !== null && death < birth) errors.deathYear = 'Ölüm yılı doğum yılından önce olamaz.'
  if (Object.keys(errors).length) throw badRequest('Yazar bilgilerinde hatalı alanlar var.', errors)
  return { id: existing?.id ?? newId('aut'), name, slug, biography: str(b, 'biography', 5000), image: str(b, 'image', 500) || null, birthYear: birth, deathYear: death }
}

export function adminAuthors(_req: Request, res: Response): void {
  const books = getBooks()
  ok(res, getAuthors().map((a) => ({ ...a, bookCount: books.filter((b) => b.authorId === a.id).length })).sort((a, b) => compareTr(a.name, b.name)))
}

export function createAuthor(req: Request, res: Response): void {
  const a = parseAuthor(bodyObj(req))
  saveAuthors([...getAuthors(), a])
  ok(res, a, 201)
}

export function updateAuthor(req: Request, res: Response): void {
  const list = getAuthors()
  const idx = list.findIndex((a) => a.id === req.params.id)
  if (idx < 0) throw notFound('Yazar')
  const updated = parseAuthor(bodyObj(req), list[idx])
  list[idx] = updated
  saveAuthors(list)
  ok(res, updated)
}

export function deleteAuthor(req: Request, res: Response): void {
  const list = getAuthors()
  const a = list.find((x) => x.id === req.params.id)
  if (!a) throw notFound('Yazar')
  if (getBooks().some((b) => b.authorId === a.id)) throw new ApiError(409, 'HAS_BOOKS', 'Bu yazara ait kitaplar var; önce kitapları silin veya başka yazara atayın.')
  saveAuthors(list.filter((x) => x.id !== a.id))
  ok(res, { id: a.id })
}

export const adminMeta = (_req: Request, res: Response): void =>
  ok(res, { series: getSeries(), translators: getTranslators(), categories: getCategories(), authors: getAuthors() })

// ---------------- Siparişler ve kullanıcılar ----------------
export async function adminOrders(req: Request, res: Response): Promise<void> {
  const status = qStr(req.query.status)
  let list = await (await getUserStore()).listOrders()
  if (status) list = list.filter((o) => o.status === status)
  const { items, pagination } = paginate(list, qNum(req.query.page, 1), qNum(req.query.limit, 20, 1, 100))
  okPage(res, items, pagination)
}

export async function adminOrder(req: Request, res: Response): Promise<void> {
  const order = await (await getUserStore()).getOrder(String(req.params.id))
  if (!order) throw notFound('Sipariş')
  ok(res, order)
}

export async function updateOrderStatus(req: Request, res: Response): Promise<void> {
  const status = str(bodyObj(req), 'status', 20) as OrderStatus
  if (!ORDER_STATUSES.includes(status)) throw badRequest('Geçersiz sipariş durumu.')
  const store = await getUserStore()
  const order = await store.getOrder(String(req.params.id))
  if (!order) throw notFound('Sipariş')
  if (order.status === status) {
    ok(res, order)
    return
  }
  // İptal edilen siparişin stokları iade edilir
  if (status === 'iptal' && order.status !== 'iptal') {
    const books = getBooks()
    order.items.forEach((i) => {
      const b = books.find((x) => x.id === i.bookId)
      if (b) b.stock += i.quantity
    })
    saveBooks(books)
  }
  const updated = { ...order, status, statusHistory: [...order.statusHistory, { status, at: new Date().toISOString() }] }
  await store.updateOrder(updated)
  ok(res, updated)
}

export async function adminUsers(_req: Request, res: Response): Promise<void> {
  const store = await getUserStore()
  const [users, orders] = await Promise.all([store.listUsers(), store.listOrders()])
  ok(res, users.map((u) => ({ ...u, orderCount: orders.filter((o) => o.userId === u.uid).length })))
}

export async function adminUser(req: Request, res: Response): Promise<void> {
  const store = await getUserStore()
  const uid = String(req.params.uid)
  const user = await store.getUser(uid)
  if (!user) throw notFound('Kullanıcı')
  const [orders, addresses, readingList] = await Promise.all([store.listOrdersByUser(uid), store.listAddresses(uid), store.getReadingList(uid)])
  ok(res, { user, orders, addresses, readingListCount: readingList.length })
}

// ---------------- İçerik yönetimi ----------------
export const getContent = (_req: Request, res: Response): void =>
  ok(res, { homeLists: getHomeLists(), recommendations: getRecommendations(), banners: getBanners(), campaigns: getCampaigns() })

function idList(v: unknown, field: string): string[] {
  if (!Array.isArray(v)) throw badRequest(`${field} bir liste olmalıdır.`)
  const ids = new Set(getBooks().map((b) => b.id))
  return [...new Set(v.filter((x): x is string => typeof x === 'string' && ids.has(x)))]
}

export function putHomeLists(req: Request, res: Response): void {
  const b = bodyObj(req)
  const lists: HomeLists = {
    bestsellers: idList(b.bestsellers, 'Çok satanlar'),
    newBooks: idList(b.newBooks, 'Yeni çıkanlar'),
    reprints: idList(b.reprints, 'Tekrar baskılar'),
    featured: idList(b.featured, 'Öne çıkanlar')
  }
  saveHomeLists(lists)
  ok(res, lists)
}

export function putRecommendations(req: Request, res: Response): void {
  const b = bodyObj(req)
  const picksRaw = Array.isArray(b.picks) ? b.picks : []
  const bookIds = new Set(getBooks().map((x) => x.id))
  const picks = picksRaw
    .map((p, i) => {
      const o = p && typeof p === 'object' ? (p as Record<string, unknown>) : {}
      const bookId = typeof o.bookId === 'string' ? o.bookId : ''
      if (!bookIds.has(bookId)) return null
      return {
        id: typeof o.id === 'string' && o.id ? o.id : newId('pick'),
        bookId,
        group: o.group === 'cocuk' ? ('cocuk' as const) : ('yetiskin' as const),
        rank: typeof o.rank === 'number' ? o.rank : i + 1,
        note: typeof o.note === 'string' ? o.note.slice(0, 600) : '',
        bookstore: typeof o.bookstore === 'string' ? o.bookstore.slice(0, 80) : ''
      }
    })
    .filter((p): p is NonNullable<typeof p> => p !== null)
  const r: BooksellerRecommendations = { month: str(b, 'month', 40), intro: str(b, 'intro', 1000), picks }
  saveRecommendations(r)
  ok(res, r)
}

export function putBanners(req: Request, res: Response): void {
  const raw = (req.body as { banners?: unknown } | undefined)?.banners
  if (!Array.isArray(raw)) throw badRequest('banners listesi gerekli.')
  const themes: Banner['theme'][] = ['navy', 'teal', 'orange', 'plum', 'forest', 'sand', 'sky', 'wine']
  const banners: Banner[] = raw.map((x, i) => {
    const o = x && typeof x === 'object' ? (x as Record<string, unknown>) : {}
    const title = str(o, 'title', 60)
    if (!title) throw badRequest(`${i + 1}. banner için başlık zorunludur.`)
    return {
      id: str(o, 'id', 40) || newId('bn'),
      title,
      subtitle: str(o, 'subtitle', 120),
      text: str(o, 'text', 300),
      link: str(o, 'link', 200).startsWith('/') ? str(o, 'link', 200) : '/',
      theme: themes.includes(o.theme as Banner['theme']) ? (o.theme as Banner['theme']) : 'navy',
      active: o.active !== false,
      order: i + 1
    }
  })
  saveBanners(banners)
  ok(res, banners)
}

export function putCampaigns(req: Request, res: Response): void {
  const raw = (req.body as { campaigns?: unknown } | undefined)?.campaigns
  if (!Array.isArray(raw)) throw badRequest('campaigns listesi gerekli.')
  const themes: Campaign['theme'][] = ['mint', 'peach', 'ice', 'rose']
  const campaigns: Campaign[] = raw.map((x, i) => {
    const o = x && typeof x === 'object' ? (x as Record<string, unknown>) : {}
    const title = str(o, 'title', 60)
    if (!title) throw badRequest(`${i + 1}. kampanya için başlık zorunludur.`)
    return {
      id: str(o, 'id', 40) || newId('cp'),
      title,
      highlight: str(o, 'highlight', 40),
      text: str(o, 'text', 200),
      buttonText: str(o, 'buttonText', 30) || 'Keşfet',
      link: str(o, 'link', 200).startsWith('/') ? str(o, 'link', 200) : '/',
      theme: themes.includes(o.theme as Campaign['theme']) ? (o.theme as Campaign['theme']) : themes[i % 4]!,
      active: o.active !== false
    }
  })
  saveCampaigns(campaigns)
  ok(res, campaigns)
}

function parsePost(b: Record<string, unknown>, existing?: BlogPost): BlogPost {
  const title = str(b, 'title', 200)
  const errors: Record<string, string> = {}
  if (title.length < 5) errors.title = 'Başlık en az 5 karakter olmalıdır.'
  const contentText = str(b, 'content', 20000)
  const content = contentText.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
  if (!content.length) errors.content = 'İçerik zorunludur.'
  const slug = slugifyTr(str(b, 'slug', 200) || title)
  if (getBlog().some((p) => p.slug === slug && p.id !== existing?.id)) errors.slug = 'Bu bağlantı (slug) kullanımda.'
  const publishedAt = str(b, 'publishedAt', 10) || new Date().toISOString().slice(0, 10)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(publishedAt)) errors.publishedAt = 'Tarih YYYY-AA-GG biçiminde olmalıdır.'
  if (Object.keys(errors).length) throw badRequest('Blog yazısında hatalı alanlar var.', errors)
  return {
    id: existing?.id ?? newId('blog'),
    title,
    slug,
    excerpt: str(b, 'excerpt', 400) || (content[0] ?? '').slice(0, 160),
    content,
    image: str(b, 'image', 500) || existing?.image || '/blog/varsayilan.svg',
    publishedAt,
    relatedBookIds: Array.isArray(b.relatedBookIds) ? idList(b.relatedBookIds, 'İlgili kitaplar') : existing?.relatedBookIds ?? []
  }
}

export function createPost(req: Request, res: Response): void {
  const p = parsePost(bodyObj(req))
  saveBlog([p, ...getBlog()])
  ok(res, p, 201)
}

export function updatePost(req: Request, res: Response): void {
  const list = getBlog()
  const idx = list.findIndex((p) => p.id === req.params.id)
  if (idx < 0) throw notFound('Blog yazısı')
  const updated = parsePost(bodyObj(req), list[idx])
  list[idx] = updated
  saveBlog(list)
  ok(res, updated)
}

export function deletePost(req: Request, res: Response): void {
  const list = getBlog()
  if (!list.some((p) => p.id === req.params.id)) throw notFound('Blog yazısı')
  saveBlog(list.filter((p) => p.id !== req.params.id))
  ok(res, { id: req.params.id })
}
