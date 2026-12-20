/**
 * Türkçe karakter duyarlı metin yardımcıları (istemci ve Express API tarafından ortak kullanılır).
 */

const TR_MAP: Record<string, string> = {
  ç: 'c', ğ: 'g', ı: 'i', i: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u',
  é: 'e', è: 'e', ê: 'e', á: 'a', à: 'a', ó: 'o', ò: 'o', í: 'i', ú: 'u', ñ: 'n'
}

/** Arama karşılaştırması için: küçük harf (tr-TR), aksansız, tek boşluklu */
export function normalizeTr(input: string): string {
  return input
    .toLocaleLowerCase('tr-TR')
    .replace(/[çğıöşüâîûéèêáàóòíúñ]/g, (c) => TR_MAP[c] ?? c)
    .replace(/[’'`´]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

/** URL dostu slug üretir: "Suç ve Ceza" → "suc-ve-ceza" */
export function slugifyTr(input: string): string {
  return normalizeTr(input).replace(/\s+/g, '-')
}

/** Türkçe alfabetik karşılaştırma */
export function compareTr(a: string, b: string): number {
  return a.localeCompare(b, 'tr-TR', { sensitivity: 'base' })
}

/** Aramada eşleşme puanı: başlangıç eşleşmesi daha yüksek puan alır */
export function matchScore(haystack: string, needle: string): number {
  const h = normalizeTr(haystack)
  const n = normalizeTr(needle)
  if (!n) return 0
  if (h === n) return 100
  if (h.startsWith(n)) return 80
  if (h.split(' ').some((w) => w.startsWith(n))) return 60
  if (h.includes(n)) return 40
  const parts = n.split(' ').filter(Boolean)
  if (parts.length > 1 && parts.every((p) => h.includes(p))) return 30
  return 0
}
