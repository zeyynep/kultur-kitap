// Uçtan uca kullanıcı akışları (yerel Chrome + playwright-core).
// Önkoşul: API (4000) ve web (3000) çalışıyor olmalı. Kullanım: node tests/e2e/flows.mjs
import { chromium } from 'playwright-core'

const BASE = process.env.BASE || 'http://localhost:3000'
const ADMIN = { email: process.env.DEMO_ADMIN_EMAIL || 'admin@kulturkitap.test', password: process.env.DEMO_ADMIN_PASSWORD || 'Admin.12345' }
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const results = []
const errors = []

async function step(name, fn) {
  try {
    await fn()
    results.push(`ok   ${name}`)
  } catch (e) {
    results.push(`FAIL ${name}: ${e.message.split('\n')[0]}`)
  }
}
function newCtx(width = 1280) {
  return browser.newContext({ viewport: { width, height: 900 } })
}
async function watch(page) {
  page.on('pageerror', (e) => errors.push(`${page.url()} ${e.message}`))
  page.on('console', (m) => { if (m.type() === 'error' && !/status of 40[134]/.test(m.text())) errors.push(`${page.url()} ${m.text().slice(0, 160)}`) })
}
const assert = (cond, msg) => { if (!cond) throw new Error(msg) }

// 1) Misafir: sepete ekle → sepet → misafir ödeme → onay → sipariş takip
{
  const ctx = await newCtx()
  const page = await ctx.newPage()
  await watch(page)
  let orderNo = ''
  await step('Misafir: kitap detayından sepete ekleme', async () => {
    await page.goto(`${BASE}/kitap/martin-eden`, { waitUntil: 'networkidle' })
    await page.fill('#bd-qty', '2')
    await page.click('.bd__add button')
    await page.waitForSelector('.bd__add.is-added', { timeout: 8000 })
    await page.waitForFunction(() => document.querySelector('.mc__count')?.textContent?.trim() === '2', null, { timeout: 8000 })
  })
  await step('Misafir: listeden ikinci kitap ekleme ve sepet adet güncelleme', async () => {
    await page.goto(`${BASE}/kategori/modern-klasikler`, { waitUntil: 'networkidle' })
    await page.locator('.book-grid .book-card__add').first().click()
    await page.waitForFunction(() => document.querySelector('.mc__count')?.textContent?.trim() === '3', null, { timeout: 8000 })
    await page.goto(`${BASE}/sepet`, { waitUntil: 'networkidle' })
    await page.waitForSelector('.ci')
    assert((await page.locator('.ci').count()) === 2, 'sepette 2 satır bekleniyordu')
    await page.locator('.ci').first().locator('button[aria-label="Adedi artır"]').click()
    await page.waitForTimeout(600)
    const count = await page.evaluate(() => JSON.parse(localStorage.getItem('kk_guest_cart') || '[]').reduce((a, i) => a + i.quantity, 0))
    assert(count === 4, `localStorage adet ${count}`)
  })
  await step('Misafir: indirim kodu uygulama', async () => {
    await page.fill('#coupon', 'KITAP10')
    await page.click('.cart__coupon button[type=submit]')
    await page.waitForSelector('.cart__coupon-line', { timeout: 8000 })
  })
  await step('Misafir: ödeme ve sipariş onayı', async () => {
    await page.click('text=SEPETİ ONAYLA')
    await page.waitForURL('**/odeme')
    await page.click('text=Misafir Olarak Devam Et')
    await page.fill('#co-name', 'Ayşe Misafir')
    await page.fill('#co-email', 'ayse.misafir@ornek.com')
    await page.fill('#co-phone', '0555 111 22 33')
    await page.click('.co__add--wide')
    await page.fill('#af-name', 'Ayşe Misafir')
    await page.fill('#af-phone', '0555 111 22 33')
    await page.selectOption('#af-city', 'İzmir')
    await page.fill('#af-district', 'Konak')
    await page.fill('#af-line', 'Örnek Mahallesi Deneme Sokak No: 5 Daire: 3')
    await page.click('.modal button[type=submit]')
    await page.locator('.co__opt').nth(0).click()
    await page.locator('.co__opt').nth(3).click()
    await page.click('.co__terms .check__box')
    await page.click('.cs__submit')
    await page.click('.modal >> text=Siparişi Tamamla')
    await page.waitForURL('**/siparis-onay/**', { timeout: 15000 })
    await page.waitForSelector('.so__hero')
    orderNo = (await page.locator('.od__head strong').first().textContent()).trim()
    assert(/^KK\d+/.test(orderNo), `sipariş no ${orderNo}`)
    assert(await page.locator('.so__bank').count() === 1, 'havale bilgileri görünmeli')
  })
  await step('Misafir: sipariş takip sayfasından sorgulama', async () => {
    await page.goto(`${BASE}/siparis-takip`, { waitUntil: 'networkidle' })
    await page.fill('#st-no', orderNo)
    await page.fill('#st-email', 'ayse.misafir@ornek.com')
    await page.click('.st__form button[type=submit]')
    await page.waitForSelector('.st__result')
  })
  await step('Sepet boşken /odeme engellenir (cart-not-empty)', async () => {
    await page.goto(`${BASE}/odeme`, { waitUntil: 'networkidle' })
    await page.waitForURL('**/sepet', { timeout: 8000 })
  })
  await ctx.close()
}

// 2) Üye: kayıt → okuma listesi → misafir sepetinin birleşmesi → adres → sipariş → hesabım
{
  const ctx = await newCtx()
  const page = await ctx.newPage()
  await watch(page)
  const email = `uye${Date.now()}@ornek.com`
  await step('Korumalı sayfa: giriş yapmadan /hesabim → giriş sayfası', async () => {
    await page.goto(`${BASE}/hesabim`, { waitUntil: 'networkidle' })
    await page.waitForURL('**/uyelik/giris**', { timeout: 8000 })
  })
  await step('Giriş yapmadan okuma listesine ekleme giriş penceresini açar', async () => {
    await page.goto(`${BASE}/kitap/suc-ve-ceza`, { waitUntil: 'networkidle' })
    await page.click('.rl')
    await page.waitForSelector('.modal >> text=Üye Girişi', { timeout: 8000 })
    await page.keyboard.press('Escape')
  })
  await step('Misafir sepetine ekleme (birleştirme testi için)', async () => {
    await page.click('.bd__add button')
    await page.waitForSelector('.bd__add.is-added')
  })
  await step('Kayıt formu doğrulama hataları (Türkçe)', async () => {
    await page.goto(`${BASE}/uyelik/kayit`, { waitUntil: 'networkidle' })
    await page.click('.auth-card__form button[type=submit]')
    await page.waitForSelector('text=Ad soyad zorunludur.')
    await page.waitForSelector('text=E-posta zorunludur.')
  })
  await step('Üye kaydı', async () => {
    await page.fill('#k-name', 'Deneme Üye')
    await page.fill('#k-email', email)
    await page.fill('#k-pw', 'Sifre1234')
    await page.fill('#k-pw2', 'Sifre1234')
    await page.locator('.auth-card__form .check').first().click()
    await page.click('.auth-card__form button[type=submit]')
    await page.waitForSelector('.kr__done', { timeout: 10000 })
  })
  await step('E-posta doğrulama (demo bağlantısı)', async () => {
    await page.click('text=E-postamı doğrula')
    await page.waitForSelector('text=E-posta adresiniz doğrulandı', { timeout: 10000 })
  })
  await step('Misafir sepeti üye sepetiyle birleşti', async () => {
    await page.goto(`${BASE}/sepet`, { waitUntil: 'networkidle' })
    await page.waitForSelector('.ci', { timeout: 8000 })
    assert((await page.locator('.ci').count()) === 1, 'birleşmiş sepette 1 satır olmalı')
  })
  await step('Okuma listesine ekleme ve okuma listem sayfası', async () => {
    await page.goto(`${BASE}/kitap/beyaz-geceler`, { waitUntil: 'networkidle' })
    await page.click('.rl')
    await page.waitForSelector('.rl.is-on', { timeout: 8000 })
    await page.goto(`${BASE}/hesabim/okuma-listem`, { waitUntil: 'networkidle' })
    await page.waitForSelector('.rl__item >> text=Beyaz Geceler')
  })
  await step('Adres ekleme (hesabım)', async () => {
    await page.goto(`${BASE}/hesabim/adresler`, { waitUntil: 'networkidle' })
    await page.click('text=Yeni Adres Ekle')
    await page.fill('#af-name', 'Deneme Üye')
    await page.fill('#af-phone', '0532 000 11 22')
    await page.selectOption('#af-city', 'Ankara')
    await page.fill('#af-district', 'Çankaya')
    await page.fill('#af-line', 'Kızılay Mahallesi Kitap Caddesi No: 10')
    await page.click('.modal button[type=submit]')
    await page.waitForSelector('.addr', { timeout: 8000 })
  })
  await step('Üye siparişi (kredi kartı simülasyonu)', async () => {
    await page.goto(`${BASE}/odeme`, { waitUntil: 'networkidle' })
    await page.waitForSelector('.co__addresses .addr--selected', { timeout: 8000 })
    await page.fill('#co-phone', '0532 000 11 22')
    await page.locator('.co__opt').nth(1).click()
    await page.locator('.co__opt').nth(2).click()
    await page.click('.co__terms .check__box')
    await page.click('.cs__submit')
    await page.click('.modal >> text=Siparişi Tamamla')
    await page.waitForURL('**/siparis-onay/**', { timeout: 15000 })
  })
  await step('Hesabım > Siparişlerim listesinde sipariş görünür', async () => {
    await page.goto(`${BASE}/hesabim/siparisler`, { waitUntil: 'networkidle' })
    await page.waitForSelector('.sp__item', { timeout: 8000 })
  })
  await step('Normal kullanıcı /admin sayfasına erişemez', async () => {
    await page.goto(`${BASE}/admin`, { waitUntil: 'networkidle' })
    await page.waitForSelector('.toast--error >> text=erişim yetkiniz yok', { timeout: 8000 })
    assert(!page.url().includes('/admin'), 'admin sayfasında kalmamalı')
    const r = await page.request.get(`${BASE}/api/admin/stats`)
    assert(r.status() === 401, 'jetonsuz admin API 401 dönmeli')
  })
  await step('Çıkış yapma', async () => {
    await page.goto(`${BASE}/hesabim`, { waitUntil: 'networkidle' })
    await page.click('.an__logout')
    await page.waitForURL(`${BASE}/`, { timeout: 8000 })
  })
  await ctx.close()
}

// 3) Arama ve sıralama
{
  const ctx = await newCtx()
  const page = await ctx.newPage()
  await watch(page)
  await step('Header araması: anlık öneri + Türkçe karakter duyarsız', async () => {
    await page.goto(BASE, { waitUntil: 'networkidle' })
    // ≥1200px: arama kutusu header'da görünür; daha dar ekranlarda büyüteç düğmesiyle açılır
    const inline = page.locator('.hdr__inline-search .sb__input')
    const input = (await inline.isVisible()) ? inline : page.locator('#hdr-search .sb__input')
    if (!(await inline.isVisible())) await page.click('button[aria-label="Arama"]')
    await input.fill('donusum')
    await page.waitForSelector('.sb__opt >> text=Dönüşüm', { timeout: 8000 })
    await page.keyboard.press('Enter')
    await page.waitForURL('**/arama?q=donusum**')
    await page.waitForSelector('.book-card >> text=Dönüşüm')
  })
  await step('Sıralama fiyata göre artan ve URL\'de korunur', async () => {
    await page.goto(`${BASE}/kategori/modern-klasikler`, { waitUntil: 'networkidle' })
    await page.click('.sort__trigger')
    await page.locator('.sort__opt').nth(2).click()
    await page.waitForURL('**sort=price-asc**')
    await page.reload({ waitUntil: 'networkidle' })
    const prices = await page.$$eval('.book-grid .price', (els) => els.map((e) => Number(e.getAttribute('aria-label').split(' ')[0])))
    assert(prices.length > 3 && prices.every((p, i) => i === 0 || p >= prices[i - 1]), `sıralama hatalı ${prices.join(',')}`)
  })
  await ctx.close()
}

// 4) Yönetici paneli
{
  const ctx = await newCtx()
  const page = await ctx.newPage()
  await watch(page)
  await step('Yönetici girişi ve dashboard', async () => {
    await page.goto(`${BASE}/uyelik/giris?redirect=/admin`, { waitUntil: 'networkidle' })
    await page.fill('#g-email', ADMIN.email)
    await page.fill('#g-pw', ADMIN.password)
    await page.click('.auth-card__form button[type=submit]')
    await page.waitForURL('**/admin', { timeout: 10000 })
    await page.waitForSelector('text=Toplam Satış Tutarı')
  })
  await step('Yönetici: kitap stok/fiyat hızlı güncelleme', async () => {
    await page.goto(`${BASE}/admin/kitaplar?q=martin`, { waitUntil: 'networkidle' })
    const stock = page.locator('.ak__num--s').first()
    await stock.fill('77')
    await page.click('text=Kaydet')
    await page.waitForSelector('.toast--success', { timeout: 8000 })
  })
  await step('Yönetici: yeni kitap ekleme', async () => {
    await page.goto(`${BASE}/admin/kitaplar/yeni`, { waitUntil: 'networkidle' })
    await page.waitForSelector('#b-author option:nth-child(3)', { state: 'attached' })
    const stamp = Date.now().toString().slice(-6)
    await page.fill('#b-title', `Test Kitabı ${stamp}`)
    await page.fill('#b-isbn', `9786059${stamp}`)
    await page.selectOption('#b-author', { index: 1 })
    await page.locator('.ab__cats .check').first().click()
    await page.fill('#b-lp', '200')
    await page.fill('#b-sp', '150')
    await page.fill('#b-stock', '10')
    await page.fill('#b-pages', '120')
    await page.click('text=Kitabı Ekle')
    await page.waitForURL(/\/admin\/kitaplar\/bk-/, { timeout: 10000 })
    const r = await page.request.get(`${BASE}/api/books/test-kitabi-${stamp}`)
    assert(r.status() === 200, 'yeni kitap API’de bulunamadı')
  })
  await step('Yönetici: sipariş durumunu güncelleme', async () => {
    await page.goto(`${BASE}/admin/siparisler`, { waitUntil: 'networkidle' })
    await page.locator('text=Detay').first().click()
    await page.waitForSelector('.asd__form select')
    await page.selectOption('.asd__form select', 'hazirlaniyor')
    await page.click('text=Durumu Güncelle')
    await page.waitForSelector('.toast--success', { timeout: 8000 })
  })
  await step('Yönetici: kategori ve içerik yönetimi sayfaları', async () => {
    await page.goto(`${BASE}/admin/kategoriler`, { waitUntil: 'networkidle' })
    await page.waitForSelector('text=Modern Klasikler')
    await page.goto(`${BASE}/admin/icerik`, { waitUntil: 'networkidle' })
    await page.waitForSelector('text=Çok Satan Kitaplarımız')
    await page.click('text=Listeleri Kaydet')
    await page.waitForSelector('.toast--success', { timeout: 8000 })
  })
  await ctx.close()
}

await browser.close()
console.log(results.join('\n'))
if (errors.length) console.log(`\nKonsol hataları:\n${[...new Set(errors)].slice(0, 20).join('\n')}`)
const failed = results.filter((r) => r.startsWith('FAIL')).length
console.log(failed ? `\n${failed} adım başarısız` : '\nTüm akışlar başarılı')
process.exit(failed || errors.length ? 1 : 0)
