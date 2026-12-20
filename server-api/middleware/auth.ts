import type { NextFunction, Request, Response } from 'express'
import { ApiError } from '../lib/http'
import { type AuthContext, verifyBearer } from '../services/authService'

declare module 'express-serve-static-core' {
  interface Request {
    auth?: AuthContext | null
  }
}

function bearer(req: Request): string | null {
  const h = req.headers.authorization
  if (!h || !h.startsWith('Bearer ')) return null
  return h.slice(7).trim() || null
}

/** Jeton varsa doğrular; yoksa misafir olarak devam eder */
export async function optionalAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  try {
    const token = bearer(req)
    req.auth = token ? await verifyBearer(token) : null
    next()
  } catch (e) {
    next(e)
  }
}

/** Geçerli bir oturum zorunludur */
export async function requireAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  try {
    const token = bearer(req)
    const auth = token ? await verifyBearer(token) : null
    if (!auth) throw new ApiError(401, 'UNAUTHORIZED', 'Bu işlem için giriş yapmanız gerekiyor.')
    req.auth = auth
    next()
  } catch (e) {
    next(e)
  }
}

/** Yönetici yetkisi sunucu tarafında doğrulanır */
export async function requireAdmin(req: Request, _res: Response, next: NextFunction): Promise<void> {
  try {
    const token = bearer(req)
    const auth = token ? await verifyBearer(token) : null
    if (!auth) throw new ApiError(401, 'UNAUTHORIZED', 'Bu işlem için giriş yapmanız gerekiyor.')
    if (!auth.isAdmin) throw new ApiError(403, 'FORBIDDEN', 'Bu sayfaya erişim yetkiniz yok.')
    req.auth = auth
    next()
  } catch (e) {
    next(e)
  }
}

export function authOf(req: Request): AuthContext {
  if (!req.auth) throw new ApiError(401, 'UNAUTHORIZED', 'Bu işlem için giriş yapmanız gerekiyor.')
  return req.auth
}
