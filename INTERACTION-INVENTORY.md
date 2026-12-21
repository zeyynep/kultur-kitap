# INTERACTION-INVENTORY.md — Etkileşim Envanteri

**[R]** referansta gözlenen davranış, **[E]** ödev gereği eklenen davranış.

| Etkileşim | Nerede | Davranış | Kaynak |
|---|---|---|---|
| Kategori çekmecesi | Header hamburger, mobil "Menü" | Soldan açılır, arka plan karartılır, ESC/dışarı tıklama/✕ ile kapanır; alt kategoriler "→" ile açılır | [R] |
| Üye girişi modalı | Header "Üyelik", okuma listesi (misafir) | Modal; göz ikonu ile şifre göster; "Beni Hatırla"; kayıt ve şifre sıfırlama bağlantıları | [R] |
| Arama | Header büyüteç → açılır arama çubuğu, `/arama` | 300 ms debounce'lu anlık öneri (kapak/ad/yazar/fiyat), sonuç sayısı, klavye okları, Enter, geçmiş | [R] ikon / [E] öneri ve tür seçimi |
| Kitap slider'ları | Ana sayfa, kategori, detay | "❬ ❭" okları, dokunmatik kaydırma (scroll-snap) | [R] |
| Hero slider | Ana sayfa | 6 sn otomatik geçiş, üzerine gelince durur, nokta ve oklar; `prefers-reduced-motion` ile otomatik geçiş kapalı | [R] |
| Kampanya kartları | Ana sayfa | Hover'da büyür | [R] |
| "Sepete Ekle" (kart) | Tüm kartlar | Gri → hover turuncu; ekleyince bildirim ve header sayacı güncellenir; stok sınırı uyarısı | [R] + [E] bildirim |
| "Sepete Ekle" (detay) | Kitap detay | Adet kutusu + turuncu buton; ekledikten sonra lacivert "✓ Sepeti Görüntüle" | [R] |
| Mini sepet | Header sepet kutusu (hover/odak) | Son 4 ürün, toplam, "Sepete Git" | [E] |
| Kapak büyütme | Kitap detay | Kapağa tıklayınca lightbox | [R] |
| ISBN kopyalama | Kitap detay | Panoya kopyalar | [R] |
| Okuma listesi | Kitap detay, Okuma Listem | Ekle/çıkar, kişi sayısı güncellenir; misafirde giriş modalı | [R] |
| Sırala menüsü | Listeleme sayfaları | Turuncu ikon + "Sırala" ipucu; seçim URL'ye yazılır (`?sort=`), yenilemede korunur | [R] |
| Kategorinin çok satanları | Kategori sayfası | Haftalık/Aylık/Yıllık (`?view=`) | [R] |
| Sayfalama | Listeler | `?page=` | [R] (`?sayfa=`) |
| Sepet fiyat/stok kontrolü | Sepet | 60 sn geri sayım, süre bitince sunucuda yeniden doğrulama; stok fazlası otomatik düzeltilir | [R] |
| İndirim kodu | Sepet | UYGULA / KALDIR (KITAP10, OKUMA50) | [R] alan / [E] çalışan kodlar |
| Silme onayı | Sepet, adresler, admin | Onay penceresi (ConfirmDialog) | [E] |
| Ödeme akışı | `/odeme` | Üye girişi veya misafir → kişisel bilgiler → teslimat/fatura (aynı/farklı) → kargo → ödeme (simülasyon) → özet + sözleşme onayı → onay penceresi → sipariş onayı | [R] düzen / [E] adımlar |
| Adres ekleme/düzenleme | Ödeme, Adreslerim | Modal form, Türkçe doğrulama | [R] "Adres Ekle" / [E] modal |
| Toast bildirimleri | Genel | Başarı/hata/bilgi; eylem bağlantısı; otomatik kapanma | [E] |
| Bülten kaydı | Footer | E-posta + açık rıza onayı | [R] |
| Yukarı çık | Sağ alt | 400 px kaydırınca görünür | [R] |
| Mobil alt menü | < 1024 px | Anasayfa, Arama, Sepetim (ortada yuvarlak), Üyelik, Menü | [R] |
| Header davranışı | Genel | Sticky değil; sepet/ödeme sayfalarında sadeleşir | [R] |

Klavye erişilebilirliği: tüm modallarda ESC, odak tuzağı ve odak iadesi; menüler `aria-expanded`; slider okları ve sıralama menüsü butondur; "İçeriğe geç" bağlantısı vardır.
