// Tüm önemli sayfaları gezip HTTP durumu, konsol hatası ve yatay taşmayı kontrol eder.
// Kullanım: BASE=http://localhost:3000 node tests/e2e/smoke.mjs [genişlik]
import { chromium } from 'playwright-core'

const BASE = process.env.BASE || 'http://localhost:3000'
const width = Number(process.argv[2] || 1280)
const pages = [
  '/', '/kitabevleri', '/kitabevleri/bursa-osmangazi', '/yazarlar?harf=S', '/yeni-cikanlar?grup=kurgu', '/kitaplar', '/kitaplar?sort=price-asc&page=2', '/kategori/modern-klasikler', '/kategori/modern-klasikler?view=haftalik',
  '/kategori/modern-klasikler/roman-modern-klasikler', '/kitap/suc-ve-ceza', '/kitap/martin-eden', '/yazarlar', '/yazar/franz-kafka',
  '/yazar/ayse-demirel', '/diziler', '/dizi/modern-klasikler-dizisi', '/arama?q=suc%20ve%20ceza', '/arama?q=xyzxyz', '/cok-satanlar',
  '/cok-satanlar?view=yillik&kategori=modern-klasikler', '/yeni-cikanlar', '/tekrar-baskilar', '/kitapcilarimiz-oneriyor',
  '/okuma-listesinin-favorileri', '/sepet', '/siparis-takip', '/uyelik/giris', '/uyelik/kayit', '/uyelik/sifre', '/hakkimizda',
  '/about-us', '/iletisim', '/insan-kaynaklari', '/katalog', '/blog', '/blog/klasikleri-neden-yeniden-okumaliyiz',
  '/satis-ve-iade-hakkinda', '/gizlilik-politikasi', '/kullanim-kosullari', '/mesafeli-satis-sozlesmesi', '/kargo-bilgilendirme',
  '/sik-sorulan-sorular', '/islem-rehberi', '/kisisel-verilerin-korunmasi', '/on-bilgilendirme-formu', '/olmayan-sayfa', '/kitap/olmayan-kitap'
]
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const ctx = await browser.newContext({ viewport: { width, height: 900 } })
let failures = 0
for (const path of pages) {
  const page = await ctx.newPage()
  const errs = []
  page.on('pageerror', (e) => errs.push(`pageerror ${e.message}`))
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource.*404/.test(m.text())) errs.push(m.text().slice(0, 200)) })
  const res = await page.goto(BASE + path, { waitUntil: 'networkidle' }).catch((e) => ({ status: () => `ERR ${e.message}` }))
  await page.waitForTimeout(300)
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth).catch(() => 0)
  const status = res.status()
  const expect404 = path.includes('olmayan')
  const bad = (expect404 ? status !== 404 : status !== 200) || errs.length || overflow > 1
  if (bad) failures++
  console.log(`${bad ? 'FAIL' : 'ok  '} ${status} ${path}${overflow > 1 ? ` overflow=${overflow}` : ''}${errs.length ? `\n     ${errs.join('\n     ')}` : ''}`)
  await page.close()
}
await browser.close()
console.log(failures ? `\n${failures} sayfada sorun var` : '\nTüm sayfalar sorunsuz')
process.exit(failures ? 1 : 0)
