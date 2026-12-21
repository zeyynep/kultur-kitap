import type {
  Author, AuthorWithCount, Banner, BlogPost, Book, BookDetail, BookSeries, BookSeriesWithCount, BookSummary,
  BooksellerRecommendations, Campaign, Catalog, Category, CategoryNode, FilterOptions, HomeLists, SortOption, Translator
} from '../../types'
import { compareTr } from '../../utils/text'
import { ensureRuntime, readJson, writeJson } from '../lib/jsonStore'
import { getBestsellerIds } from './salesService'

/** Katalog dosyaları */
export const FILES = {
  books: 'books.json',
  categories: 'categories.json',
  authors: 'authors.json',
  translators: 'translators.json',
  series: 'series.json',
  blog: 'blog.json',
  banners: 'banners.json',
  campaigns: 'campaigns.json',
  catalogs: 'catalogs.json',
  homeLists: 'home-lists.json',
  recommendations: 'recommendations.json'
} as const

export function initCatalog(): void {
  Object.values(FILES).forEach((f) => ensureRuntime(f))
}

export const getBooks = (): Book[] => readJson<Book[]>(FILES.books, [])
export const saveBooks = (books: Book[]): void => writeJson(FILES.books, books)
export const getCategories = (): Category[] => readJson<Category[]>(FILES.categories, [])
export const saveCategories = (c: Category[]): void => writeJson(FILES.categories, c)
export const getAuthors = (): Author[] => readJson<Author[]>(FILES.authors, [])
export const saveAuthors = (a: Author[]): void => writeJson(FILES.authors, a)
export const getTranslators = (): Translator[] => readJson<Translator[]>(FILES.translators, [])
export const getSeries = (): BookSeries[] => readJson<BookSeries[]>(FILES.series, [])
export const getBlog = (): BlogPost[] => readJson<BlogPost[]>(FILES.blog, [])
export const saveBlog = (b: BlogPost[]): void => writeJson(FILES.blog, b)
export const getBanners = (): Banner[] => readJson<Banner[]>(FILES.banners, [])
export const saveBanners = (b: Banner[]): void => writeJson(FILES.banners, b)
export const getCampaigns = (): Campaign[] => readJson<Campaign[]>(FILES.campaigns, [])
export const saveCampaigns = (c: Campaign[]): void => writeJson(FILES.campaigns, c)
export const getCatalogs = (): Catalog[] => readJson<Catalog[]>(FILES.catalogs, [])
export const getHomeLists = (): HomeLists => readJson<HomeLists>(FILES.homeLists, { bestsellers: [], newBooks: [], reprints: [], featured: [] })
export const saveHomeLists = (h: HomeLists): void => writeJson(FILES.homeLists, h)
export const getRecommendations = (): BooksellerRecommendations =>
  readJson<BooksellerRecommendations>(FILES.recommendations, { month: '', intro: '', picks: [] })
export const saveRecommendations = (r: BooksellerRecommendations): void => writeJson(FILES.recommendations, r)

export const findBookBySlug = (slug: string): Book | undefined => getBooks().find((b) => b.slug === slug)
export const findBookById = (id: string): Book | undefined => getBooks().find((b) => b.id === id)

/** Kitabı kart gösterimi için özetler (yazar ve dizi ilişkileri çözülür) */
export function toSummary(book: Book, bestsellerSet?: Set<string>): BookSummary {
  const author = getAuthors().find((a) => a.id === book.authorId)
  const s = book.seriesId ? getSeries().find((x) => x.id === book.seriesId) : undefined
  const best = bestsellerSet ?? new Set(getBestsellerIds('aylik', undefined, 20))
  return {
    id: book.id,
    slug: book.slug,
    title: book.title,
    coverImage: book.coverImage,
    coverShape: book.coverShape,
    listPrice: book.listPrice,
    salePrice: book.salePrice,
    discountRate: book.discountRate,
    stock: book.stock,
    coverType: book.coverType,
    isNew: book.isNew,
    isReprint: book.isReprint,
    isBestseller: best.has(book.id),
    author: author ? { name: author.name, slug: author.slug } : null,
    series: s ? { name: s.name, slug: s.slug, no: book.seriesNo } : null
  }
}

export function toSummaries(books: Book[]): BookSummary[] {
  const best = new Set(getBestsellerIds('aylik', undefined, 20))
  return books.map((b) => toSummary(b, best))
}

export function toDetail(book: Book): BookDetail {
  const cats = getCategories()
  return {
    ...book,
    author: getAuthors().find((a) => a.id === book.authorId) ?? null,
    translator: book.translatorId ? getTranslators().find((t) => t.id === book.translatorId) ?? null : null,
    categories: book.categoryIds
      .map((id) => cats.find((c) => c.id === id))
      .filter((c): c is Category => Boolean(c))
      .map((c) => ({ id: c.id, name: c.name, slug: c.slug, parentId: c.parentId })),
    series: book.seriesId ? getSeries().find((s) => s.id === book.seriesId) ?? null : null
  }
}

/** Kategori kimliği ve tüm alt kategorilerinin kimlikleri */
export function categoryWithDescendants(categoryId: string): Set<string> {
  const cats = getCategories()
  const ids = new Set([categoryId])
  let added = true
  while (added) {
    added = false
    for (const c of cats) {
      if (c.parentId && ids.has(c.parentId) && !ids.has(c.id)) {
        ids.add(c.id)
        added = true
      }
    }
  }
  return ids
}

export function categoryTree(): CategoryNode[] {
  const cats = getCategories()
  const books = getBooks()
  const build = (parentId: string | null, parentSlug: string | null): CategoryNode[] =>
    cats
      .filter((c) => c.parentId === parentId)
      .sort((a, b) => (parentId === null ? compareTr(a.name, b.name) : a.order - b.order))
      .map((c) => {
        const ids = categoryWithDescendants(c.id)
        return {
          ...c,
          parentSlug,
          bookCount: books.filter((b) => b.categoryIds.some((id) => ids.has(id))).length,
          children: build(c.id, c.slug)
        }
      })
  return build(null, null)
}

const sorters: Record<SortOption, (a: Book, b: Book) => number> = {
  featured: (a, b) => Number(b.isNew) - Number(a.isNew) || b.salesCount - a.salesCount,
  'name-asc': (a, b) => compareTr(a.title, b.title),
  'name-desc': (a, b) => compareTr(b.title, a.title),
  'price-asc': (a, b) => a.salePrice - b.salePrice,
  'price-desc': (a, b) => b.salePrice - a.salePrice,
  'date-desc': (a, b) => b.publishDate.localeCompare(a.publishDate),
  'date-asc': (a, b) => a.publishDate.localeCompare(b.publishDate),
  bestseller: (a, b) => b.salesCount - a.salesCount
}

export const SORT_OPTIONS = Object.keys(sorters) as SortOption[]

export function isSortOption(v: string): v is SortOption {
  return (SORT_OPTIONS as string[]).includes(v)
}

export function sortBooks(books: Book[], sort: SortOption = 'featured'): Book[] {
  return [...books].sort(sorters[sort])
}

/** Kitap listesini filtre seçeneklerine göre süzer (sayfalama hariç) */
export function filterBooks(opts: FilterOptions, source: Book[] = getBooks()): Book[] {
  let list = source
  if (opts.category) {
    const cat = getCategories().find((c) => c.slug === opts.category)
    if (!cat) return []
    const ids = categoryWithDescendants(cat.id)
    list = list.filter((b) => b.categoryIds.some((id) => ids.has(id)))
  }
  if (opts.author) {
    const a = getAuthors().find((x) => x.slug === opts.author)
    list = a ? list.filter((b) => b.authorId === a.id) : []
  }
  if (opts.translator) {
    const t = getTranslators().find((x) => x.slug === opts.translator)
    list = t ? list.filter((b) => b.translatorId === t.id) : []
  }
  if (opts.series) {
    const s = getSeries().find((x) => x.slug === opts.series)
    list = s ? list.filter((b) => b.seriesId === s.id) : []
  }
  if (typeof opts.minPrice === 'number') list = list.filter((b) => b.salePrice >= (opts.minPrice ?? 0))
  if (typeof opts.maxPrice === 'number') list = list.filter((b) => b.salePrice <= (opts.maxPrice ?? Infinity))
  if (opts.inStockOnly || opts.showOutOfStock === false) list = list.filter((b) => b.stock > 0)
  if (opts.tag === 'new') list = list.filter((b) => b.isNew)
  if (opts.tag === 'reprint') list = list.filter((b) => b.isReprint)
  if (opts.tag === 'recommended') list = list.filter((b) => b.isRecommended)
  return sortBooks(list, opts.sort ?? 'featured')
}

export function authorsWithCounts(): AuthorWithCount[] {
  const books = getBooks()
  return getAuthors()
    .map((a) => ({ ...a, bookCount: books.filter((b) => b.authorId === a.id).length }))
    .sort((a, b) => compareTr(a.name, b.name))
}

export function seriesWithCounts(): BookSeriesWithCount[] {
  const books = getBooks()
  return getSeries().map((s) => ({ ...s, bookCount: books.filter((b) => b.seriesId === s.id).length }))
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

/* ---------- Yeni çıkanlar grupları (referanstaki "Yeni Çıkan Kurgu / Çocuk / Kurgu Dışı / Bu Ayın / Bu Yılın" bölümleri) ---------- */

export const NEW_BOOK_GROUPS = ['kurgu', 'cocuk', 'kurgu-disi', 'bu-ay', 'bu-yil'] as const
export type NewBookGroup = (typeof NEW_BOOK_GROUPS)[number]

export const NEW_BOOK_GROUP_TITLES: Record<NewBookGroup, string> = {
  kurgu: 'Yeni Çıkan Kurgu Kitapları',
  cocuk: 'Yeni Çıkan Çocuk Kitapları',
  'kurgu-disi': 'Yeni Çıkan Kurgu Dışı Kitapları',
  'bu-ay': 'Bu Ayın Yeni Çıkan Kitapları',
  'bu-yil': 'Bu Yılın Yeni Çıkan Kitapları'
}

export function isNewBookGroup(v: string): v is NewBookGroup {
  return (NEW_BOOK_GROUPS as readonly string[]).includes(v)
}

const CHILD_ROOTS = ['cat-cocuk-okul-cagi', 'cat-cocuk-okul-oncesi', 'cat-cocuk-resimli-kitaplar', 'cat-is-cocuk-klasikleri', 'cat-cocuk-setleri']
const FICTION_PATTERN = /roman|oyku|hikaye|siir|tiyatro|edebiyat|cagdas-dunya/

/**
 * Bir grubun kitapları (yayın tarihine göre yeniden eskiye).
 * Kurgu / çocuk / kurgu dışı: son 24 ayda çıkanlar; "bu ay": yönetimin "yeni" işaretlediği kitaplar; "bu yıl": içinde bulunulan yılda çıkanlar.
 */
export function newBooksByGroup(group: NewBookGroup, now: Date = new Date()): Book[] {
  const books = getBooks()
  const childIds = new Set<string>()
  for (const root of CHILD_ROOTS) for (const id of categoryWithDescendants(root)) childIds.add(id)
  const isChild = (b: Book) => b.categoryIds.some((id) => childIds.has(id))
  const isFiction = (b: Book) => !isChild(b) && b.categoryIds.some((id) => FICTION_PATTERN.test(id))
  const yearAgo = new Date(now.getTime() - 2 * 365 * 86_400_000).toISOString().slice(0, 10)
  const recent = (b: Book) => b.publishDate >= yearAgo
  let list: Book[]
  switch (group) {
    case 'kurgu': list = books.filter((b) => recent(b) && isFiction(b)); break
    case 'cocuk': list = books.filter((b) => recent(b) && isChild(b)); break
    case 'kurgu-disi': list = books.filter((b) => recent(b) && !isChild(b) && !isFiction(b)); break
    case 'bu-ay': list = books.filter((b) => b.isNew); break
    case 'bu-yil': list = books.filter((b) => b.publishDate.startsWith(String(now.getFullYear()))); break
  }
  return sortBooks(list, 'date-desc')
}

/* ---------- Yazarlar sayfası öne çıkan listeleri ---------- */

export interface AuthorHighlights {
  featured: AuthorWithCount[]
  children: AuthorWithCount[]
  popular: AuthorWithCount[]
  classics: AuthorWithCount[]
}

/**
 * Referanstaki "Öne Çıkan Yazarlarımız" etiketleri ve üç yazar şeridi için listeler:
 * çocuk kitabı yazarları, en çok satan yazarlar (toplam satış) ve 1950'den önce ölmüş klasik yazarlar.
 */
export function authorHighlights(): AuthorHighlights {
  const books = getBooks()
  const authors = authorsWithCounts().filter((a) => a.bookCount > 0)
  const childIds = new Set<string>()
  for (const root of CHILD_ROOTS) for (const id of categoryWithDescendants(root)) childIds.add(id)
  const sales = new Map<string, number>()
  const childAuthors = new Set<string>()
  for (const b of books) {
    sales.set(b.authorId, (sales.get(b.authorId) ?? 0) + b.salesCount)
    if (b.categoryIds.some((id) => childIds.has(id))) childAuthors.add(b.authorId)
  }
  const bySales = [...authors].sort((a, b) => (sales.get(b.id) ?? 0) - (sales.get(a.id) ?? 0))
  return {
    featured: bySales.slice(0, 11),
    children: bySales.filter((a) => childAuthors.has(a.id)).slice(0, 10),
    popular: bySales.filter((a) => !childAuthors.has(a.id)).slice(0, 10),
    classics: [...authors].filter((a) => typeof a.deathYear === 'number' && a.deathYear < 1950).sort((a, b) => b.bookCount - a.bookCount).slice(0, 10)
  }
}
