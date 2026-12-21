# Kültür Kitap Yayınları — İş Kültür Web Deneyiminin Eğitim Amaçlı Yeniden Oluşturulması

Web Programlama dersi dönem projesi. Referans alınan site: **https://www.iskultur.com.tr/**

Projede referans sitenin sayfa düzeni, header/footer yapısı, kitap kartları, kategori ve detay sayfaları, sepet ve ödeme akışı mümkün olduğunca aynı şekilde yeniden oluşturuldu. **Fikri mülkiyet nedeniyle** gerçek logo, kitap kapakları, fotoğraflar ve tanıtım metinleri kullanılmadı. Kurum adı kurgusaldır (**Kültür Kitap Yayınları**), kapaklar programatik olarak üretilmiş özgün SVG'lerdir ve iletişim bilgileri örnektir. Ödemeler **simülasyondur**; kart bilgisi istenmez ve saklanmaz.

Referans analizi: [REFERENCE-ANALYSIS.md](REFERENCE-ANALYSIS.md) · Sayfalar: [PAGE-INVENTORY.md](PAGE-INVENTORY.md) · Bileşenler: [COMPONENT-INVENTORY.md](COMPONENT-INVENTORY.md) · Etkileşimler: [INTERACTION-INVENTORY.md](INTERACTION-INVENTORY.md) · Plan: [DEVELOPMENT-PLAN.md](DEVELOPMENT-PLAN.md) · Kurallar: [AGENTS.md](AGENTS.md) · Yapay zekâ günlüğü: [AI-LOG.md](AI-LOG.md)

## Kullanılan teknolojiler
Nuxt 3 (SSR/SSG/CSR, Nitro) · Vue 3 Composition API · Vue Router · TypeScript (strict) · Pinia · Express 5 (TypeScript, `tsx`) · Firebase Authentication · Cloud Firestore (Firebase Admin SDK) · yerel JSON API verisi · Vitest + Supertest · playwright-core (yerel Chrome ile E2E) · ESLint (@nuxt/eslint)

## Kurulum
Gereksinim: **Node.js 20.12+** (önerilen 22), npm.

```bash
npm install
cp .env.example .env      # isteğe bağlı: Firebase anahtarları girilmezse demo modunda çalışır
```

## Çalıştırma
```bash
npm run dev               # Express API (http://localhost:4000) + Nuxt (http://localhost:3000) birlikte
```
Ayrı ayrı: `npm run api:dev` ve `npm run web:dev`.

Production:
```bash
npm run build             # Nuxt derlemesi + SSG sayfalarının ön üretimi
npm start                 # API + .output/server/index.mjs
```

### Demo hesapları (yalnızca Firebase yapılandırılmamışken)
| Rol | E-posta | Şifre |
|---|---|---|
| Yönetici | `admin@kulturkitap.test` | `Admin.12345` (`.env` → `DEMO_ADMIN_*` ile değiştirilebilir) |
| Müşteri | `/uyelik/kayit` sayfasından oluşturulur | — |

İndirim kodları: `KITAP10` (%10), `OKUMA50` (300 TL üzeri 50 TL).
Veriyi sıfırlamak için: `npm run api:reset` (çalışma kopyası `server-api/data/runtime` silinir, ilk açılışta tohum veriden yeniden oluşur).

## Firebase kurulumu
1. Firebase Console'da proje oluşturun; **Authentication → E-posta/Şifre** sağlayıcısını ve **Firestore Database**'i etkinleştirin.
2. *Proje ayarları → Web uygulaması* değerlerini `.env` içindeki `NUXT_PUBLIC_FIREBASE_*` alanlarına yazın.
3. *Proje ayarları → Hizmet hesapları → Yeni özel anahtar* ile indirilen JSON'dan `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` alanlarını doldurun (anahtardaki satır sonları `\n` olarak kalabilir).
4. Yönetici: `FIREBASE_ADMIN_EMAILS=siz@ornek.com` yazın veya kullanıcıya `admin: true` custom claim verin.
5. Güvenlik kuralları: `npx firebase-tools deploy --only firestore:rules,firestore:indexes` (`firestore.rules`, `firestore.indexes.json`).
6. Şifre sıfırlama ve doğrulama e-postalarındaki eylem bağlantısını `https://<site>/uyelik/sifre` ve `/uyelik/dogrula` sayfalarına yönlendirebilirsiniz (Authentication → Templates → Action URL).

Kullanılan Firestore koleksiyonları: `users`, `carts`, `readingLists`, `addresses`, `orders`, `messages`.
İstemci ile API yapılandırması uyuşmazsa (örneğin yalnızca biri Firebase ayarlıysa) arayüzde açık bir uyarı gösterilir.

## Express API kurulumu
`server-api/` bağımsız bir Express uygulamasıdır (`npm run api:dev`, varsayılan port `4000`, `API_PORT` ile değişir). Nuxt, `/api/**` isteklerini `NUXT_API_BASE` adresine aktarır.

| Grup | Uç noktalar (örnek) |
|---|---|
| Katalog | `GET /api/books?category=&author=&series=&translator=&minPrice=&maxPrice=&inStock=&showOutOfStock=&tag=&sort=&page=&limit=`, `GET /api/books/:slug`, `GET /api/books/:slug/related`, `POST /api/books/batch` |
| Kategori/yazar/dizi | `GET /api/categories`, `/api/categories/:slug`, `/api/categories/:slug/featured`, `/api/authors`, `/api/authors/:slug`, `/api/translators`, `/api/series`, `/api/series/:slug` |
| Arama | `GET /api/search?q=&type=all\|title\|author\|isbn\|keyword\|series\|category\|translator&sort=&page=`, `GET /api/search/suggestions?q=` |
| Listeler | `/api/home`, `/api/best-sellers?period=gunluk\|haftalik\|aylik\|yillik\|tumu&category=`, `/api/new-books`, `/api/reprints`, `/api/recommendations`, `/api/reading-list-favorites` |
| İçerik | `/api/blog`, `/api/blog/:slug`, `/api/catalogs`, `/api/banners`, `/api/campaigns`, `POST /api/contact`, `/api/job-applications`, `/api/newsletter` |
| Üyelik | `POST /api/auth/register\|login\|password-reset/*\|verify-email/*` (demo modu), `GET /api/auth/me` |
| Kullanıcı (jeton) | `/api/me/profile`, `/api/me/cart` (+`/merge`), `/api/me/reading-list/:bookId`, `/api/me/addresses`, `/api/me/orders` |
| Sipariş | `POST /api/cart/validate`, `POST /api/orders`, `GET /api/orders/lookup` |
| Yönetim (admin) | `/api/admin/stats`, `/books`, `/categories`, `/authors`, `/orders`, `/users`, `/content/*`, `/blog`, `/uploads` |

## Klasör yapısı
```
components/{atoms,molecules,organisms}   Atomic Design bileşenleri
layouts/                                  default, auth, account, checkout, admin
pages/                                    55 sayfa (dinamik: kitap/[slug], kategori/[slug]/[alt], yazar/[slug], dizi/[slug], blog/[slug], hesabim/siparisler/[id], admin/kitaplar/[id] …)
stores/  composables/  middleware/  utils/  types/  plugins/  content/
server/                                   Nitro: /api vekili, sitemap.xml, önbellek middleware'i
server-api/{data,routes,controllers,middleware,services,lib}   Express API
scripts/                                  veri, kapak ve PDF katalog üreticileri, ekran görüntüsü betiği
tests/{unit,api,e2e}                      Vitest ve uçtan uca testler
public/                                   özgün kapaklar, blog görselleri, PDF kataloglar, robots.txt
```

## Sayfa listesi ve render dağılımı
Ayrıntılı liste: [PAGE-INVENTORY.md](PAGE-INVENTORY.md).

| Strateji | Sayfalar |
|---|---|
| **SSR** | `/`, `/kitaplar`, `/kategori/**`, `/kitap/[slug]`, `/yazarlar`, `/yazar/[slug]`, `/diziler`, `/dizi/[slug]`, `/arama`, `/cok-satanlar`, `/yeni-cikanlar`, `/tekrar-baskilar`, `/kitapcilarimiz-oneriyor`, `/okuma-listesinin-favorileri`, `/blog/**`, `/iletisim`, `/insan-kaynaklari`, `/katalog`, `/siparis-takip` |
| **SSG** (derlemede üretilir) | `/hakkimizda`, `/about-us`, `/satis-ve-iade-hakkinda`, `/gizlilik-politikasi`, `/kullanim-kosullari`, `/mesafeli-satis-sozlesmesi`, `/on-bilgilendirme-formu`, `/kargo-bilgilendirme`, `/sik-sorulan-sorular`, `/kisisel-verilerin-korunmasi`, `/islem-rehberi` |
| **CSR** (`ssr: false`, `cache-control: private, no-store`) | `/sepet`, `/odeme`, `/siparis-onay/**`, `/hesabim/**`, `/uyelik/**`, `/admin/**` |

## Atomic Design
18 atom, 21 molecule, 25 organism, 5 layout. Ayrıntılar: [COMPONENT-INVENTORY.md](COMPONENT-INVENTORY.md).

## Yönetim paneli
`/admin` (yönetici hesabıyla). Dashboard (kitap/kategori/sipariş/kullanıcı sayıları, toplam satış, düşük stok), kitap ekleme/düzenleme/silme, hızlı fiyat ve stok güncelleme, kapak yükleme, kategori ve alt kategori, yazar, sipariş durumu (iptalde stok iadesi), kullanıcılar ve içerik yönetimi (ana sayfa listeleri, Kitapçılarımız Öneriyor, bannerlar, kampanyalar, blog). Yetki her istekte API'de doğrulanır.

## Test komutları
```bash
npm test             # Vitest: 28 birim + API testi (geçici veri klasörüyle)
npm run typecheck    # vue-tsc (Nuxt) + Express API tsc
npm run lint         # ESLint
npm run build        # production derlemesi
npm run test:e2e     # sunucular çalışırken: sayfa duman testi (1280/390 px) + 26 adımlık kullanıcı akışı
```
E2E testleri `/usr/bin/google-chrome` kullanır; farklı bir yol için `CHROME_PATH` ortam değişkenini verin.

## Bilinen eksikler
- **Firebase modu** gerçek bir Firebase projesiyle bu ortamda test edilemedi; kod Firebase SDK'larına göre yazıldı, demo modu uçtan uca test edildi.
- Demo modunda e-posta gönderilmez; doğrulama ve şifre sıfırlama bağlantıları ekranda gösterilir.
- Referanstaki "İş Çocuk" alt sitesi, "Kitap Yorumları" sayfası, "Tadımlık" PDF önizleme ve kitapçı yorumları kapsam dışıdır.
- Katalog verisi (kitap, kategori, yazar, blog) Firestore'a değil, Express API'nin JSON dosyalarına yazılır (ödevde "yerel JSON API" istendiği için). Kullanıcıya özel veriler Firestore'dadır.
- Referansta arama türü seçimi ve kayıt formu alanları doğrulanamadı; bu kısımlar makul varsayımlarla tasarlandı ve [EKLENDİ] olarak belgelendi.
- Mobil uygulama rozetleri ve sosyal medya ikonları bağlantısızdır (örnek proje).
