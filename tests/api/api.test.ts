import { rmSync } from 'node:fs'
import type { Express } from 'express'
import request from 'supertest'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

let app: Express
let adminToken = ''
let userToken = ''

beforeAll(async () => {
  const { createApp } = await import('../../server-api/app')
  app = await createApp()
  const a = await request(app).post('/api/auth/login').send({ email: 'admin@test.local', password: 'Admin.12345' })
  adminToken = a.body.data.token
  const u = await request(app).post('/api/auth/register').send({ email: 'okur@test.local', password: 'Okur12345', displayName: 'Test Okur', phone: '', kvkk: true })
  userToken = u.body.data.token
})
afterAll(() => {
  if (process.env.API_DATA_DIR) rmSync(process.env.API_DATA_DIR, { recursive: true, force: true })
})

describe('Katalog API', () => {
  it('GET /api/books sayfalama ve sıralama', async () => {
    const r = await request(app).get('/api/books?sort=price-asc&limit=10&page=2')
    expect(r.status).toBe(200)
    expect(r.body.data).toHaveLength(10)
    expect(r.body.pagination.page).toBe(2)
    const prices = r.body.data.map((b: { salePrice: number }) => b.salePrice)
    expect([...prices].sort((a, b) => a - b)).toEqual(prices)
  })
  it('kategori filtresi alt kategorileri de kapsar', async () => {
    const parent = await request(app).get('/api/books?category=modern-klasikler&limit=100')
    const child = await request(app).get('/api/books?category=roman-modern-klasikler&limit=100')
    expect(parent.body.pagination.total).toBeGreaterThanOrEqual(child.body.pagination.total)
    expect(child.body.pagination.total).toBeGreaterThan(0)
  })
  it('stok dışı kitaplar gizlenebilir', async () => {
    const all = await request(app).get('/api/books?limit=100&page=1&showOutOfStock=1')
    const inStock = await request(app).get('/api/books?limit=100&page=1&showOutOfStock=0')
    expect(all.body.pagination.total).toBeGreaterThan(inStock.body.pagination.total)
  })
  it('kitap detayı ve 404', async () => {
    const r = await request(app).get('/api/books/suc-ve-ceza')
    expect(r.body.data.author.name).toContain('Dostoyevski')
    expect(r.body.data.categories.length).toBeGreaterThan(0)
    const nf = await request(app).get('/api/books/olmayan-kitap')
    expect(nf.status).toBe(404)
    expect(nf.body.error.message).toBe('Kitap bulunamadı.')
  })
  it('kategori ağacı, yazar, dizi, blog, katalog uçları', async () => {
    for (const url of ['/api/categories', '/api/authors', '/api/series', '/api/blog', '/api/catalogs', '/api/banners', '/api/new-books', '/api/reprints', '/api/recommendations', '/api/home']) {
      const r = await request(app).get(url)
      expect(r.status, url).toBe(200)
    }
    const y = await request(app).get('/api/authors/franz-kafka')
    expect(y.body.data.books.length).toBeGreaterThan(0)
  })
  it('çok satanlar dönem ve kategoriye göre', async () => {
    const r = await request(app).get('/api/best-sellers?period=haftalik&category=modern-klasikler&limit=5')
    expect(r.status).toBe(200)
    expect(r.body.data.length).toBeLessThanOrEqual(5)
    const bad = await request(app).get('/api/best-sellers?period=yanlis')
    expect(bad.status).toBe(400)
  })
})

describe('Yeni çıkanlar ve yazarlar sayfası uçları', () => {
  it('yeni çıkanlar bölümleri ve grup listesi', async () => {
    const r = await request(app).get('/api/new-books/sections')
    expect(r.status).toBe(200)
    expect(r.body.data.length).toBeGreaterThan(0)
    for (const s of r.body.data) {
      expect(s.books.length).toBeLessThanOrEqual(15)
      const dates = s.books.map((b: { slug: string }) => b.slug)
      expect(dates.length).toBe(new Set(dates).size)
    }
    const g = await request(app).get('/api/new-books?group=kurgu-disi&limit=5')
    expect(g.status).toBe(200)
    expect(g.body.pagination.limit).toBe(5)
    const bad = await request(app).get('/api/new-books?group=yok')
    expect(bad.status).toBe(400)
  })
  it('öne çıkan yazar listeleri', async () => {
    const r = await request(app).get('/api/authors/highlights')
    expect(r.status).toBe(200)
    expect(r.body.data.featured.length).toBeGreaterThan(0)
    expect(r.body.data.classics.every((a: { deathYear: number | null }) => typeof a.deathYear === 'number' && a.deathYear < 1950)).toBe(true)
  })
})

describe('Arama API', () => {
  it('Türkçe karakter ve büyük/küçük harf duyarsız arama', async () => {
    const r = await request(app).get('/api/search?q=SUC%20VE%20CEZA')
    expect(r.body.data.books[0].title).toBe('Suç ve Ceza')
  })
  it('ISBN ve yazar türünde arama', async () => {
    const book = (await request(app).get('/api/books/martin-eden')).body.data
    const r = await request(app).get(`/api/search?q=${book.isbn}&type=isbn`)
    expect(r.body.data.books[0].slug).toBe('martin-eden')
    const a = await request(app).get('/api/search?q=zweig&type=author')
    expect(a.body.data.books.every((b: { author: { name: string } }) => b.author.name === 'Stefan Zweig')).toBe(true)
  })
  it('öneriler ve sonuç bulunamadı', async () => {
    const s = await request(app).get('/api/search/suggestions?q=donus')
    expect(s.body.data.books.some((b: { title: string }) => b.title === 'Dönüşüm')).toBe(true)
    const e = await request(app).get('/api/search?q=qqqqzzzz')
    expect(e.body.data.pagination.total).toBe(0)
  })
})

describe('Sepet ve sipariş', () => {
  const address = { fullName: 'Ali Veli', phone: '0555 111 22 33', city: 'İstanbul', district: 'Kadıköy', line: 'Örnek Mah. Deneme Sok. No: 1' }
  const base = { contact: { fullName: 'Ali Veli', email: 'ali@ornek.com', phone: '05551112233' }, shippingAddress: address, billingSameAsShipping: true, carrier: 'yurtici', paymentMethod: 'kredi-karti', acceptTerms: true }

  it('sepet doğrulama stok fazlasını düzeltir', async () => {
    const book = (await request(app).get('/api/books/martin-eden')).body.data
    const r = await request(app).post('/api/cart/validate').send({ items: [{ bookId: book.id, quantity: book.stock + 50 }] })
    expect(r.body.data.lines[0].quantity).toBe(book.stock)
    expect(r.body.data.messages.length).toBe(1)
  })
  it('sipariş fiyatı sunucuda hesaplanır ve stok düşer', async () => {
    const book = (await request(app).get('/api/books/beyaz-geceler')).body.data
    const r = await request(app).post('/api/orders').send({ ...base, items: [{ bookId: book.id, quantity: 2, unitPrice: 0.01 }] })
    expect(r.status).toBe(201)
    expect(r.body.data.order.subtotal).toBeCloseTo(book.salePrice * 2, 2)
    expect(r.body.data.order.simulated).toBe(true)
    const after = (await request(app).get('/api/books/beyaz-geceler')).body.data
    expect(after.stock).toBe(book.stock - 2)
    const look = await request(app).get(`/api/orders/lookup?orderNo=${r.body.data.order.orderNo}&email=ali@ornek.com`)
    expect(look.status).toBe(200)
    const wrong = await request(app).get(`/api/orders/lookup?orderNo=${r.body.data.order.orderNo}&email=baska@ornek.com`)
    expect(wrong.status).toBe(404)
  })
  it('stoktan fazla sipariş reddedilir', async () => {
    const book = (await request(app).get('/api/books/martin-eden')).body.data
    const r = await request(app).post('/api/orders').send({ ...base, items: [{ bookId: book.id, quantity: book.stock + 1 }] })
    expect(r.status).toBe(409)
  })
  it('eksik alanlar Türkçe hata döndürür', async () => {
    const r = await request(app).post('/api/orders').send({ items: [] })
    expect(r.status).toBe(400)
    expect(r.body.error.fields.items).toBe('Sepetiniz boş.')
    expect(r.body.error.fields.acceptTerms).toBeDefined()
  })
})

describe('Yetkilendirme', () => {
  it('kullanıcı verileri jeton ister', async () => {
    expect((await request(app).get('/api/me/cart')).status).toBe(401)
    expect((await request(app).get('/api/me/cart').set('Authorization', 'Bearer sahte')).status).toBe(401)
  })
  it('sepet ve okuma listesi kullanıcıya özeldir', async () => {
    const book = (await request(app).get('/api/books/dava')).body.data
    await request(app).put('/api/me/cart').set('Authorization', `Bearer ${userToken}`).send({ items: [{ bookId: book.id, quantity: 2 }] })
    const mine = await request(app).get('/api/me/cart').set('Authorization', `Bearer ${userToken}`)
    expect(mine.body.data).toEqual([{ bookId: book.id, quantity: 2 }])
    const admins = await request(app).get('/api/me/cart').set('Authorization', `Bearer ${adminToken}`)
    expect(admins.body.data).toEqual([])
    const add = await request(app).post(`/api/me/reading-list/${book.id}`).set('Authorization', `Bearer ${userToken}`)
    expect(add.body.data.readingListCount).toBe(book.readingListCount + 1)
  })
  it('misafir sepeti girişte birleştirilir', async () => {
    const book = (await request(app).get('/api/books/dava')).body.data
    const r = await request(app).post('/api/me/cart/merge').set('Authorization', `Bearer ${userToken}`).send({ items: [{ bookId: book.id, quantity: 1 }] })
    expect(r.body.data).toEqual([{ bookId: book.id, quantity: 3 }])
  })
  it('normal kullanıcı yönetici uçlarına erişemez', async () => {
    expect((await request(app).get('/api/admin/stats')).status).toBe(401)
    expect((await request(app).get('/api/admin/stats').set('Authorization', `Bearer ${userToken}`)).status).toBe(403)
    expect((await request(app).get('/api/admin/stats').set('Authorization', `Bearer ${adminToken}`)).status).toBe(200)
  })
  it('yönetici kitap ekler, günceller ve siler', async () => {
    const meta = (await request(app).get('/api/admin/meta').set('Authorization', `Bearer ${adminToken}`)).body.data
    const body = { title: 'API Test Kitabı', isbn: '9786050009999', authorId: meta.authors[0].id, categoryIds: [meta.categories[0].id], listPrice: 100, salePrice: 80, stock: 5, pageCount: 100, publishDate: '2026-12-01' }
    const c = await request(app).post('/api/admin/books').set('Authorization', `Bearer ${adminToken}`).send(body)
    expect(c.status).toBe(201)
    expect(c.body.data.discountRate).toBe(20)
    const bad = await request(app).patch(`/api/admin/books/${c.body.data.id}/stock-price`).set('Authorization', `Bearer ${adminToken}`).send({ salePrice: 150 })
    expect(bad.status).toBe(400)
    const d = await request(app).delete(`/api/admin/books/${c.body.data.id}`).set('Authorization', `Bearer ${adminToken}`)
    expect(d.status).toBe(200)
  })
})
