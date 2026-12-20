import type { NextFunction, Request, RequestHandler, Response } from 'express'
import type { ApiErrorBody, ApiResponse, PaginatedResponse, Pagination } from '../../types'

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public fields?: Record<string, string>
  ) {
    super(message)
  }
}

export const notFound = (what = 'Kayıt'): ApiError => new ApiError(404, 'NOT_FOUND', `${what} bulunamadı.`)
export const badRequest = (message: string, fields?: Record<string, string>): ApiError =>
  new ApiError(400, 'VALIDATION_ERROR', message, fields)

export function ok<T>(res: Response, data: T, status = 200): void {
  const body: ApiResponse<T> = { ok: true, data }
  res.status(status).json(body)
}

export function okPage<T>(res: Response, data: T[], pagination: Pagination): void {
  const body: PaginatedResponse<T> = { ok: true, data, pagination }
  res.json(body)
}

type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<void> | void

export const handle = (fn: AsyncHandler): RequestHandler => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next)
}

export function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof ApiError) {
    const body: ApiErrorBody = { ok: false, error: { code: err.code, message: err.message, fields: err.fields } }
    res.status(err.status).json(body)
    return
  }
  if (err instanceof SyntaxError) {
    res.status(400).json({ ok: false, error: { code: 'BAD_JSON', message: 'İstek gövdesi geçerli JSON değil.' } } satisfies ApiErrorBody)
    return
  }
  console.error('[api] Beklenmeyen hata:', err)
  res.status(500).json({ ok: false, error: { code: 'INTERNAL', message: 'Sunucuda beklenmeyen bir hata oluştu.' } } satisfies ApiErrorBody)
}

export function paginate<T>(items: T[], page: number, limit: number): { items: T[]; pagination: Pagination } {
  const total = items.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const safePage = Math.min(Math.max(1, page), totalPages)
  return {
    items: items.slice((safePage - 1) * limit, safePage * limit),
    pagination: { page: safePage, limit, total, totalPages }
  }
}

/** Query parametresini güvenli biçimde sayıya çevirir */
export function qNum(value: unknown, fallback: number, min = 1, max = 1000): number {
  const n = Number(Array.isArray(value) ? value[0] : value)
  if (!Number.isFinite(n)) return fallback
  return Math.min(max, Math.max(min, Math.floor(n)))
}

export function qStr(value: unknown): string {
  const v = Array.isArray(value) ? value[0] : value
  return typeof v === 'string' ? v.trim() : ''
}

export function qBool(value: unknown): boolean {
  const v = qStr(value)
  return v === '1' || v === 'true' || v === 'yes'
}

/** Body alanlarını tip-güvenli okumak için */
export function bodyObj(req: Request): Record<string, unknown> {
  const b: unknown = req.body
  return b && typeof b === 'object' && !Array.isArray(b) ? (b as Record<string, unknown>) : {}
}

export function str(o: Record<string, unknown>, key: string, max = 2000): string {
  const v = o[key]
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

export function num(o: Record<string, unknown>, key: string): number | null {
  const v = o[key]
  const n = typeof v === 'number' ? v : typeof v === 'string' && v !== '' ? Number(v) : NaN
  return Number.isFinite(n) ? n : null
}

export function bool(o: Record<string, unknown>, key: string): boolean {
  return o[key] === true || o[key] === 'true'
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
