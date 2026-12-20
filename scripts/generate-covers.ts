/**
 * Özgün kitap kapağı ve blog görseli üreticisi.
 * Gerçek kapaklar telifli olduğu için her kitap için diziye göre değişen, programatik SVG kapaklar üretilir.
 * Kullanım: npm run seed:covers
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Author, BlogPost, Book, BookSeries } from '../types'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const seed = (f: string): unknown => JSON.parse(readFileSync(resolve(root, 'server-api/data/seed', f), 'utf8'))
const books = seed('books.json') as Book[]
const authors = seed('authors.json') as Author[]
const series = seed('series.json') as BookSeries[]
const blog = seed('blog.json') as BlogPost[]

const coverDir = resolve(root, 'public/covers')
const blogDir = resolve(root, 'public/blog')
mkdirSync(coverDir, { recursive: true })
mkdirSync(blogDir, { recursive: true })

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function hash(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

const palettes = [
  ['#1f3b6e', '#e8a33d', '#f4e3c1'], ['#7a2e3a', '#f0c27b', '#fbe9d0'], ['#245b4f', '#e9c46a', '#f1faee'],
  ['#3d2c5e', '#f28482', '#f7ede2'], ['#0f4c5c', '#e36414', '#fbf5e9'], ['#5f0f40', '#fb8b24', '#fff3e0'],
  ['#264653', '#2a9d8f', '#e9f5f2'], ['#6b4226', '#d4a373', '#fefae0'], ['#1d3557', '#e63946', '#f1faee'],
  ['#283618', '#dda15e', '#fefae0'], ['#3a0ca3', '#f72585', '#f8f0fb'], ['#023e8a', '#48cae4', '#e8f7fc']
]

function wrap(text: string, max: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let current = ''
  for (const w of words) {
    if ((current + ' ' + w).trim().length > max && current) {
      lines.push(current)
      current = w
    } else current = (current + ' ' + w).trim()
  }
  if (current) lines.push(current)
  return lines
}

function textLines(lines: string[], x: number, y: number, size: number, opts: string): string {
  return lines.map((l, i) => `<text x="${x}" y="${y + i * size * 1.15}" font-size="${size}" ${opts}>${esc(l)}</text>`).join('')
}

const logoMark = (x: number, y: number, color: string): string =>
  `<g transform="translate(${x} ${y})"><circle r="11" fill="none" stroke="${color}" stroke-width="1.5"/><text y="4" text-anchor="middle" font-size="10" font-weight="700" fill="${color}" font-family="Georgia,serif">KK</text></g>`

function portraitCover(b: Book, authorName: string, s: BookSeries | undefined): string {
  const h = hash(b.slug)
  const [dark, accent, light] = palettes[h % palettes.length]!
  const W = 250
  const H = 400
  const titleLines = wrap(b.title.toLocaleUpperCase('tr-TR'), 13).slice(0, 4)
  const seriesLabel = s ? `${s.name.replace(' Dizisi', '').toLocaleUpperCase('tr-TR')} DİZİSİ - ${b.seriesNo ?? ''}` : ''
  if (s?.slug === 'hasan-ali-yucel-klasikler-dizisi') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="#f4ecd6"/>
<rect x="12" y="12" width="${W - 24}" height="${H - 24}" fill="none" stroke="#b08d4f" stroke-width="2"/>
<rect x="18" y="18" width="${W - 36}" height="${H - 36}" fill="none" stroke="#b08d4f" stroke-width="0.8" stroke-dasharray="2 3"/>
${textLines(wrap(authorName.toLocaleUpperCase('tr-TR'), 20), W / 2, 64, 13, 'text-anchor="middle" fill="#3b3226" font-family="Georgia,serif" letter-spacing="1"')}
<line x1="70" y1="110" x2="${W - 70}" y2="110" stroke="#b08d4f"/>
${textLines(titleLines, W / 2, 170, 19, 'text-anchor="middle" fill="#2b2419" font-family="Georgia,serif" font-weight="700"')}
<rect x="18" y="${H - 92}" width="${W - 36}" height="26" fill="#2b2419"/>
<text x="${W / 2}" y="${H - 74}" text-anchor="middle" font-size="8.5" fill="#f4ecd6" font-family="Georgia,serif" letter-spacing="1.2">KLASİKLER DİZİSİ</text>
${logoMark(W / 2, H - 40, '#3b3226')}
<text x="${W - 30}" y="${H - 34}" text-anchor="end" font-size="11" fill="#3b3226" font-family="Georgia,serif">${b.seriesNo ?? ''}</text>
</svg>`
  }
  if (s?.slug === 'turk-edebiyati-klasikleri-dizisi') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="#7a2e2e"/>
<rect x="14" y="14" width="${W - 28}" height="${H - 28}" fill="none" stroke="#e2c27a" stroke-width="1.5"/>
<text x="${W / 2}" y="44" text-anchor="middle" font-size="8" fill="#e2c27a" letter-spacing="1.5" font-family="Arial,sans-serif">${esc(seriesLabel)}</text>
<circle cx="${W / 2}" cy="150" r="58" fill="none" stroke="#e2c27a" stroke-width="1"/>
<path d="M${W / 2 - 40} 150 Q${W / 2} ${110 + (h % 30)} ${W / 2 + 40} 150 Q${W / 2} ${190 - (h % 30)} ${W / 2 - 40} 150Z" fill="#e2c27a" opacity="0.85"/>
${textLines(wrap(authorName, 22), W / 2, 248, 13, 'text-anchor="middle" fill="#f6e7c8" font-family="Georgia,serif" font-style="italic"')}
${textLines(wrap(b.title, 16).slice(0, 3), W / 2, 290, 20, 'text-anchor="middle" fill="#ffffff" font-family="Georgia,serif" font-weight="700"')}
${logoMark(W / 2, H - 36, '#e2c27a')}
</svg>`
  }
  // Modern Klasikler ve diğerleri: üst bant + soyut resim
  const shapes: string[] = []
  const variant = h % 4
  if (variant === 0) {
    shapes.push(`<circle cx="${80 + (h % 90)}" cy="230" r="46" fill="${accent}"/>`, `<path d="M0 300 L70 240 L130 285 L190 220 L250 270 L250 400 L0 400Z" fill="${dark}" opacity="0.85"/>`)
  } else if (variant === 1) {
    for (let i = 0; i < 6; i++) shapes.push(`<rect x="${20 + i * 36}" y="${190 + ((h >> i) % 50)}" width="24" height="${120 - ((h >> i) % 50)}" fill="${i % 2 ? accent : light}" opacity="0.9"/>`)
  } else if (variant === 2) {
    for (let i = 0; i < 5; i++) shapes.push(`<circle cx="${W / 2}" cy="260" r="${90 - i * 16}" fill="none" stroke="${i % 2 ? accent : light}" stroke-width="7"/>`)
  } else {
    shapes.push(`<path d="M0 330 Q60 ${250 + (h % 40)} 125 300 T250 ${260 + (h % 50)} L250 400 L0 400Z" fill="${accent}"/>`, `<path d="M0 360 Q80 320 150 350 T250 330 L250 400 L0 400Z" fill="${light}" opacity="0.6"/>`, `<circle cx="${190 - (h % 60)}" cy="200" r="22" fill="${light}"/>`)
  }
  const top = s ? `<rect width="${W}" height="22" fill="#ffffff"/><text x="12" y="15" font-size="8" fill="#333" letter-spacing="0.8" font-family="Arial,sans-serif">${esc(seriesLabel)}</text>` : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="${s?.slug === 'modern-klasikler-dizisi' ? dark : s?.color ?? dark}"/>
${shapes.join('')}
${top}
${textLines(wrap(authorName.toLocaleUpperCase('tr-TR'), 22).slice(0, 2), 14, s ? 48 : 36, 12, 'fill="#ffffff" font-family="Arial,sans-serif" letter-spacing="0.5"')}
${textLines(titleLines, 14, s ? 80 : 70, 22, 'fill="#ffffff" font-family="Arial,sans-serif" font-weight="700"')}
${logoMark(28, H - 28, '#ffffff')}
</svg>`
}

function childCover(b: Book, authorName: string): string {
  const h = hash(b.slug)
  const [dark, accent, light] = palettes[(h + 3) % palettes.length]!
  const W = b.coverShape === 'landscape' ? 360 : 300
  const H = b.coverShape === 'landscape' ? 270 : 300
  const parts: string[] = []
  parts.push(`<rect width="${W}" height="${H}" fill="${light}"/>`)
  parts.push(`<circle cx="${W - 60}" cy="60" r="34" fill="#ffd166"/>`)
  parts.push(`<path d="M0 ${H - 70} Q${W / 3} ${H - 120} ${W / 2} ${H - 80} T${W} ${H - 90} L${W} ${H} L0 ${H}Z" fill="${accent}"/>`)
  parts.push(`<path d="M0 ${H - 40} Q${W / 2} ${H - 80} ${W} ${H - 45} L${W} ${H} L0 ${H}Z" fill="${dark}" opacity="0.8"/>`)
  // basit karakter
  const cx = W / 2 + ((h % 40) - 20)
  const cy = H - 110
  parts.push(`<ellipse cx="${cx}" cy="${cy}" rx="38" ry="30" fill="${dark}"/>`, `<circle cx="${cx - 12}" cy="${cy - 6}" r="6" fill="#fff"/>`, `<circle cx="${cx + 12}" cy="${cy - 6}" r="6" fill="#fff"/>`, `<circle cx="${cx - 11}" cy="${cy - 5}" r="3" fill="#222"/>`, `<circle cx="${cx + 13}" cy="${cy - 5}" r="3" fill="#222"/>`, `<path d="M${cx - 10} ${cy + 10} Q${cx} ${cy + 18} ${cx + 10} ${cy + 10}" stroke="#fff" stroke-width="3" fill="none"/>`)
  const title = wrap(b.title, W > 320 ? 22 : 16).slice(0, 3)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${parts.join('')}
${textLines(title, W / 2, 46, 24, `text-anchor="middle" fill="${dark}" font-family="'Trebuchet MS',Arial,sans-serif" font-weight="700"`)}
<text x="16" y="${H - 14}" font-size="11" fill="#ffffff" font-family="Arial,sans-serif">${esc(authorName)}</text>
${logoMark(W - 24, H - 22, '#ffffff')}
</svg>`
}

let count = 0
for (const b of books) {
  const authorName = authors.find((a) => a.id === b.authorId)?.name ?? ''
  const s = series.find((x) => x.id === b.seriesId)
  const svg = b.coverShape === 'portrait' ? portraitCover(b, authorName, s) : childCover(b, authorName)
  writeFileSync(resolve(coverDir, `${b.slug}.svg`), svg)
  count++
}

for (const p of blog) {
  const h = hash(p.slug)
  const [dark, accent, light] = palettes[h % palettes.length]!
  const circles = Array.from({ length: 7 }, (_, i) => `<circle cx="${(h >> i) % 500}" cy="${(h >> (i + 3)) % 300}" r="${30 + ((h >> i) % 70)}" fill="${i % 2 ? accent : light}" opacity="0.35"/>`).join('')
  const books3 = [0, 1, 2, 3, 4].map((i) => `<rect x="${150 + i * 42}" y="${120 - (i % 2) * 14}" width="34" height="${130 + (i % 2) * 14}" rx="3" fill="${i % 2 ? accent : light}" stroke="${dark}" stroke-width="2"/>`).join('')
  writeFileSync(resolve(blogDir, `${p.slug}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300" width="500" height="300"><rect width="500" height="300" fill="${dark}"/>${circles}${books3}<rect x="120" y="250" width="260" height="10" fill="${light}"/></svg>`)
}

console.log(`${count} kapak ve ${blog.length} blog görseli üretildi.`)
