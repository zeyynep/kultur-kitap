import type { Book, SearchType, SortOption } from '../../types'
import { matchScore, normalizeTr } from '../../utils/text'
import { getAuthors, getBooks, getCategories, getSeries, getTranslators, sortBooks } from './catalogService'

export const SEARCH_TYPES: SearchType[] = ['all', 'title', 'author', 'isbn', 'keyword', 'series', 'category', 'translator']

export function isSearchType(v: string): v is SearchType {
  return (SEARCH_TYPES as string[]).includes(v)
}

interface Scored {
  book: Book
  score: number
}

/**
 * Kitap araması. Türkçe karakter ve büyük/küçük harf duyarsızdır ("suc ve ceza" → "Suç ve Ceza").
 * Sıralama verilmezse alaka puanına göre sıralanır.
 */
export function searchBooks(query: string, type: SearchType = 'all', sort?: SortOption): Book[] {
  const q = normalizeTr(query)
  if (!q) return []
  const authors = getAuthors()
  const translators = getTranslators()
  const series = getSeries()
  const categories = getCategories()
  const isbnQuery = query.replace(/[^0-9xX]/g, '')

  const scored: Scored[] = []
  for (const book of getBooks()) {
    const author = authors.find((a) => a.id === book.authorId)?.name ?? ''
    const translator = translators.find((t) => t.id === book.translatorId)?.name ?? ''
    const seriesName = series.find((s) => s.id === book.seriesId)?.name ?? ''
    const categoryNames = book.categoryIds.map((id) => categories.find((c) => c.id === id)?.name ?? '').join(' ')
    const scores: number[] = []
    const want = (t: SearchType): boolean => type === 'all' || type === t
    if (want('title')) scores.push(matchScore(book.title, q) * 1.2)
    if (want('author')) scores.push(matchScore(author, q))
    if (want('isbn') && isbnQuery.length >= 3) scores.push(book.isbn.includes(isbnQuery) ? (book.isbn === isbnQuery ? 120 : 70) : 0)
    if (want('series')) scores.push(matchScore(seriesName, q) * 0.8)
    if (want('category')) scores.push(matchScore(categoryNames, q) * 0.6)
    if (want('translator')) scores.push(matchScore(translator, q) * 0.8)
    if (type === 'keyword' || type === 'all') {
      const haystack = normalizeTr(`${book.title} ${author} ${book.description}`)
      const words = q.split(' ').filter((w) => w.length > 1)
      const hits = words.filter((w) => haystack.includes(w)).length
      scores.push(words.length && hits === words.length ? 25 + hits : 0)
    }
    const best = Math.max(0, ...scores)
    if (best > 0) scored.push({ book, score: best + Math.min(book.salesCount / 1000, 5) })
  }
  scored.sort((a, b) => b.score - a.score)
  const books = scored.map((s) => s.book)
  return sort && sort !== 'featured' ? sortBooks(books, sort) : books
}

export function suggestAuthors(query: string, limit = 3): { name: string; slug: string }[] {
  const q = normalizeTr(query)
  if (!q) return []
  return getAuthors()
    .map((a) => ({ a, s: matchScore(a.name, q) }))
    .filter((x) => x.s > 0)
    .sort((x, y) => y.s - x.s)
    .slice(0, limit)
    .map(({ a }) => ({ name: a.name, slug: a.slug }))
}
