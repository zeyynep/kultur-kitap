/** Tarih biçimlendirme: "6 Ekim 2026" (referanstaki blog tarih biçimi) */
export function formatDateTr(iso: string, withTime = false): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
    timeZone: 'Europe/Istanbul'
  })
}

export function yearOf(iso: string): string {
  return iso.slice(0, 4)
}

/** "12,5" — referanstaki boyut gösterimi (virgüllü) */
export function formatDim(n: number): string {
  return String(n).replace('.', ',')
}
