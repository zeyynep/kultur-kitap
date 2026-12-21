# AI-LOG.md — Yapay Zekâ Kullanım Günlüğü

Tüm kayıtlar 21 Aralık 2026 tarihli tek bir çalışma oturumuna aittir.
**Kullanılan araç:** Claude (Anthropic, Claude Opus 5.5). Araç; tarayıcı, kabuk, dosya düzenleme ve yerel Chrome erişimine sahip bir ajan ortamında çalıştı.
**Ana prompt:** Öğrencinin hazırladığı "İş Kültür Yayınları e-ticaret sitesinin birebir yeniden oluşturulması" proje talimatı (44 bölüm: teknoloji, sayfa, API, Firebase, Atomic Design, test ve teslim gereksinimleri). Aşağıdaki "prompt" alanları bu ana talimatın ilgili bölümünü ve ara yönlendirmeleri özetler.

> Not: Bu oturumda öğrenci kod üzerinde manuel değişiklik yapmadı. "Manuel düzeltmeler" alanı, yapay zekânın ilk çıktısında bulduğu hatalar için kendi testlerine dayanarak yaptığı düzeltmeleri ve hâlâ insan incelemesi gerektiren noktaları belirtir. Öğrencinin teslimden önce bu kayıtları kendi incelemesiyle güncellemesi önerilir.

---

### 1. Referans site analizi
- **Tarih:** 21.12.2026
- **Prompt:** "Referans siteyi incelemeden kodlamaya başlama… Tarayıcı erişimin varsa siteyi gerçek bir kullanıcı gibi gez." (§2)
- **Çıktı:** iskultur.com.tr ana sayfa, kategori, kitap detayı, üye girişi modalı, sepet, teslimat bilgileri ve 500 px mobil görünümü gezildi; `REFERENCE-ANALYSIS.md` oluşturuldu.
- **Değerlendirme:** Yerleşim, renk, kart yapısı, sıralama menüsü ve URL'ler doğrulandı. Arama ve kayıt sayfaları JS ile yüklendiği için ayrıntıları doğrulanamadı; belgede **[TAHMİN]/[EKLENDİ]** olarak ayrıldı.
- **Manuel düzeltmeler:** Yok. Gerçek sipariş verilmemesi için ödeme adımının sonrası bilerek test edilmedi.

### 2. Fikri mülkiyet kararı
- **Prompt:** "Ticari logo, kitap kapağı, fotoğraf ve metinler için kullanım haklarını gözet." (§1)
- **Çıktı:** Kurgusal "Kültür Kitap Yayınları" adı, özgün logo, her sayfada eğitim projesi notu, örnek iletişim bilgileri.
- **Değerlendirme:** Gerçek kurumla karıştırılabilecek, giriş ve ödeme akışı olan bir kopya oluşturmamak için gerekli görüldü. Düzen ve görsel dil referansa sadık kaldı.
- **Manuel düzeltmeler:** İlk logo taslağı referans logoyu andıran "S + dikey çizgi" biçimindeydi; açık kitap simgesine çevrildi.

### 3. Örnek veri üretimi
- **Prompt:** "En az 100 kitap, 10 kategori, 20 yazar, 5 dizi, 10 çevirmen, 10 blog yazısı… Telifli içerikleri kopyalama." (§28)
- **Çıktı:** `scripts/catalog-source.ts`, `generate-data.ts`, `blog-source.ts` → 109 kitap, 65 kategori (30 ana), 60 yazar, 10 çevirmen, 7 dizi, 10 blog yazısı, 3.300+ satış olayı.
- **Değerlendirme:** Kitap adları kamu malı klasiklerden veya kurgusal örneklerden; tanıtım metinleri özgün. Fiyatlar deterministik olarak üretiliyor.
- **Manuel düzeltmeler:** Kurgusal yazarlar biyografide "(Kurgusal örnek yazar)" ibaresiyle işaretlendi.

### 4. Özgün kapak görselleri
- **Prompt:** "İzin bulunmayan görseller için özgün alternatifler oluştur." (§1, §28)
- **Çıktı:** `scripts/generate-covers.ts` — diziye göre değişen SVG kapaklar (dikey, kare, yatay), blog görselleri; `generate_catalogs.py` ile PDF kataloglar.
- **Değerlendirme:** Kapaklar yerel olarak saklanıyor, bozuk URL riski yok; farklı oranlar kart hizalamasını test etmeye yarıyor.
- **Manuel düzeltmeler:** Yok.

### 5. Express API
- **Prompt:** "Express.js kullanarak ayrı bir REST API oluştur… en az 12 endpoint… arama, filtreleme, sıralama, sayfalama." (§27)
- **Çıktı:** `server-api/` (config, routes, controllers, services, middleware): 83 rota tanımı; JSON ve Firestore için ortak `UserStore` arayüzü.
- **Değerlendirme:** Sipariş fiyatı ve stoğu sunucuda hesaplanıyor; yönetici yetkisi sunucuda doğrulanıyor.
- **Manuel düzeltmeler:** (a) Demo jeton anahtarı her yeniden başlatmada değişiyordu → runtime klasöründe kalıcı hale getirildi. (b) Stok kontrolü ile düşümü arasında `await` vardı → atomik hale getirildi. (c) Arama servisindeki gereksiz ifade düzeltildi.

### 6. Tasarım sistemi ve bileşenler
- **Prompt:** "Atomic Design… en az 15 atom, 12 molecule, 8 organism, 4 layout." (§20) ve görsel sadakat bölümleri (§3, §7, §14, §32)
- **Çıktı:** 18 atom, 21 molecule, 25 organism, 5 layout; `assets/css/main.css` tasarım değişkenleri.
- **Değerlendirme:** Ekran görüntüleriyle karşılaştırmada kart, kategori sayfası ve footer referansa yakın çıktı.
- **Manuel düzeltmeler:** `<script setup>` içinden tip dışa aktarımı yapılamadığı için `IconName` `types/ui.ts`'ye taşındı; footer 1040 px'te iki sütuna düşüyordu → kırılma noktası düzeltildi.

### 7. Sayfalar (müşteri arayüzü)
- **Prompt:** §4–§13, §21 (42 sayfa listesi, dinamik rotalar).
- **Çıktı:** 55 sayfa dosyası; `/kategori/[slug]/[alt]` iç içe dinamik rota; SSR/SSG/CSR dağılımı.
- **Değerlendirme:** Duman testi 44 adresi 7 farklı genişlikte gezdi: HTTP durumu, konsol hatası ve yatay taşma yok.
- **Manuel düzeltmeler:** Kitap detayında fiyat kutusu 1040 px'te alta düşüyordu → üç sütun korunacak şekilde düzenlendi; checkout'ta iç içe `<label>` kaldırıldı.

### 8. Firebase ve üyelik
- **Prompt:** "Firebase Authentication kullan… Firebase bağlantısı kurulmadığında kullanıcıya anlaşılır hata göster." (§16, §29)
- **Çıktı:** `stores/auth.ts` (Firebase/demo iki mod), `firestore.rules`, `firebase.json`, `.env.example`, `DemoNotice`.
- **Değerlendirme:** Gerçek bir Firebase projesi ve anahtar olmadığından **Firebase modu bu ortamda çalıştırılarak test edilemedi**; kod Firebase SDK API'lerine göre yazıldı. Demo modu uçtan uca test edildi.
- **Manuel düzeltmeler:** İnsan incelemesi gerekir: Firebase projesi oluşturulup `.env` doldurulduktan sonra kayıt/giriş akışı denenmelidir.

### 9. Sepet, ödeme simülasyonu, sipariş
- **Prompt:** §15, §17.
- **Çıktı:** Misafir sepeti localStorage, üye sepeti Firestore/API; girişte birleştirme; 60 sn fiyat/stok kontrolü; indirim kodları; misafir ve üye ödeme; sipariş onayı; sipariş takip.
- **Değerlendirme:** Uçtan uca testte misafir ve üye siparişi, sepet birleştirme ve stok kontrolü doğrulandı.
- **Manuel düzeltmeler:** İndirim kodu karşılaştırmasında `toLocaleUpperCase('tr-TR')` "kitap10"u "KİTAP10" yapıyordu; birim testi yakaladı ve düzeltildi.

### 10. Yönetim paneli
- **Prompt:** "Ayrı bir yönetim paneli… admin yetkisi sunucu tarafında doğrulanmalıdır." (§18)
- **Çıktı:** Dashboard, kitap (hızlı fiyat/stok, ekleme/düzenleme, kapak yükleme), kategori, yazar, sipariş durumu, kullanıcı ve içerik (liste, öneri, banner, kampanya, blog) yönetimi.
- **Değerlendirme:** Normal kullanıcı için API 403 dönüyor; arayüz yönlendiriyor.
- **Manuel düzeltmeler:** `abortNavigation` konsola hata yazdırıyordu → bildirimle ana sayfaya yönlendirmeye çevrildi.

### 11. Tip kontrolü, lint, testler ve build
- **Prompt:** "Build, typecheck, lint ve test işlemlerini çalıştır. Karşılaştığın hataları kendin düzelt." (§42, çalışma kuralı)
- **Çıktı:** `vitest.config.ts`, 28 birim/API testi, `tests/e2e/smoke.mjs`, `tests/e2e/flows.mjs` (26 adım), ESLint yapılandırması.
- **Değerlendirme:** Tümü geçiyor; production build (prerender dahil) başarılı.
- **Manuel düzeltmeler:** `routeRules` içindeki `proxy`/`headers` tip hatası verdi → API vekili `server/api/[...path].ts`, önbellek başlıkları sunucu middleware'ine taşındı; kullanıcıya bağlı başlık/sepet durumundan kaynaklı hydration uyuşmazlıkları `useHydrated` ile giderildi.

### 12. Belgeler
- **Prompt:** §37–§40.
- **Çıktı:** README, AGENTS, bu dosya, envanterler, `docs/` altında demo senaryosu, rapor taslağı ve kontrol listesi.
- **Değerlendirme:** Gerçekleşmemiş işlem yazılmadı; test edilemeyen noktalar (Firebase modu) açıkça belirtildi.
- **Manuel düzeltmeler:** Öğrencinin rapor taslağını kendi gözlemleriyle tamamlaması gerekir.

### 13. Ana sayfanın geniş ekranda referansla birebir karşılaştırılması
- **Prompt:** "Ana sayfa birebir aynısı değil, farklılıklar var; tüm sayfayı inceleyip düzeltir misin?" (kullanıcı 1920 px ekran görüntüleriyle)
- **Tespit:** İlk analiz 1040 px'te yapılmıştı; referans ≥1200 px'te farklı bir düzene geçiyor. Farklar: iki satırlı header (üst şerit + KATEGORİLER/menü + ortada logo + satır içi arama), %95 genişlikte içerik, header zemininin içeriğin arkasına uzanması, beyaz çerçeveli slider + mobil uygulama bandı, eğik kapak kolajı, daha büyük kampanya kartları, eksik "Öne Çıkan Kategorilerimiz" ve "Son Gezdiklerim" bölümleri, container genişliğindeki "Kitapçılarımız Öneriyor" bloğu, ekran genişliğinde "Sıradaki kitabı…" slider'ı ve alt bannerlar. Logo yazısı kitap simgesiyle çakışıyordu.
- **Çıktı:** Yeni masaüstü header, `--navy-band` zemini ve `.is-home` düzeni, `CategoryTagCloud`, `ReviewsBanner`, `RecentlyViewed`, yeniden çizilen `PromoCard`/`HeroSlider`, `/kitabevleri` sayfası (örnek mağaza bilgileri), örnek QR kodları (gerçek uygulama olmadığını söyleyen metin içerir).
- **Değerlendirme:** 1920/1440/1200/1100/768/390 px'te smoke testi (taşma, konsol hatası, durum kodu) ve 26 adımlı akış testi geçti; ekran görüntüleri referansla yan yana karşılaştırıldı.
- **Manuel düzeltmeler:** `aspect-ratio` + `min-height` birlikteliği yorum bandını taşırıyordu; DemoNotice lacivert zeminin altında kalıyordu; header araması masaüstünde artık her zaman görünür olduğu için akış testi güncellendi.

### 14. Header menüsündeki sayfaların referansla eşitlenmesi
- **Prompt:** "Yeni çıkanlar, çok satanlar, kitabevlerimiz vs. tıklanınca açılan sayfalar orijinal siteyle birebir aynı düzende değil; aynı görünümde olacak şekilde düzenler misin?"
- **Tespit (referans 1440 px):** Yeni Çıkanlar tek ızgara değil; raf görünümlü beş bölümden oluşuyor. Çok Satanlar'da sekmeler başlığın sağında, satırda 7 kart var. Kitabevleri ortalı başlık + şehir seçimi + görseli karttan taşan 4 sütunlu kartlar ve mağaza detay sayfası. Yazarlar sayfası sol menüsüz; bitişik harf kutuları, öne çıkan yazar etiketleri, büyük arama kutusu ve yuvarlak portreli yazar şeritleri içeriyor; harf seçilince isim kutucukları listeleniyor.
- **Çıktı:** `ShelfCarousel`, `AuthorStrip`, `StoreIllustration`; `GET /api/new-books/sections`, `GET /api/new-books?group=`, `GET /api/authors/highlights`; `/kitabevleri/[slug]` sayfası; masaüstünde 130 px'lik kart ızgarası; kategori çekmecesinde masaüstü sade görünüm.
- **Bilinçli farklar:** Referanstaki "Ödüllü yazarlarımız" şeridi yerine elimizde ödül verisi olmadığı için gerçek satış verisine dayanan "En çok okunan yazarlarımız" kullanıldı; mağaza fotoğrafları ve bilgileri yerine özgün çizimler ve örnek bilgiler kullanıldı. "Son 30 gün verilerini içerir" gibi doğrulanamayan ifadeler eklenmedi.
- **Değerlendirme:** 2 yeni API testi (toplam 30), 6 ekran genişliğinde smoke testi ve 26 adımlı akış testi geçti.
- **Manuel düzeltmeler:** `aspect-ratio` + `min-height` mağaza detayında mobilde taşma yapıyordu; kaydırma alanındaki `sr-only` öğeler konumlandırılmamış kapsayıcı yüzünden sayfayı genişletiyordu (`position: relative` eklendi).

### 15. Tipografi ve boşluk eşitleme turu (piksel düzeyinde)
- **Prompt:** "Sayfa tasarımlarında orijinal siteye kıyasla font eşitsizlikleri, boşluk farklılıkları var; bunları dikkate alarak siteyi orijinaliyle aynı görünecek şekilde tasarla."
- **Yöntem:** Referans site (1440 px, 1430 px etkin genişlik) bölge bölge 2× yakınlaştırılarak ölçüldü; metin genişliklerinden Open Sans / Roboto Condensed font boyutu çıkarıldı (ör. üst şerit ve menü 11 px, hero başlığı 50 px, kitap kartı başlığı 13 px, yazar 9 px, "Sepete Ekle" 11.5 px). Kendi sayfam aynı genişlikte Playwright ile ölçüldü, farklar CSS'e işlendi.
- **Çıktı:** Header (yükseklik, 11 px menü, sepet/arama kutusu boyutları), hero (sabit 50/20/13 px yazı, satır sonları, alt-sağ yerleşim), mobil uygulama şeridinin çerçeveden ayrılması, tanıtım kartları (301×300, 40 px boşluk), bölüm başlıkları (23 px), kitap kartları (135 px sabit genişlik, 330 px yükseklik), etiket bulutu (her etiket için ölçülen boyut/renk), Kitapçılarımız Öneriyor bloğu (593 px görsel, 29.5 px satır), öne çıkan kitap slider'ı (572 px sahne, mutlak yerleşim), blog, banner'lar, V biçimli footer (98 px), kategori listesi başlığı/sekme çubuğu/öne çıkanlar kutusu.
- **Değerlendirme:** tip kontrolü, lint, 30 test, 5 genişlikte smoke ve 26 adımlı akış testi geçti.
- **Manuel düzeltmeler:** Ölçüm betiğim Roboto Condensed'i yanlışlıkla Open Sans ile ölçtüğü için başlık boyutlarını (BLOG, "Sıradaki kitabı…", blog başlığı) önce yanlış hesaplamıştım; font tarayıcıya geçirilerek yeniden ölçüldü ve geri alındı. Bazı kapsayıcılarda negatif kenar boşluğu yatay taşma yarattı; dolgu ile değiştirildi.
- **Bilinçli farklar:** Blog yazılarının özetleri referanstakinden kısa olduğu için ana sayfa alt bölümlerinin sayfa içindeki mutlak y konumu birkaç yüz piksel farklıdır; bölüm içi ölçüler eşittir.
