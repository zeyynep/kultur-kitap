# DEVELOPMENT-PLAN.md — Geliştirme Planı ve Durum

| Aşama | İçerik | Durum |
|---|---|---|
| 1 | Referans analizi (tarayıcıda gezinme, ekran görüntüleri), analiz dosyaları | ✅ |
| 2 | Nuxt 3 + TS strict + Pinia + Express kurulumu, klasör yapısı | ✅ |
| 3 | Tasarım sistemi (renk, tipografi, boşluk) ve atomlar | ✅ |
| 4 | Header, kategori çekmecesi, arama, footer, mobil alt menü | ✅ |
| 5 | Ana sayfa (referanstaki bölüm sırası) | ✅ |
| 6 | Kategori/alt kategori, diziler, sıralama, filtre, sayfalama | ✅ |
| 7 | Kitap detay, yazar/çevirmen, ilgili kitaplar | ✅ |
| 8 | Express API, JSON veri (109 kitap), arama, çok satanlar | ✅ |
| 9 | Firebase Auth/Firestore entegrasyonu (+ demo modu), Pinia store'ları, okuma listesi | ✅ |
| 10 | Sepet, misafir/üye ödeme simülasyonu, sipariş, sipariş takip | ✅ |
| 11 | Kurumsal sayfalar (SSG), blog, katalog (PDF), iletişim, İK | ✅ |
| 12 | Yönetim paneli (kitap, kategori, yazar, sipariş, kullanıcı, içerik) | ✅ |
| 13 | Responsive kontrol (1920/1440/1280/1024/768/390/360) | ✅ yatay taşma testi otomatik |
| 14 | Testler: 28 Vitest birim/API testi, 44 sayfalık duman testi, 26 adımlık uçtan uca akış | ✅ |
| 15 | README, AGENTS, AI-LOG, rapor taslağı, demo senaryosu, kontrol listesi | ✅ |

## Mimari kararlar
1. **Veri akışı:** Katalog verisi Express API'deki JSON dosyalarından gelir. Kullanıcıya özel veriler (users, carts, readingLists, addresses, orders, messages) Firebase yapılandırılmışsa **Cloud Firestore**'da (Firebase Admin SDK ile), değilse yerel JSON'da tutulur. İstemci bu verilere her zaman API üzerinden erişir; böylece yetki her istekte **sunucuda** doğrulanır.
2. **Kimlik doğrulama:** Firebase Authentication (istemci SDK) → ID token → API'de `verifyIdToken`. Firebase ayarlanmadıysa API'nin HMAC imzalı demo jetonları kullanılır ve arayüzde bu açıkça bildirilir.
3. **Fiyat/stok güvenliği:** Sipariş tutarı istemciden gelen fiyatla değil, sunucudaki katalogla hesaplanır; stok kontrolü ve düşümü atomik yapılır.
4. **Render stratejisi:** Katalog sayfaları SSR (SEO), yasal/kurumsal sayfalar SSG, kullanıcıya özel sayfalar CSR + `cache-control: private, no-store`.
5. **Fikri mülkiyet:** Logo, kapaklar, görseller ve metinler özgündür; kurum adı kurgusaldır.
