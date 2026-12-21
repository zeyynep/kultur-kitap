# Demo Videosu Senaryosu (3–5 dakika)

Hazırlık: `npm run api:reset && npm run dev`, tarayıcı 1440 px, ikinci sekmede referans site açık.

| Süre | Ekran | Anlatım |
|---|---|---|
| 0:00–0:20 | README ve referans site yan yana | Projenin amacı: iskultur.com.tr deneyiminin eğitim amaçlı yeniden oluşturulması; kurgusal marka ve özgün görseller. |
| 0:20–0:50 | Ana sayfa | Hero slider, kampanya kartları (hover'da büyüme), Çok Satanlar slider'ı, Kitapçılarımız Öneriyor, Tekrar Baskılar, blog, footer. Referansla aynı bölüm sırası. |
| 0:50–1:20 | Hamburger → Kategoriler → Modern Klasikler | Sol kategori sütunu, alt kategori açma, "Kategorinin Öne Çıkan Kitapları", Sırala menüsü (fiyata göre), adres çubuğunda `?sort=price-asc`, sayfa yenileme ile korunma, Haftalık çok satanlar. |
| 1:20–1:50 | Arama | Büyüteç → "suc ve ceza" yazınca anlık öneriler (Türkçe karakter gerekmez), Enter ile sonuç sayfası, arama türleri. |
| 1:50–2:20 | Kitap detayı | Üç sütunlu düzen, etiket fiyatı / site fiyatı, adet ile Sepete Ekle → "Sepeti Görüntüle", kapak büyütme, okuma listesi (misafirde giriş modalı), ilgili kitaplar. |
| 2:20–3:10 | Sepet → Ödeme | Fiyat/stok geri sayımı, adet değiştirme, KITAP10 kodu, Sepeti Onayla, misafir olarak devam, adres ekleme modalı, kargo ve ödeme seçimi (simülasyon uyarısı), sözleşme onayı, sipariş onay penceresi, onay sayfası. |
| 3:10–3:40 | Üyelik | Kayıt, demo doğrulama bağlantısı, misafir sepetinin üye sepetiyle birleşmesi, Hesabım → Siparişlerim / Okuma Listem. |
| 3:40–4:20 | Yönetim paneli | Admin girişi, dashboard, stok güncelleme, yeni kitap ekleme, sipariş durumunu "Kargoya verildi" yapma, içerik yönetiminde ana sayfa listesini değiştirme ve ana sayfada sonucu gösterme. Normal kullanıcı ile /admin'in engellendiğini gösterme. |
| 4:20–4:45 | Mobil (390 px, DevTools) | Mobil alt menü, kategori çekmecesi, sepetin kart görünümü. |
| 4:45–5:00 | Terminal | `npm test`, `npm run test:e2e` çıktıları; SSR/SSG/CSR dağılımı. |
