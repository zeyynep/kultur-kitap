# Kültür Kitap Yayınları — İş Kültür Web Deneyiminin Eğitim Amaçlı Yeniden Oluşturulması

Web Programlama dersi dönem projesi. Referans alınan site: **https://www.iskultur.com.tr/**

Referans site; kitap kataloğu, kategori yapısı, arama, üyelik, sepet ve sipariş işlemleri gibi kapsamlı e-ticaret özelliklerine sahip olduğu için tercih edilmiştir.

Projede referans sitenin sayfa düzeni, header/footer yapısı, kitap kartları, kategori ve detay sayfaları, sepet ve ödeme akışı incelenerek eğitim amaçlı bir kitap satış sitesi geliştirilmiştir. **Fikri mülkiyet nedeniyle** gerçek logo, kitap kapakları, fotoğraflar ve tanıtım metinleri kullanılmamıştır. Kurum adı kurgusaldır (**Kültür Kitap Yayınları**), kapaklar programatik olarak üretilmiş özgün SVG'lerdir ve iletişim bilgileri örnektir. Ödemeler **simülasyondur**; kart bilgisi istenmez ve saklanmaz.

Referans analizi: [REFERENCE-ANALYSIS.md](REFERENCE-ANALYSIS.md) · Sayfalar: [PAGE-INVENTORY.md](PAGE-INVENTORY.md) · Bileşenler: [COMPONENT-INVENTORY.md](COMPONENT-INVENTORY.md) · Etkileşimler: [INTERACTION-INVENTORY.md](INTERACTION-INVENTORY.md) · Plan: [DEVELOPMENT-PLAN.md](DEVELOPMENT-PLAN.md) · Kurallar: [AGENTS.md](AGENTS.md) · Yapay zekâ günlüğü: [AI-LOG.md](AI-LOG.md)

## Kullanılan teknolojiler

Nuxt 3 (SSR/SSG/CSR, Nitro) · Vue 3 Composition API · Vue Router · TypeScript (strict) · Pinia · Express 5 (TypeScript, tsx) · Firebase Authentication · Cloud Firestore (Firebase Admin SDK) · yerel JSON API verisi · Vitest + Supertest · playwright-core · ESLint (@nuxt/eslint)

## Kurulum

Gereksinim: **Node.js 22.13 veya üzeri 22.x sürümü ya da Node.js 24**, npm.

```bash
npm install
```

Windows CMD:

```cmd
if not exist .env copy .env.example .env
```

Linux/macOS:

```bash
[ -f .env ] || cp .env.example .env
```

Firebase anahtarları girilmediğinde uygulama demo modunda çalışır. Gerçek Firebase bağlantısı için .env dosyasındaki ilgili alanlar doldurulmalıdır.

Gizli anahtar içeren .env dosyası ve Firebase hizmet hesabı JSON dosyası Git deposuna veya proje teslim dosyasına eklenmemelidir.

## Çalıştırma

```bash
npm run dev
```

Express API (http://localhost:4000) ve Nuxt (http://localhost:3000) birlikte çalıştırılır.

Ayrı ayrı çalıştırmak için:

```bash
npm run api:dev
npm run web:dev
```

Bu komutlar iki ayrı terminalde çalıştırılır.

Production derlemesi:

```bash
npm run build
```

Ön üretim sırasında gerekli olması halinde Express API ayrı bir terminalde çalıştırılmalıdır.

Derleme tamamlandıktan ve önceki API işlemi durdurulduktan sonra:

```bash
npm start
```

### Demo hesapları (yalnızca Firebase yapılandırılmamışken)

| Rol | E-posta | Şifre |
|---|---|---|
| Yönetici | admin@kulturkitap.test | Admin.12345 |
| Müşteri | /uyelik/kayit sayfasından oluşturulur | — |

Demo yönetici bilgileri .env dosyasındaki DEMO_ADMIN_* alanlarından değiştirilebilir.

İndirim kodları: KITAP10 (%10), OKUMA50 (300 TL üzeri 50 TL).

Yerel verileri sıfırlamak için:

```bash
npm run api:reset
```

Bu komut server-api/data/runtime klasöründeki yerel çalışma verilerini siler. İlk açılışta katalog verileri örnek JSON dosyalarından yeniden oluşturulur. Normal kurulum için sıfırlama gerekli değildir.

## Firebase kurulumu

1. Firebase Console'da proje oluşturun; Authentication → E-posta/Şifre sağlayıcısını ve Cloud Firestore veritabanını etkinleştirin.
2. Proje ayarları → Web uygulaması değerlerini .env içindeki NUXT_PUBLIC_FIREBASE_* alanlarına yazın.
3. Proje ayarları → Hizmet hesapları → Yeni özel anahtar ile indirilen JSON dosyasından FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL ve FIREBASE_PRIVATE_KEY alanlarını doldurun.
4. Yönetici yetkisi için Firebase Console üzerinden doğrulanmış kullanıcının Firestore users koleksiyonundaki role alanı, yetkili proje yöneticisi tarafından admin olarak belirlenebilir.
5. Kullanıcı verilerine uygulama içerisinden erişim Express API ve Firebase Admin SDK üzerinden sağlanır. Firestore'a doğrudan istemci erişimi kısıtlanır. Mevcut canlı güvenlik kuralları, depodaki firestore.rules dosyası incelenmeden değiştirilmemelidir.
6. E-posta doğrulama ve şifre sıfırlama işlemleri Firebase Authentication üzerinden gerçekleştirilir.

Kodda desteklenen Firestore koleksiyonları: users, carts, readingLists, addresses, orders, messages.

Gerçek Firebase projesinde kayıtları gözlemlenen koleksiyonlar:

- users: Kullanıcı bilgileri
- carts: Sepet verileri
- readingLists: Okuma listeleri
- addresses: Kullanıcı adresleri
- orders: Sipariş bilgileri

İstemci ile API yapılandırması uyuşmazsa arayüzde bilgilendirme mesajı gösterilir.

Firebase bağlantısının durumunu kontrol etmek için:

http://localhost:4000/api/config

Gerçek Firebase modunda authMode değeri firebase, dataBackend değeri firestore olarak görünür.

### Gerçek Firebase testleri

Firebase kurulumu tamamlandıktan sonra aşağıdaki işlemler manuel olarak test edilmiştir:

- Kullanıcı kaydı oluşturma
- E-posta doğrulama
- Kullanıcı girişi
- Şifre sıfırlama
- Yeni şifre ile giriş
- Sepet verilerinin Firestore'a kaydedilmesi
- Okuma listesi işlemleri
- Adres oluşturma
- Sipariş oluşturma ve Firestore'a kaydetme
- Yetkili hesapla yönetim paneline giriş
- Oturum açılmamış yönetim API isteğinin reddedilmesi

Temel Firebase işlemleri başarıyla doğrulanmıştır. Otomatik uçtan uca testler demo modunda geliştirilmiştir.

## Express API kurulumu

server-api/ bağımsız bir Express uygulamasıdır. Varsayılan port 4000 olup API_PORT ortam değişkeni ile değiştirilebilir.

Nuxt, /api/** isteklerini NUXT_API_BASE adresine aktarır.

Projede toplam 85 API rota tanımı bulunmaktadır.

| Grup | Uç noktalar (örnek) |
|---|---|
| Katalog | GET /api/books, GET /api/books/:slug, GET /api/books/:slug/related, POST /api/books/batch |
| Kategori/yazar/dizi | GET /api/categories, /api/categories/:slug, /api/categories/:slug/featured, /api/authors, /api/authors/:slug, /api/translators, /api/series, /api/series/:slug |
| Arama | GET /api/search?q=, GET /api/search/suggestions?q= |
| Listeler | /api/home, /api/best-sellers, /api/new-books, /api/new-books/sections, /api/reprints, /api/recommendations, /api/reading-list-favorites |
| İçerik | /api/blog, /api/blog/:slug, /api/catalogs, /api/banners, /api/campaigns, POST /api/contact, /api/job-applications, /api/newsletter |
| Üyelik | POST /api/auth/register, /api/auth/login, /api/auth/password-reset/*, /api/auth/verify-email/* (demo modu), GET /api/auth/me |
| Kullanıcı (jeton) | /api/me/profile, /api/me/cart, /api/me/cart/merge, /api/me/reading-list, /api/me/reading-list/:bookId, /api/me/addresses, /api/me/orders |
| Sipariş | POST /api/cart/validate, POST /api/orders, GET /api/orders/lookup |
| Yönetim (admin) | /api/admin/stats, /api/admin/books, /api/admin/categories, /api/admin/authors, /api/admin/orders, /api/admin/users, /api/admin/content/*, /api/admin/blog, /api/admin/uploads |

API üzerindeki filtreleme, sıralama, arama ve sayfalama işlemleri sunucu tarafında gerçekleştirilir. Kullanıcıya özel ve yönetici işlemlerinde kimlik doğrulama ve yetki kontrolü yapılır.

## Veri katmanı

Projede iki farklı veri kaynağı kullanılmıştır.

**Express ve yerel JSON:**

- 109 kitap
- 65 kategori
- Yazar ve çevirmen bilgileri
- Kitap dizileri
- Kampanyalar ve bannerlar
- Blog içerikleri
- Katalog verileri

**Firebase:**

- Kullanıcı kimlik doğrulaması
- Kullanıcı profili
- Sepet
- Okuma listesi
- Adres bilgileri
- Sipariş bilgileri

Katalog verileri proje gereksinimlerine uygun olarak Express API üzerinden yerel JSON dosyalarından sunulur. Kullanıcıya özel veriler Firebase yapılandırıldığında Cloud Firestore'da saklanır.

## Klasör yapısı

```text
components/
  atoms/           Temel arayüz bileşenleri
  molecules/       Birleşik bileşenler
  organisms/       Büyük arayüz bölümleri

layouts/           default, auth, account, checkout, admin
pages/             57 sayfa ve dinamik rotalar
stores/            Pinia store'ları
composables/       Ortak iş mantığı
middleware/        Route middleware
utils/             Yardımcı fonksiyonlar
types/             TypeScript tipleri
plugins/           Nuxt ve Firebase eklentileri
content/           İçerik dosyaları
server/            Nitro API vekili ve sitemap
server-api/        Express API uygulaması
  data/seed/       Örnek JSON katalog verileri
scripts/           Veri ve görsel üretim betikleri
tests/             Birim, API ve uçtan uca testler
public/            Özgün görseller ve PDF kataloglar
docs/              Proje belgeleri ve rapor
```

## Sayfa listesi ve render dağılımı

Ayrıntılı liste: [PAGE-INVENTORY.md](PAGE-INVENTORY.md).

| Strateji | Sayfalar |
|---|---|
| **SSR** | /, /kitaplar, /kategori/**, /kitap/[slug], /yazarlar, /yazar/[slug], /diziler, /dizi/[slug], /arama, /cok-satanlar, /yeni-cikanlar, /tekrar-baskilar, /kitapcilarimiz-oneriyor, /okuma-listesinin-favorileri, /blog/**, /kitabevleri/[slug], /iletisim, /insan-kaynaklari, /katalog, /siparis-takip |
| **SSG** | /hakkimizda, /kitabevleri, /about-us, /satis-ve-iade-hakkinda, /gizlilik-politikasi, /kullanim-kosullari, /mesafeli-satis-sozlesmesi, /on-bilgilendirme-formu, /kargo-bilgilendirme, /sik-sorulan-sorular, /kisisel-verilerin-korunmasi, /islem-rehberi |
| **CSR** | /sepet, /odeme, /siparis-onay/**, /hesabim, /hesabim/**, /uyelik/**, /admin, /admin/** |

### Render stratejilerinin seçim gerekçeleri

- **SSR:** Arama motoru görünürlüğü ve ilk yükleme performansı önemli olan katalog ve içerik sayfalarında kullanılmıştır.
- **SSG:** İçeriği sık değişmeyen kurumsal ve yasal sayfalarda kullanılmıştır.
- **CSR:** Oturum, kullanıcı bilgileri ve etkileşimli işlemler içeren sepet, ödeme, hesap ve yönetim sayfalarında kullanılmıştır.

Kullanıcıya özel sayfalarda cache-control: private, no-store uygulanır.

## Atomic Design

| Yapı | Sayı |
|---|---:|
| Sayfa | 57 |
| Atom | 19 |
| Molecule | 24 |
| Organism | 27 |
| Layout | 5 |
| Pinia store | 8 |
| Composable | 14 |
| Route middleware | 4 |

Ayrıntılar: [COMPONENT-INVENTORY.md](COMPONENT-INVENTORY.md).

Bileşen mimarisi, yeniden kullanılabilirlik ve bakım kolaylığı amacıyla Atomic Design katmanlarına ayrılmıştır. Ortak iş mantığı composable ve store yapılarıyla yönetilmektedir.

## Öne çıkan özellikler

- Responsive masaüstü, tablet ve mobil tasarım
- Türkçe karakter duyarsız anlık arama
- Kitap filtreleme, sıralama ve sayfalama
- Kategori ve yazar sayfaları
- Kitap detayları ve ilgili kitap önerileri
- Okuma listesi
- Misafir ve üye sepeti
- Giriş sırasında sepet birleştirme
- Fiyat ve stok doğrulaması
- İndirim kodu uygulama
- Çok adımlı ödeme simülasyonu
- Sipariş oluşturma ve sipariş takibi
- Firebase Authentication ile üyelik
- Cloud Firestore veri kayıtları
- Blog ve ilgili kitap önerileri
- Yönetim paneli
- Sitemap, meta etiketleri ve SEO

## Yönetim paneli

/admin adresi üzerinden yönetici hesabıyla erişilir.

Yönetim panelinde aşağıdaki işlemler bulunmaktadır:

- Dashboard ve istatistikler
- Kitap ekleme, düzenleme ve silme
- Fiyat ve stok güncelleme
- Kapak görseli yükleme
- Kategori ve alt kategori yönetimi
- Yazar yönetimi
- Sipariş durumunu güncelleme
- Kullanıcı yönetimi
- Ana sayfa listeleri
- Kitapçılarımız Öneriyor içerik yönetimi
- Banner ve kampanya yönetimi
- Blog yönetimi

Yönetici yetkisi her istekte Express API tarafından doğrulanır.

## Test komutları

```bash
npm test
npm run typecheck
npm run lint
npm run build
npm run generate
npm run test:e2e
```

Projede 30 Vitest birim ve API testi ile 26 adımlık uçtan uca kullanıcı akışı testi bulunmaktadır.

Geliştirme sürecinde farklı ekran genişliklerinde HTTP durumları, konsol hataları, yatay taşma, tip kontrolü ve ESLint kontrolleri gerçekleştirilmiştir.

API testleri geçici veri klasörüyle çalışır. Uçtan uca testler için Express API ve Nuxt uygulaması demo modunda açık olmalıdır.

E2E testlerinde varsayılan Chrome yolu /usr/bin/google-chrome olarak belirlenmiştir. Windows işletim sisteminde CHROME_PATH ortam değişkeni aracılığıyla Chrome'un kurulu olduğu yol belirtilebilir.

Geliştirme sürecindeki test sonuçları AI-LOG.md dosyasında belgelenmiştir. Son değişikliklerden sonra testlerin yeniden çalıştırılması önerilir.

## Yapay zekâ kullanımı

Proje geliştirme sürecinde yapay zekâ araçlarından mimari planlama, bileşen geliştirme, kod üretimi, hata ayıklama, test oluşturma ve arayüz düzenlemelerinde yararlanılmıştır.

Yapay zekâ tarafından üretilen çıktılar proje ihtiyaçlarına göre incelenmiş ve gerekli düzeltmeler gerçekleştirilmiştir. Firebase kurulumu ve temel kullanıcı işlemleri manuel olarak test edilmiştir.

Kullanım kayıtları: [AI-LOG.md](AI-LOG.md)

Geliştirme kuralları: [AGENTS.md](AGENTS.md)

## Bilinen eksikler ve geliştirme önerileri

- Temel Firebase işlemleri gerçek bir proje ile manuel olarak test edilmiştir. Gerçek Firebase modunda tam otomatik uçtan uca test kapsamı oluşturulmamıştır.
- Demo modunda gerçek e-posta gönderimi yapılmaz; doğrulama ve şifre sıfırlama bağlantıları ekranda gösterilir.
- İş Çocuk alt sitesi, Kitap Yorumları sayfası, Tadımlık PDF önizlemesi ve kitapçı yorumları tamamlanmamıştır.
- Üyelerin kitap değerlendirmesi, Yorumlarım sayfası, ayrı kampanya sayfası, hızlı ürün önizleme ve mobil filtre paneli geliştirmeye açıktır.
- En çok incelenen 50 kitap listesi tamamlanmamıştır.
- Örnek katalog tek bir kurgusal yayınevine aittir. Çok markalı katalog desteği tamamlanmamıştır.
- Referanstaki arama türü seçimi ve kayıt formu alanlarının bazıları doğrulanamadığından örnek tasarım kararları kullanılmıştır.
- Mobil uygulama rozetleri ve sosyal medya bağlantıları örnek amaçlıdır.
- Bazı sayfalarda tipografi ve yerleşim farklılıkları bulunmaktadır.
- Gerçek ödeme ve kargo entegrasyonu proje kapsamı gereği yapılmamıştır.

## Teslim belgeleri

- Proje kaynak kodları
- README.md
- AGENTS.md
- AI-LOG.md
- Referans analizi ve bileşen envanterleri
- .env.example
- Örnek JSON veri dosyaları
- Proje raporu
- 3–5 dakikalık demo videosu
- GitHub depo bağlantısı

Proje tamamen eğitim amaçlı geliştirilmiştir.