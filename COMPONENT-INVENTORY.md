# COMPONENT-INVENTORY.md — Bileşen Envanteri (Atomic Design)

Hiyerarşi: **Atom → Molecule → Organism → Template (layout) → Page**. Bileşenler `components/` altında Nuxt tarafından otomatik içe aktarılır (`pathPrefix: false`).

## Atoms (19) — `components/atoms`
| Bileşen | Görev | Referanstaki karşılığı |
|---|---|---|
| StoreIllustration | Kitabevi vitrin çizimi (tona göre renklenir) | Kitabevleri sayfasındaki mağaza fotoğrafları (özgün karşılık) |
| BaseButton | Turuncu/lacivert/gri/çerçeveli/tehlike butonlar, link veya button olarak | "Sepete Ekle", "GİRİŞ", "SEPETİ ONAYLA" |
| BaseInput | Kutulu veya alt çizgili (`line`) giriş | Üye girişi modalındaki alt çizgili alanlar |
| BaseTextarea, BaseSelect, BaseCheckbox, BaseRadio, BaseLabel | Form öğeleri (erişilebilir) | "Beni Hatırla", "Fatura Adresim Farklı", kargo/ödeme radyoları |
| BaseIcon | Satır içi SVG ikon seti (50+ ikon) | Arama, kullanıcı, sepet, hamburger vb. |
| BaseBadge | Kırmızı "SERT KAPAK/CİLTLİ" şeridi, "TÜKENDİ", sipariş durum rozetleri | Kart üzerindeki şerit |
| BasePrice | "159**.60** TL" biçimli fiyat | Kart ve detay fiyatı |
| BaseCover | Sabit yükseklikli alanda alta hizalı, oranı korunan kapak (CLS önlemli) | Kart kapak alanı |
| BaseDivider, BaseSpinner, BaseSkeleton, BaseTooltip, BaseAvatar | Ayırıcı, yükleniyor, iskelet, "Sırala" ipucu, yazar avatarı | Turuncu "Sırala" ipucu |
| BaseLogo | Özgün logo (gerçek logo kullanılmadı) | Header logosu |
| BackToTop | Sağ alttaki turuncu yuvarlak "yukarı" butonu | Aynı |

## Molecules (24) — `components/molecules`
| Bileşen | Görev |
|---|---|
| **BookCard** | Referans kitap kartı: kapak, 2 satırlık ortalı başlık, turuncu yazar, lacivert fiyat, gri→turuncu "Sepete Ekle", şerit ve TÜKENDİ |
| SearchBar | Arama türü seçimi + debounce'lu anlık öneriler (kapak, ad, yazar) + arama geçmişi + klavye ile gezinme |
| QuantitySelector | Sepetteki lacivert "— [1] ✚" adet kutusu |
| FormField | Etiket + alan + Türkçe hata mesajı |
| Breadcrumb | Ev ikonlu yol + BreadcrumbList JSON-LD |
| CartItem | Sepet satırı (masaüstünde tablo, mobilde kart) |
| NavigationItem | Kategori satırı + alt kategori "→" açma kutusu |
| AddressCard | Seçilebilir/düzenlenebilir adres kartı |
| Pagination | "1 2 3 … 10 »" URL tabanlı sayfalama |
| AuthorLink | Turuncu yazar bağlantısı |
| SortSelect | Turuncu filtre ikonu + açılır "Sırala" menüsü + "Tükenenleri Göster" |
| SectionHeading | "Çok Satan Kitaplarımız ——— Tümünü gör ❯" |
| BestsellerPeriodBar | "KATEGORİNİN ÇOK SATANLARI ❯ Haftalık / Aylık / Yıllık" |
| ReadingListButton | Kalp + "Okuma Listeme Ekle - [sayı] Kişi" |
| ToastItem, AppModal, DataState | Bildirim, erişilebilir modal (ESC, dışarı tıklama, odak tuzağı), yükleniyor/hata/boş durumu |
| BlogCard, PromoCard, BookstorePickCard | Ana sayfa blog (yuvarlak görsel), kampanya kartı (hover'da büyür), kitapçı önerisi |
| BookPicker | Yönetim paneli: sıralı kitap listesi seçici |
| CategoryTagCloud | Ana sayfa "Öne Çıkan Kategorilerimiz" etiket bulutu (farklı boyut/renkte #Kategori bağlantıları) |
| AuthorStrip | Yazarlar sayfasındaki yuvarlak portreli, oklu yazar şeridi |
| ReviewsBanner | Ana sayfa "Kitap Yorumlarımız…" bandı (özgün SVG illüstrasyon + soluk yorum kartları) |

## Organisms (27) — `components/organisms`
AppHeader, AppFooter, MiniCart, CategoryDrawer, CategoryMenu, MobileBottomNav, HeroSlider, FeaturedBookSlider, BooksellerPromo, BookCarousel, BookGrid, ListingLayout, ListingHeader, CategoryListing, LoginModal, AddressFormModal, CheckoutSummary, OrderDetail, ConfirmDialog, CoverLightbox, ToastContainer, AccountNav, AdminSidebar, StaticPage, DemoNotice, RecentlyViewed ("Son Gezdiklerim"), ShelfCarousel (Yeni Çıkanlar sayfasındaki raf görünümlü kitap slider'ı). BookCarousel'e `ranked` ("#1, #2…" rozetleri) seçeneği eklendi.

## Templates / Layouts (5) — `layouts/`
`default` (müşteri arayüzü), `auth` (üyelik), `account` (hesabım), `checkout` (sepet/ödeme — referanstaki sade header), `admin` (müşteri arayüzünden ayrı koyu tema).

## Referansa göre bilinçli farklar
- Kitap kartında yeni/çok satan etiketi ve okuma listesi butonu **yoktur**, çünkü referans kartta da yok; bu bilgiler detay sayfasında ve ilgili liste sayfalarında sunulur.
- Mini sepet açılır paneli, arama türü seçimi ve fiyat aralığı filtresi ödev gereği **eklenmiştir** (referansta doğrulanamadı / yok).
