import { STORES } from '../../content/stores'
/**
 * Dinamik sitemap: statik sayfalar + tüm kitap, kategori, yazar, dizi ve blog adresleri (Express API'den).
 */
interface Slugged { slug: string }
interface CategoryNodeLite { slug: string; children: CategoryNodeLite[] }

export default defineEventHandler(async (event) => {
  const { apiBase, public: pub } = useRuntimeConfig(event)
  const site = pub.siteUrl.replace(/\/$/, '')
  const get = async <T>(path: string): Promise<T | null> => {
    try {
      const r = await $fetch<{ data: T }>(`${apiBase}/api${path}`)
      return r.data
    } catch {
      return null
    }
  }
  const [books, cats, authors, series, blog] = await Promise.all([
    get<Slugged[]>('/books?limit=100&page=1'),
    get<CategoryNodeLite[]>('/categories'),
    get<Slugged[]>('/authors'),
    get<Slugged[]>('/series'),
    get<Slugged[]>('/blog?limit=50')
  ])
  // Kitap listesi sayfalı; tüm sayfaları topla
  const allBooks: Slugged[] = [...(books ?? [])]
  for (let page = 2; page <= 20; page++) {
    const more = await get<Slugged[]>(`/books?limit=100&page=${page}`)
    if (!more?.length || more.every((b) => allBooks.some((x) => x.slug === b.slug))) break
    allBooks.push(...more)
  }
  const urls = new Set<string>([
    '/', '/kitaplar', '/cok-satanlar', '/yeni-cikanlar', '/tekrar-baskilar', '/kitapcilarimiz-oneriyor', '/okuma-listesinin-favorileri',
    '/yazarlar', '/diziler', '/blog', '/katalog', '/iletisim', '/insan-kaynaklari', '/hakkimizda', '/kitabevleri', '/about-us', '/satis-ve-iade-hakkinda',
    '/gizlilik-politikasi', '/kullanim-kosullari', '/mesafeli-satis-sozlesmesi', '/on-bilgilendirme-formu', '/kargo-bilgilendirme',
    '/sik-sorulan-sorular', '/kisisel-verilerin-korunmasi', '/islem-rehberi', '/siparis-takip'
  ])
  allBooks.forEach((b) => urls.add(`/kitap/${b.slug}`))
  ;(cats ?? []).forEach((c) => {
    urls.add(`/kategori/${c.slug}`)
    c.children.forEach((ch) => urls.add(`/kategori/${c.slug}/${ch.slug}`))
  })
  ;(authors ?? []).forEach((a) => urls.add(`/yazar/${a.slug}`))
  ;(series ?? []).forEach((s) => urls.add(`/dizi/${s.slug}`))
  ;(blog ?? []).forEach((p) => urls.add(`/blog/${p.slug}`))
  STORES.forEach((s) => urls.add(`/kitabevleri/${s.slug}`))
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...urls]
    .map((u) => `  <url><loc>${site}${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`
})
