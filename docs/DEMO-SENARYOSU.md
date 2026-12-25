# Demo Videosu Senaryosu (7 dakika 30 saniye)

Video sesli anlatımlıdır. Önce arayüz, sonra kod gösterilir. Kodda özellikle
Atomic Design bileşenlerinin ve Pinia store'larının kullanıldığı yerler
dosya araması ile tek tek gösterilir.

## Hazırlık

- `npm run dev` çalışır durumda. Tarayıcı 1440 px genişlikte, bildirimler kapalı.
- Tarayıcıda Firebase ile giriş yapılmış, sepeti boş bir hesap açık. Sekmeler:
  ana sayfa, `/kitaplar`, `/admin`, GitHub deposu.
- VS Code proje kökünden açık, yazı boyutu büyütülmüş. `BasePrice.vue`,
  `BookCard.vue`, `stores/cart.ts`, `composables/useCart.ts` ve
  `layouts/default.vue` sekme olarak açık. Terminal hazır.
- `KITAP10` indirim kodu önceden denenmiş.

## Akış

| Süre | Ekran | Anlatım |
|---|---|---|
| 00:00–00:35 | Ana sayfa, sayfa altındaki eğitim projesi uyarısı | Projenin amacı, kurgusal "Kültür Kitap Yayınları" markası, özgün logo ve kapaklar. Üyelik, sepet, sipariş ve admin paneli çalışır; ödeme bilinçli olarak simülasyondur. |
| 00:35–01:30 | Ana sayfa (hero slider, kampanya kartları, karuseller, kategori bulutu, blog, footer), ardından VS Code klasör ağacı ve `package.json` | Sayfa bölümleri ve verinin API'den gelmesi. Nuxt 3, Vue 3, strict TypeScript, Pinia, Express API ve Firebase. Sayı özeti: 57 sayfa, 5 layout, 8 store, 14 composable. |
| 01:30–03:30 | VS Code: `components` (atoms, molecules, organisms), `BasePrice`, `BookCard`, `SortSelect`, `Pagination`, `QuantitySelector`, `FormField`, `AppHeader`/`AppFooter`, `DataState`. Tarayıcı: ana sayfa karuseli, `/kitaplar`, `/arama?q=kafka` | Atomic Design: 19 atom, 24 molekül, 27 organizma. Her bileşen için `Ctrl+Shift+F` ile kullanıldığı sayfalar gösterilir. Aynı kartın ana sayfada ve kitaplar sayfasında kullanılması, ortak sıralama ve sayfalama, layout içinde header ve footer, boş/hata durumu için `DataState`. |
| 03:30–04:30 | VS Code: `stores/cart.ts`, `composables/useCart.ts`. Tarayıcı: sepete ekleme, header sayacı, `/sepet` | 8 Pinia store. Misafir sepeti localStorage'da, üye sepeti Firestore'da; girişte birleşir. Composable'ların store'lar üstünde ince katman olması. |
| 04:30–05:15 | VS Code: `middleware`, dinamik rota dosyaları, `layouts`. Tarayıcı: kitap detay adresi | Dört middleware (giriş, misafir, admin, boş olmayan sepet). Kitap, yazar, dizi, blog ve kategori dinamik rotaları. Beş layout. |
| 05:15–06:15 | Sepet, KITAP10 kuponu, ödeme (simülasyon uyarısı), sipariş onayı, Hesabım > Siparişlerim | Firebase ile giriş yapılmış hesapla alışveriş. 750 TL üzeri ücretsiz kargo. Ödeme simülasyondur, kart bilgisi alınmaz ve saklanmaz. Sunucu fiyat ve stoğu yeniden doğrular. Misafir sipariş de desteklenir. |
| 06:15–06:55 | `/admin` (kitaplar, fiyat değişikliği ve kitap sayfasında doğrulama, siparişler, kullanıcılar), `.env.example` içindeki `FIREBASE_ADMIN_EMAILS`, `firestore.rules` | Admin yetkisi e-posta adresine göre sunucuda verilir. Admin olmayan kullanıcı API'yi doğrudan çağırsa 403 alır. Firestore kuralları kullanıcıların yalnızca kendi verilerine erişmesine izin verir. |
| 06:55–07:30 | Terminal (`npm test`), GitHub deposu ve commit geçmişi, `AI-LOG.md` | 30 testin geçmesi, tip kontrolü, lint ve production build. Düzenli commit geçmişi ve yapay zekâ kullanım kaydı. Gerçek ödeme ve e-posta gönderimi kapsam dışıdır. |

**Toplam süre:** 7 dakika 30 saniye.

**Not:** Ödeme işlemleri simülasyondur. Firebase özel anahtarları, gerçek
`.env` dosyası, şifreler ve kişisel bilgiler videoda gösterilmez.
