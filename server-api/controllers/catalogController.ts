import type { Request, Response } from 'express'
import type { BestsellerPeriod, FilterOptions } from '../../types'
import { badRequest, notFound, ok, okPage, paginate, qBool, qNum, qStr } from '../lib/http'
import {
  authorsWithCounts, categoryTree, categoryWithDescendants, filterBooks, findBookBySlug, getAuthors, getBanners, getBlog, getBooks,
  getCampaigns, getCatalogs, getCategories, getHomeLists, getRecommendations, getSeries, getTranslators, isSortOption,
  seriesWithCounts, sortBooks, toDetail, toSummaries, toSummary,
  authorHighlights, isNewBookGroup, NEW_BOOK_GROUPS, NEW_BOOK_GROUP_TITLES, newBooksByGroup
} from '../services/catalogService'
import { getBestsellerIds, isPeriod } from '../services/salesService'

function filtersFromQuery(req: Request): FilterOptions {
  const sort = qStr(req.query.sort)
  const tag = qStr(req.query.tag)
  const minPrice = qStr(req.query.minPrice)
  const maxPrice = qStr(req.query.maxPrice)
  return {
    category: qStr(req.query.category) || undefined,
    author: qStr(req.query.author) || undefined,
    series: qStr(req.query.series) || undefined,
    translator: qStr(req.query.translator) || undefined,
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    inStockOnly: qBool(req.query.inStock),
    showOutOfStock: req.query.showOutOfStock === undefined ? true : qBool(req.query.showOutOfStock),
    tag: tag === 'new' || tag === 'reprint' || tag === 'recommended' ? tag : undefined,
    sort: isSortOption(sort) ? sort : 'featured'
  }
}

/** GET /api/books — arama, filtreleme, sıralama ve sayfalama */
export function listBooks(req: Request, res: Response): void {
  const opts = filtersFromQuery(req)
  let books = filterBooks(opts)
  const q = qStr(req.query.q)
  if (q) {
    const n = q.toLocaleLowerCase('tr-TR')
    books = books.filter((b) => b.title.toLocaleLowerCase('tr-TR').includes(n))
  }
  const { items, pagination } = paginate(books, qNum(req.query.page, 1), qNum(req.query.limit, 20, 1, 100))
  okPage(res, toSummaries(items), pagination)
}

/** POST /api/books/batch — kimlik listesine göre kart özetleri (sepet, okuma listesi) */
export function booksBatch(req: Request, res: Response): void {
  const body = (req.body ?? {}) as { ids?: unknown; slugs?: unknown }
  const ids = Array.isArray(body.ids) ? body.ids : null
  const slugs = Array.isArray(body.slugs) ? body.slugs : null
  if (!ids && !slugs) throw badRequest('ids veya slugs dizisi gerekli.')
  const set = new Set((ids ?? slugs ?? []).filter((x): x is string => typeof x === 'string').slice(0, 200))
  ok(res, toSummaries(getBooks().filter((b) => (ids ? set.has(b.id) : set.has(b.slug)))))
}

/** GET /api/books/:slug */
export function getBook(req: Request, res: Response): void {
  const book = findBookBySlug(String(req.params.slug))
  if (!book) throw notFound('Kitap')
  ok(res, toDetail(book))
}

/** GET /api/books/:slug/related — aynı yazar, aynı dizi, kategorinin çok satanları */
export function relatedBooks(req: Request, res: Response): void {
  const book = findBookBySlug(String(req.params.slug))
  if (!book) throw notFound('Kitap')
  const books = getBooks()
  const sameAuthor = books.filter((b) => b.authorId === book.authorId && b.id !== book.id)
  const sameSeries = book.seriesId ? sortBooks(books.filter((b) => b.seriesId === book.seriesId && b.id !== book.id), 'bestseller').slice(0, 15) : []
  const mainCategoryId = book.categoryIds[0]
  const mainCategory = getCategories().find((c) => c.id === mainCategoryId) ?? null
  const ids = mainCategoryId ? categoryWithDescendants(mainCategoryId) : new Set<string>()
  const categoryBest = sortBooks(books.filter((b) => b.categoryIds.some((id) => ids.has(id))), 'bestseller').slice(0, 15)
  ok(res, {
    category: mainCategory ? { name: mainCategory.name, slug: mainCategory.slug } : null,
    categoryBestsellers: toSummaries(categoryBest),
    sameAuthor: toSummaries(sameAuthor),
    sameSeries: toSummaries(sameSeries)
  })
}

export function listCategories(_req: Request, res: Response): void {
  ok(res, categoryTree())
}

/** GET /api/categories/:slug — kategori, üst kategori ve alt kategoriler */
export function getCategory(req: Request, res: Response): void {
  const tree = categoryTree()
  const all = tree.flatMap((n) => [n, ...n.children])
  const node = all.find((c) => c.slug === req.params.slug)
  if (!node) throw notFound('Kategori')
  const parent = node.parentId ? all.find((c) => c.id === node.parentId) ?? null : null
  ok(res, { category: node, parent: parent ? { id: parent.id, name: parent.name, slug: parent.slug, children: parent.children } : null })
}

/** GET /api/categories/:slug/featured — kategorinin öne çıkan kitapları */
export function categoryFeatured(req: Request, res: Response): void {
  const cat = getCategories().find((c) => c.slug === req.params.slug)
  if (!cat) throw notFound('Kategori')
  const ids = categoryWithDescendants(cat.id)
  const books = getBooks().filter((b) => b.categoryIds.some((id) => ids.has(id)) && b.stock > 0)
  ok(res, toSummaries(sortBooks(books, 'bestseller').slice(0, 9)))
}

export function listAuthors(req: Request, res: Response): void {
  const letter = qStr(req.query.letter).toLocaleUpperCase('tr-TR')
  const q = qStr(req.query.q).toLocaleLowerCase('tr-TR')
  let list = authorsWithCounts().filter((a) => a.bookCount > 0)
  if (letter) list = list.filter((a) => a.name.toLocaleUpperCase('tr-TR').startsWith(letter))
  if (q) list = list.filter((a) => a.name.toLocaleLowerCase('tr-TR').includes(q))
  ok(res, list)
}

/** GET /api/authors/highlights — Yazarlar sayfasındaki öne çıkan etiketler ve yazar şeritleri */
export function authorsHighlights(_req: Request, res: Response): void {
  ok(res, authorHighlights())
}

/** GET /api/authors/:slug — yazar veya çevirmen sayfası (referansta ikisi de /yazarlar altında) */
export function getAuthor(req: Request, res: Response): void {
  const slug = String(req.params.slug)
  const author = getAuthors().find((a) => a.slug === slug)
  const books = getBooks()
  if (author) {
    const list = sortBooks(books.filter((b) => b.authorId === author.id), 'date-desc')
    ok(res, { kind: 'author', person: author, books: toSummaries(list), bookCount: list.length })
    return
  }
  const translator = getTranslators().find((t) => t.slug === slug)
  if (translator) {
    const list = sortBooks(books.filter((b) => b.translatorId === translator.id), 'date-desc')
    ok(res, { kind: 'translator', person: { ...translator, image: null, birthYear: null, deathYear: null }, books: toSummaries(list), bookCount: list.length })
    return
  }
  throw notFound('Yazar')
}

export function listTranslators(_req: Request, res: Response): void {
  const books = getBooks()
  ok(res, getTranslators().map((t) => ({ ...t, bookCount: books.filter((b) => b.translatorId === t.id).length })))
}

export function listSeries(_req: Request, res: Response): void {
  ok(res, seriesWithCounts())
}

export function getSeriesDetail(req: Request, res: Response): void {
  const s = getSeries().find((x) => x.slug === req.params.slug)
  if (!s) throw notFound('Kitap dizisi')
  const sort = qStr(req.query.sort)
  const books = getBooks().filter((b) => b.seriesId === s.id)
  const sorted = isSortOption(sort) && sort !== 'featured' ? sortBooks(books, sort) : [...books].sort((a, b) => (a.seriesNo ?? 0) - (b.seriesNo ?? 0))
  const { items, pagination } = paginate(sorted, qNum(req.query.page, 1), qNum(req.query.limit, 20, 1, 100))
  ok(res, { series: { ...s, bookCount: books.length }, books: toSummaries(items), pagination })
}

/** GET /api/best-sellers?period=haftalik&category=slug */
export function bestSellers(req: Request, res: Response): void {
  const p = qStr(req.query.period) || 'aylik'
  if (!isPeriod(p)) throw badRequest('Geçersiz dönem. (gunluk, haftalik, aylik, yillik, tumu)')
  const period: BestsellerPeriod = p
  const categorySlug = qStr(req.query.category)
  let allowed: Set<string> | undefined
  if (categorySlug) {
    const cat = getCategories().find((c) => c.slug === categorySlug)
    if (!cat) throw notFound('Kategori')
    const ids = categoryWithDescendants(cat.id)
    allowed = new Set(getBooks().filter((b) => b.categoryIds.some((id) => ids.has(id))).map((b) => b.id))
  }
  const limit = qNum(req.query.limit, 50, 1, 100)
  const ids = getBestsellerIds(period, allowed, limit)
  const books = getBooks()
  const best = new Set(getBestsellerIds('aylik', undefined, 20))
  ok(res, ids.map((id) => books.find((b) => b.id === id)).filter((b): b is NonNullable<typeof b> => Boolean(b)).map((b) => toSummary(b, best)))
}

function listByTag(tag: 'new' | 'reprint', req: Request, res: Response): void {
  const sort = qStr(req.query.sort)
  const group = qStr(req.query.group)
  if (tag === 'new' && group) {
    if (!isNewBookGroup(group)) throw badRequest('Geçersiz grup')
    const list = isSortOption(sort) ? sortBooks(newBooksByGroup(group), sort) : newBooksByGroup(group)
    const { items, pagination } = paginate(list, qNum(req.query.page, 1), qNum(req.query.limit, 20, 1, 100))
    okPage(res, toSummaries(items), pagination)
    return
  }
  const books = filterBooks({ tag, sort: isSortOption(sort) ? sort : tag === 'new' ? 'date-desc' : 'bestseller', category: qStr(req.query.category) || undefined })
  const { items, pagination } = paginate(books, qNum(req.query.page, 1), qNum(req.query.limit, 20, 1, 100))
  okPage(res, toSummaries(items), pagination)
}

export const newBooks = (req: Request, res: Response): void => listByTag('new', req, res)

/** GET /api/new-books/sections — "Yeni Çıkanlar" sayfasındaki raf bölümleri (her grupta en fazla 15 kitap) */
export function newBookSections(_req: Request, res: Response): void {
  ok(res, NEW_BOOK_GROUPS.map((key) => {
    const list = newBooksByGroup(key)
    return { key, title: NEW_BOOK_GROUP_TITLES[key], total: list.length, books: toSummaries(list.slice(0, 15)) }
  }).filter((s) => s.total > 0))
}
export const reprints = (req: Request, res: Response): void => listByTag('reprint', req, res)

/** GET /api/recommendations — Kitapçılarımız Öneriyor */
export function recommendations(_req: Request, res: Response): void {
  const r = getRecommendations()
  const books = getBooks()
  const best = new Set(getBestsellerIds('aylik', undefined, 20))
  ok(res, {
    month: r.month,
    intro: r.intro,
    picks: r.picks
      .map((p) => {
        const b = books.find((x) => x.id === p.bookId)
        return b ? { ...p, book: toSummary(b, best), excerpt: b.description.split('\n')[0] ?? '' } : null
      })
      .filter(Boolean)
  })
}

/** GET /api/reading-list-favorites — okuma listelerine en çok eklenen kitaplar */
export function readingListFavorites(req: Request, res: Response): void {
  const limit = qNum(req.query.limit, 50, 1, 100)
  const list = [...getBooks()].sort((a, b) => b.readingListCount - a.readingListCount).slice(0, limit)
  ok(res, list.map((b) => ({ ...toSummary(b), readingListCount: b.readingListCount })))
}

/** GET /api/home — ana sayfa verisi tek istekte */
export function home(_req: Request, res: Response): void {
  const lists = getHomeLists()
  const books = getBooks()
  const pick = (ids: string[]): ReturnType<typeof toSummaries> =>
    toSummaries(ids.map((id) => books.find((b) => b.id === id)).filter((b): b is NonNullable<typeof b> => Boolean(b)))
  const r = getRecommendations()
  ok(res, {
    banners: getBanners().filter((b) => b.active).sort((a, b) => a.order - b.order),
    campaigns: getCampaigns().filter((c) => c.active),
    bestsellers: pick(lists.bestsellers),
    newBooks: pick(lists.newBooks),
    reprints: pick(lists.reprints),
    featured: lists.featured
      .map((id) => books.find((b) => b.id === id))
      .filter((b): b is NonNullable<typeof b> => Boolean(b))
      .map((b) => ({ ...toSummary(b), excerpt: b.description.split('\n')[0] ?? '' })),
    blog: [...getBlog()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3),
    booksellerIntro: r.intro
  })
}

export function listBlog(req: Request, res: Response): void {
  const posts = [...getBlog()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  const { items, pagination } = paginate(posts, qNum(req.query.page, 1), qNum(req.query.limit, 10, 1, 50))
  okPage(res, items, pagination)
}

export function getBlogPost(req: Request, res: Response): void {
  const posts = [...getBlog()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  const post = posts.find((p) => p.slug === req.params.slug)
  if (!post) throw notFound('Blog yazısı')
  const books = getBooks()
  ok(res, {
    post,
    relatedPosts: posts.filter((p) => p.id !== post.id).slice(0, 3),
    relatedBooks: toSummaries(post.relatedBookIds.map((id) => books.find((b) => b.id === id)).filter((b): b is NonNullable<typeof b> => Boolean(b)))
  })
}

export const listCatalogs = (_req: Request, res: Response): void => ok(res, getCatalogs())
export const listBanners = (_req: Request, res: Response): void => ok(res, getBanners().filter((b) => b.active))
export const listCampaigns = (_req: Request, res: Response): void => ok(res, getCampaigns().filter((c) => c.active))
