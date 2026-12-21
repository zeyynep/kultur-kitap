/**
 * Örnek veri üreticisi: server-api/data/seed altındaki JSON dosyalarını oluşturur.
 * Deterministiktir (sabit tohumlu rastgele sayı üreteci) — tekrar çalıştırıldığında aynı veriyi üretir.
 * Kullanım: npm run seed:data
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { authors, books, categories, series, translators } from './catalog-source'
import { blogPosts } from './blog-source'
import type {
  Author, Banner, Book, BookSeries, BooksellerRecommendations, Campaign, Catalog, Category, HomeLists, Translator
} from '../types'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'server-api/data/seed')
mkdirSync(outDir, { recursive: true })

function mulberry32(seed: number): () => number {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rand = mulberry32(20261221)
const between = (min: number, max: number): number => Math.floor(rand() * (max - min + 1)) + min

export function slugify(input: string): string {
  const map: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', İ: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u', é: 'e', è: 'e', á: 'a', ò: 'o' }
  return input
    .toLocaleLowerCase('tr-TR')
    .replace(/[çğıİöşüâîûéèáò]/g, (c) => map[c] ?? c)
    .replace(/[’'“”".,:;!?()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function isbn13(seq: number): string {
  const base = `978605${String(100000 + seq * 37).padStart(6, '0')}`
  const sum = base.split('').reduce((acc, d, i) => acc + Number(d) * (i % 2 === 0 ? 1 : 3), 0)
  const check = (10 - (sum % 10)) % 10
  return `${base}${check}`
}

const round2 = (n: number): number => Math.round(n * 100) / 100
const toPrice = (n: number): number => Math.round(n / 5) * 5

// --- Kategoriler ---
const categoryRows: Category[] = []
categories.forEach((c, i) => {
  const id = `cat-${c.slug}`
  categoryRows.push({ id, name: c.name, slug: c.slug, description: c.description, parentId: null, image: null, order: i + 1 })
  c.children?.forEach((child, j) => {
    categoryRows.push({
      id: `cat-${child.slug}`,
      name: child.name,
      slug: child.slug,
      description: `${c.name} kategorisindeki ${child.name.toLocaleLowerCase('tr-TR')} kitapları.`,
      parentId: id,
      image: null,
      order: j + 1
    })
  })
})
const categoryIdBySlug = new Map(categoryRows.map((c) => [c.slug, c.id]))

// --- Yazarlar, çevirmenler, diziler ---
const authorRows: Author[] = authors.map((a, i) => ({
  id: `aut-${String(i + 1).padStart(3, '0')}`,
  name: a.name,
  slug: a.slug,
  biography: a.bio,
  image: null,
  birthYear: a.birth,
  deathYear: a.death
}))
const authorIdBySlug = new Map(authorRows.map((a) => [a.slug, a.id]))

const translatorRows: Translator[] = translators.map((t, i) => ({
  id: `trn-${String(i + 1).padStart(3, '0')}`,
  name: t.name,
  slug: t.slug,
  biography: t.bio
}))
const translatorIdBySlug = new Map(translatorRows.map((t) => [t.slug, t.id]))

const seriesRows: BookSeries[] = series.map((s, i) => ({
  id: `ser-${String(i + 1).padStart(3, '0')}`,
  name: s.name,
  slug: s.slug,
  description: s.description,
  color: s.color
}))
const seriesIdBySlug = new Map(seriesRows.map((s) => [s.slug, s.id]))
const seriesCounter = new Map<string, number>()

// --- Kitaplar ---
const REF_DATE = new Date('2026-12-20T12:00:00Z')
const daysAgo = (d: number): string => new Date(REF_DATE.getTime() - d * 86400000).toISOString().slice(0, 10)

const newIndexes = new Set<number>()
const reprintIndexes = new Set<number>()
const recommendedIndexes = new Set<number>()
while (newIndexes.size < 16) newIndexes.add(between(0, books.length - 1))
while (reprintIndexes.size < 14) {
  const i = between(0, books.length - 1)
  if (!newIndexes.has(i)) reprintIndexes.add(i)
}
while (recommendedIndexes.size < 10) recommendedIndexes.add(between(0, books.length - 1))

const slugs = new Set<string>()
const bookRows: Book[] = books.map((b, i) => {
  let slug = slugify(b.title)
  if (slugs.has(slug)) slug = `${slug}-${i}`
  slugs.add(slug)
  const authorId = authorIdBySlug.get(b.author)
  if (!authorId) throw new Error(`Yazar bulunamadı: ${b.author}`)
  const categoryIds = b.cats.map((c) => {
    const id = categoryIdBySlug.get(c)
    if (!id) throw new Error(`Kategori bulunamadı: ${c}`)
    return id
  })
  const seriesId = b.series ? seriesIdBySlug.get(b.series) ?? null : null
  let seriesNo: number | null = null
  if (seriesId) {
    const n = (seriesCounter.get(seriesId) ?? 0) + 1
    seriesCounter.set(seriesId, n)
    seriesNo = n * between(3, 9) + between(1, 40)
  }
  const coverType = b.coverType ?? 'Karton Kapak'
  const typeFactor = coverType === 'Karton Kapak' ? 1 : coverType === 'Sert Kapak' ? 1.9 : 2.3
  const childFactor = b.shape && b.shape !== 'portrait' ? 1.4 : 1
  const listPrice = toPrice((70 + b.pages * 0.42) * typeFactor * childFactor)
  const discountRate = [30, 30, 30, 25, 20, 30, 35][between(0, 6)] ?? 30
  const salePrice = round2(listPrice * (1 - discountRate / 100))
  const isNew = newIndexes.has(i)
  const isReprint = reprintIndexes.has(i)
  const publishDate = isNew ? daysAgo(between(2, 55)) : daysAgo(between(120, 4200))
  const editionNo = isReprint ? between(4, 28) : isNew ? 1 : between(1, 14)
  let stock = between(6, 140)
  if (i % 23 === 7) stock = 0
  else if (i % 17 === 5) stock = between(1, 4)
  const dims = b.shape === 'square' ? [21, 21] : b.shape === 'landscape' ? [27, 20] : [12.5, 20.5]
  const translator = b.translator ? translatorIdBySlug.get(b.translator) ?? null : null
  const seriesName = seriesRows.find((s) => s.id === seriesId)?.name
  const authorName = authorRows.find((a) => a.id === authorId)?.name ?? ''
  const translatorName = translatorRows.find((t) => t.id === translator)?.name
  const paragraphs = [
    b.summary,
    seriesName
      ? `${seriesName} kapsamında yayımlanan bu baskı, okunaklı sayfa düzeni ve açıklayıcı notlarıyla hem ilk kez okuyacaklar hem de yeniden okumak isteyenler için hazırlandı.`
      : 'Bu baskı, okunaklı sayfa düzeni ve özenli editörlük çalışmasıyla okurlarla buluşuyor.',
    translatorName
      ? `Türkçe çeviri: ${translatorName}. ${authorName} ve yapıtın dönemi hakkında kısa bir sunuş yazısı kitabın başında yer alıyor.`
      : `${authorName} ve yapıtın dönemi hakkında kısa bir sunuş yazısı kitabın başında yer alıyor.`
  ]
  return {
    id: `bk-${String(i + 1).padStart(3, '0')}`,
    isbn: isbn13(i + 1),
    title: b.title,
    slug,
    authorId,
    translatorId: translator,
    publisher: 'Kültür Kitap Yayınları',
    categoryIds,
    seriesId,
    seriesNo,
    description: paragraphs.join('\n\n'),
    coverImage: `/covers/${slug}.svg`,
    coverShape: b.shape ?? 'portrait',
    listPrice,
    salePrice,
    discountRate,
    pageCount: b.pages,
    publishDate,
    editionNo,
    coverType,
    width: dims[0] ?? 12.5,
    height: dims[1] ?? 20.5,
    stock,
    salesCount: 0,
    readingListCount: between(4, 1400),
    viewCount: between(100, 25000),
    isNew,
    isReprint,
    isRecommended: recommendedIndexes.has(i),
    tags: []
  }
})

// --- Satış olayları (son 365 gün; çalışma anında güncel tarihe kaydırılır) ---
interface SaleSeed { bookId: string; qty: number; daysAgo: number }
const saleSeeds: SaleSeed[] = []
bookRows.forEach((b, i) => {
  const popularity = (b.readingListCount / 1400) * 0.7 + rand() * 0.6 + (i < 10 ? 0.4 : 0)
  const events = Math.round(popularity * 40) + 2
  for (let e = 0; e < events; e++) {
    const maxAge = b.isNew ? Math.max(1, Math.round((REF_DATE.getTime() - new Date(b.publishDate).getTime()) / 86400000)) : 364
    saleSeeds.push({ bookId: b.id, qty: between(1, 3), daysAgo: between(0, maxAge) })
  }
})
bookRows.forEach((b) => {
  b.salesCount = saleSeeds.filter((s) => s.bookId === b.id).reduce((acc, s) => acc + s.qty, 0) + between(50, 900)
})

// --- Ana sayfa listeleri ---
const bySales = [...bookRows].sort((a, b) => b.salesCount - a.salesCount)
const homeLists: HomeLists = {
  bestsellers: bySales.filter((b) => b.stock > 0).slice(0, 15).map((b) => b.id),
  newBooks: bookRows.filter((b) => b.isNew).sort((a, b) => b.publishDate.localeCompare(a.publishDate)).map((b) => b.id),
  reprints: bookRows.filter((b) => b.isReprint).map((b) => b.id),
  featured: bookRows.filter((b) => b.isNew).slice(0, 5).map((b) => b.id)
}

// --- Kitapçılarımız Öneriyor ---
const adultPool = bookRows.filter((b) => !b.categoryIds.some((c) => c.includes('cocuk')))
const childPool = bookRows.filter((b) => b.categoryIds.some((c) => c.includes('cocuk')))
const notes = [
  'Kısa ama iz bırakan bir okuma; bir oturuşta bitirip günlerce üzerine düşündüm.',
  'Karakterleri o kadar canlı ki sayfaları çevirirken yanlarında yürüyormuş gibi hissediyorsunuz.',
  'Kitapçıya gelen okurlara en çok önerdiğim kitap oldu bu ay; herkes farklı bir yerinden yakalanıyor.',
  'Çocuklarla birlikte sesli okumak için birebir; her sayfada yeni bir soru doğuyor.',
  'Resimleri ve dili birbirini çok güzel tamamlıyor; okul öncesi okurlar için harika bir başlangıç.',
  'Merak duygusunu besleyen, okuduktan sonra keşfe çıkma isteği uyandıran bir kitap.'
]
const stores = ['Kadıköy Kitabevi', 'Beyoğlu Kitabevi', 'Ankara Kızılay Kitabevi', 'İzmir Alsancak Kitabevi', 'Bursa Kitabevi', 'Eskişehir Kitabevi']
const recommendations: BooksellerRecommendations = {
  month: 'Aralık 2026',
  intro: 'Kitapçılarımız aralık ayının yetişkin ve çocuk kitaplarını okuyarak favorilerini seçti. Her ay yeni çıkan kitaplarımızı kitapçılarımızın seçimleriyle dikkatinize sunuyoruz.',
  picks: [
    ...[0, 1, 2].map((r) => ({ id: `pick-y${r + 1}`, bookId: adultPool[(r * 7 + 3) % adultPool.length]!.id, group: 'yetiskin' as const, rank: r + 1, note: notes[r]!, bookstore: stores[r]! })),
    ...[0, 1, 2].map((r) => ({ id: `pick-c${r + 1}`, bookId: childPool[(r * 3 + 1) % childPool.length]!.id, group: 'cocuk' as const, rank: r + 1, note: notes[r + 3]!, bookstore: stores[r + 3]! }))
  ]
}

// --- Bannerlar ve kampanyalar ---
const banners: Banner[] = [
  { id: 'bn-1', title: 'Sıradaki', subtitle: 'kitabı seçmenize yardımcı olalım', text: 'Tarihten edebiyata, klasiklerden çağdaş eserlere uzanan\ngeniş yelpazemizle\nkütüphanenize değer katacak\nkitaplar sizi bekliyor!', link: '/kitaplar', theme: 'navy', active: true, order: 1 },
  { id: 'bn-2', title: 'Yeni Çıkanlar', subtitle: 'Aralık ayının yeni kitapları', text: 'Edebiyattan bilime, bu ay raflara gelen kitapların tamamını keşfedin.', link: '/yeni-cikanlar', theme: 'teal', active: true, order: 2 },
  { id: 'bn-3', title: 'Sert Kapak', subtitle: 've ciltli baskılar', text: 'Kütüphanenizin en özel köşesi için dayanıklı, özenli baskılar.', link: '/kitaplar?sort=price-desc', theme: 'wine', active: true, order: 3 },
  { id: 'bn-4', title: 'Klasikler', subtitle: 'dünya edebiyatının temel yapıtları', text: 'Hasan Âli Yücel Klasikleri dizisinden yüzlerce eser, titiz çevirilerle.', link: '/kategori/hasan-ali-yucel-klasikleri', theme: 'sand', active: true, order: 4 },
  { id: 'bn-5', title: 'Çocuk Kitapları', subtitle: 'okuma serüveni burada başlar', text: 'Hareketli, sesli ve resimli kitaplarla okul öncesinden okul çağına.', link: '/kategori/cocuk-okul-oncesi', theme: 'orange', active: true, order: 5 },
  { id: 'bn-6', title: 'Kitap Setleri', subtitle: 'birlikte okumanın keyfi', text: 'Kutulu setlerle hem kendinize hem sevdiklerinize armağan.', link: '/kategori/kitap-setleri', theme: 'plum', active: true, order: 6 },
  { id: 'bn-7', title: 'Kitapçılarımız', subtitle: 'bu ay ne öneriyor?', text: 'Kitapçılarımızın ayın kitapları arasından yaptığı seçkiye göz atın.', link: '/kitapcilarimiz-oneriyor', theme: 'forest', active: true, order: 7 },
  { id: 'bn-8', title: 'Okuma Listesi', subtitle: 'en çok eklenen kitaplar', text: 'Okurlarımızın okuma listelerine en çok eklediği kitapları keşfedin.', link: '/okuma-listesinin-favorileri', theme: 'sky', active: true, order: 8 }
]
const campaigns: Campaign[] = [
  { id: 'cp-1', title: 'Okuma listenizin favori', highlight: 'Kitapları', text: 'Beğenilen ve çok okunan kitapları keşfedin.', buttonText: 'Keşfet', link: '/okuma-listesinin-favorileri', theme: 'mint', active: true },
  { id: 'cp-2', title: 'Keşfedilmeyi bekleyen', highlight: 'Kitaplar', text: 'Yeni yazarlar, yeni dünyalar sizi bekliyor.', buttonText: 'Keşfet', link: '/kitaplar?sort=date-asc', theme: 'peach', active: true },
  { id: 'cp-3', title: 'En çok incelenen', highlight: '50 Kitap', text: 'Okurların en çok merak ettiği kitaplar burada!', buttonText: 'İncele', link: '/kitaplar?sort=bestseller', theme: 'ice', active: true },
  { id: 'cp-4', title: '100 TL ve altı indirimli', highlight: 'Kitaplarımız', text: 'Uygun fiyatlı kitaplarla okumanın keyfini çıkarın.', buttonText: 'Alışverişe Başla', link: '/kitaplar?maxPrice=100&sort=price-asc', theme: 'rose', active: true }
]
const catalogs: Catalog[] = [
  { id: 'ktl-1', title: '2026 Genel Katalog', year: 2026, description: 'Tüm dizilerimizdeki kitapların fiyat ve ISBN bilgilerini içeren genel katalog.', file: '/katalog/kultur-kitap-genel-katalog-2026.pdf', sizeKb: 0 },
  { id: 'ktl-2', title: '2026 Çocuk Kitapları Kataloğu', year: 2026, description: 'Okul öncesi, okul çağı ve resimli kitaplarımızın kataloğu.', file: '/katalog/kultur-kitap-cocuk-katalog-2026.pdf', sizeKb: 0 }
]

const write = (name: string, data: unknown): void => {
  writeFileSync(resolve(outDir, name), `${JSON.stringify(data, null, 2)}\n`)
}
write('categories.json', categoryRows)
write('authors.json', authorRows)
write('translators.json', translatorRows)
write('series.json', seriesRows)
write('books.json', bookRows)
write('sales.json', saleSeeds)
write('home-lists.json', homeLists)
write('recommendations.json', recommendations)
write('banners.json', banners)
write('campaigns.json', campaigns)
write('catalogs.json', catalogs)
write('blog.json', blogPosts.map((p, i) => ({
  id: `blog-${i + 1}`,
  slug: slugify(p.title),
  title: p.title,
  excerpt: p.excerpt,
  content: p.content,
  image: `/blog/${slugify(p.title)}.svg`,
  publishedAt: daysAgo(p.daysAgo),
  relatedBookIds: p.related.map((t) => bookRows.find((b) => b.title === t)?.id).filter((x): x is string => Boolean(x))
})))

console.log(`Kitap: ${bookRows.length}, kategori: ${categoryRows.length} (ana: ${categories.length}), yazar: ${authorRows.length}, çevirmen: ${translatorRows.length}, dizi: ${seriesRows.length}, blog: ${blogPosts.length}, satış olayı: ${saleSeeds.length}`)
