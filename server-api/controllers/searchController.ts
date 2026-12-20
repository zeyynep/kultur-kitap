import type { Request, Response } from 'express'
import type { SearchResult, SearchSuggestion, SearchType } from '../../types'
import { badRequest, ok, paginate, qNum, qStr } from '../lib/http'
import { isSortOption, toSummaries } from '../services/catalogService'
import { isSearchType, searchBooks, suggestAuthors } from '../services/searchService'

/** GET /api/search?q=martin+eden&type=title&sort=price-asc&page=1 */
export function search(req: Request, res: Response): void {
  const q = qStr(req.query.q).slice(0, 100)
  const t = qStr(req.query.type) || 'all'
  if (!isSearchType(t)) throw badRequest('Geçersiz arama türü.')
  const type: SearchType = t
  const sort = qStr(req.query.sort)
  const books = q ? searchBooks(q, type, isSortOption(sort) ? sort : undefined) : []
  const { items, pagination } = paginate(books, qNum(req.query.page, 1), qNum(req.query.limit, 20, 1, 100))
  const result: SearchResult = { query: q, type, books: toSummaries(items), pagination }
  ok(res, result)
}

/** GET /api/search/suggestions?q=suc — anlık arama önerileri */
export function suggestions(req: Request, res: Response): void {
  const q = qStr(req.query.q).slice(0, 100)
  const t = qStr(req.query.type) || 'all'
  const type: SearchType = isSearchType(t) ? t : 'all'
  if (q.length < 2) {
    ok(res, { books: [], authors: [], total: 0 } satisfies SearchSuggestion)
    return
  }
  const books = searchBooks(q, type)
  const result: SearchSuggestion = {
    books: toSummaries(books.slice(0, 6)),
    authors: type === 'all' || type === 'author' ? suggestAuthors(q) : [],
    total: books.length
  }
  ok(res, result)
}
