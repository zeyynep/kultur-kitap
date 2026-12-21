import type { WatchSource } from 'vue'
import type { ApiErrorBody, ApiResponse, PaginatedResponse } from '~/types'

/** API hatası: Türkçe mesaj ve alan bazlı hatalar taşır */
export class ApiClientError extends Error {
  /** Nuxt createError uyumluluğu için */
  statusCode: number
  constructor(
    message: string,
    public status: number,
    public code: string,
    public fields: Record<string, string> = {}
  ) {
    super(message)
    this.statusCode = status
  }
}

function isErrorBody(v: unknown): v is ApiErrorBody {
  return Boolean(v && typeof v === 'object' && (v as { ok?: unknown }).ok === false && 'error' in (v as object))
}

export function toApiError(e: unknown): ApiClientError {
  if (e instanceof ApiClientError) return e
  const maybe = e as { data?: unknown; statusCode?: number; status?: number; message?: string }
  if (isErrorBody(maybe?.data)) {
    const err = maybe.data.error
    return new ApiClientError(err.message, maybe.statusCode ?? maybe.status ?? 400, err.code, err.fields ?? {})
  }
  const status = maybe?.statusCode ?? maybe?.status ?? 0
  if (status === 0 || status >= 502) {
    return new ApiClientError('Sunucuya ulaşılamadı. Lütfen bağlantınızı kontrol edip tekrar deneyin.', status, 'NETWORK')
  }
  return new ApiClientError('Veriler yüklenemedi. Lütfen daha sonra tekrar deneyin.', status, 'UNKNOWN')
}

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

/**
 * Express API'ye istemci tarafı istek. Oturum varsa Bearer jetonu eklenir, { ok, data } zarfı açılır.
 */
export async function apiFetch<T>(url: string, opts: { method?: Method; body?: unknown; query?: Record<string, unknown>; auth?: boolean } = {}): Promise<T> {
  const headers: Record<string, string> = {}
  if (opts.auth !== false && import.meta.client) {
    const auth = useAuthStore()
    const token = await auth.getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }
  try {
    const res = await $fetch<ApiResponse<T>>(url, {
      method: opts.method ?? 'GET',
      body: opts.body as Record<string, unknown> | undefined,
      query: opts.query,
      headers
    })
    return res.data
  } catch (e) {
    throw toApiError(e)
  }
}

/** Sayfalı uç noktalar için */
export async function apiFetchPage<T>(url: string, query: Record<string, unknown> = {}, auth = true): Promise<PaginatedResponse<T>> {
  const headers: Record<string, string> = {}
  if (auth && import.meta.client) {
    const token = await useAuthStore().getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }
  try {
    return await $fetch<PaginatedResponse<T>>(url, { query, headers })
  } catch (e) {
    throw toApiError(e)
  }
}

/**
 * SSR uyumlu veri çekme (useAsyncData sarmalayıcısı). Sunucuda render edilir, istemciye payload olarak aktarılır.
 * `query` bir fonksiyon olarak verilirse ve `watch` ile izlenen kaynak değişirse veri yeniden çekilir.
 */
export function useApiData<T>(
  key: string,
  url: string | (() => string),
  opts: { query?: () => Record<string, unknown>; lazy?: boolean; server?: boolean; watch?: WatchSource[] } = {}
) {
  return useAsyncData<T | null>(
    key,
    async () => {
      const u = typeof url === 'function' ? url() : url
      try {
        const r = await $fetch<ApiResponse<T>>(u, { query: opts.query?.() })
        return r.data
      } catch (e) {
        throw toApiError(e)
      }
    },
    { lazy: opts.lazy, server: opts.server, watch: opts.watch, default: () => null }
  )
}
