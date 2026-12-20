import type { BestsellerPeriod } from '../../types'
import { ensureRuntime, readJson, writeJson } from '../lib/jsonStore'

export interface SaleEvent {
  bookId: string
  qty: number
  date: string
}

interface SaleSeed {
  bookId: string
  qty: number
  daysAgo: number
}

const FILE = 'sales.json'

/** Tohum satış olayları "x gün önce" biçimindedir; ilk çalıştırmada bugünün tarihine göre gerçek tarihlere çevrilir. */
export function initSales(): void {
  ensureRuntime(FILE, (seed) => {
    const now = Date.now()
    return (seed as SaleSeed[]).map((s) => ({
      bookId: s.bookId,
      qty: s.qty,
      date: new Date(now - s.daysAgo * 86400000 - Math.floor(Math.random() * 3600000)).toISOString()
    }))
  })
}

const getEvents = (): SaleEvent[] => readJson<SaleEvent[]>(FILE, [])

export function recordSale(bookId: string, qty: number): void {
  const events = getEvents()
  events.push({ bookId, qty, date: new Date().toISOString() })
  writeJson(FILE, events)
}

export const PERIOD_DAYS: Record<BestsellerPeriod, number | null> = {
  gunluk: 1,
  haftalik: 7,
  aylik: 30,
  yillik: 365,
  tumu: null
}

export function isPeriod(v: string): v is BestsellerPeriod {
  return v in PERIOD_DAYS
}

/** Belirtilen dönemde en çok satılan kitap kimlikleri (çok satandan aza) */
export function getBestsellerIds(period: BestsellerPeriod, allowedIds?: Set<string>, limit = 50): string[] {
  const days = PERIOD_DAYS[period]
  const since = days === null ? 0 : Date.now() - days * 86400000
  const totals = new Map<string, number>()
  for (const e of getEvents()) {
    if (new Date(e.date).getTime() < since) continue
    if (allowedIds && !allowedIds.has(e.bookId)) continue
    totals.set(e.bookId, (totals.get(e.bookId) ?? 0) + e.qty)
  }
  return [...totals.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id]) => id)
}

export function salesTotalsFor(period: BestsellerPeriod): Map<string, number> {
  const days = PERIOD_DAYS[period]
  const since = days === null ? 0 : Date.now() - days * 86400000
  const totals = new Map<string, number>()
  for (const e of getEvents()) {
    if (new Date(e.date).getTime() >= since) totals.set(e.bookId, (totals.get(e.bookId) ?? 0) + e.qty)
  }
  return totals
}
