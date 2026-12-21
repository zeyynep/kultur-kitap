# PAGE-INVENTORY.md — Sayfa Envanteri

Referans adresleri `https://www.iskultur.com.tr` köküne göredir. "Durum" sütunu: ✅ tamamlandı ve uçtan uca/duman testinden geçti.
Render: **SSR** sunucu tarafında, **SSG** derleme sırasında statik, **CSR** yalnızca tarayıcıda.

| # | Sayfa | Referans adresi | Proje route | Tür / Render | Kullanılan başlıca bileşenler | Durum |
|---|---|---|---|---|---|---|
| 1 | Ana sayfa | `/` | `/` | Vitrin / SSR | HeroSlider, PromoCard, SectionHeading, BookCarousel, BooksellerPromo, FeaturedBookSlider, BlogCard | ✅ |
| 2 | Tüm kitaplar | — (referansta yok) | `/kitaplar` | Listeleme / SSR | ListingLayout, ListingHeader, SortSelect, BookGrid, Pagination | ✅ (EKLENDİ) |
| 3 | Kategori | `/kitap/{kategori}` | `/kategori/[slug]` | Listeleme / SSR | CategoryListing, CategoryMenu, BestsellerPeriodBar, SortSelect, BookCarousel, BookGrid, Pagination | ✅ |
| 4 | Alt kategori | `/kitap/{kategori}/{alt}` | `/kategori/[slug]/[alt]` | Listeleme / SSR (iç içe dinamik) | CategoryListing | ✅ |
| 5 | Kitap detay | `/{slug}.aspx` | `/kitap/[slug]` | Detay / SSR | BaseCover, BasePrice, ReadingListButton, BookCarousel, Breadcrumb | ✅ |
| 6 | Yazarlar | `/yazarlar` | `/yazarlar?harf=&q=` | Liste / SSR | Harf kutuları, öne çıkan yazar bulutu, "Yazar Ara", AuthorStrip ×3; harf/aramada isim kutucukları | ✅ |
| 7 | Yazar / çevirmen detay | `/yazarlar/{slug}` | `/yazar/[slug]` | Detay / SSR | BaseAvatar, SortSelect, BookGrid | ✅ |
| 8 | Kitap dizileri | — | `/diziler` | Liste / SSR | ListingLayout | ✅ (EKLENDİ) |
| 9 | Dizi detay | — | `/dizi/[slug]` | Listeleme / SSR | BookGrid, Pagination | ✅ (EKLENDİ) |
| 10 | Arama sonuçları | `/arama/search` | `/arama?q=&tur=` | Arama / SSR | SearchBar, SortSelect, BookGrid, Pagination | ✅ |
| 11 | Çok satanlar | `/cok-satanlar` | `/cok-satanlar?view=&kategori=` | Listeleme / SSR | BookCard, BaseSelect | ✅ |
| 12 | Yeni çıkanlar | `/yeni-cikanlar` | `/yeni-cikanlar`, `/yeni-cikanlar?grup=` | Listeleme / SSR | Kategori menüsü + ShelfCarousel bölümleri (Kurgu, Çocuk, Kurgu Dışı, Bu Ay, Bu Yıl); "Tümünü gör" → BookGrid + Pagination | ✅ |
| 13 | Tekrar baskılar | (ana sayfa bölümü) | `/tekrar-baskilar` | Listeleme / SSR | BookGrid | ✅ |
| 14 | Kitapçılarımız Öneriyor | `/kitapcilarimiz-oneriyor` | `/kitapcilarimiz-oneriyor` | İçerik / SSR | BookstorePickCard | ✅ |
| 15 | Okuma listesinin favorileri | `/ozel/okuma-listesinin-favori-kitaplari` | `/okuma-listesinin-favorileri` | Listeleme / SSR | BookCard | ✅ |
| 16 | Sepet | `/sepet` | `/sepet` | İşlem / CSR | CartItem, QuantitySelector, BookCarousel | ✅ |
| 17 | Ödeme (teslimat bilgileri) | `/teslimat-bilgileri` | `/odeme` | İşlem / CSR + `cart-not-empty` | AddressCard, AddressFormModal, CheckoutSummary, BaseRadio | ✅ |
| 18 | Sipariş onayı | (doğrulanmadı) | `/siparis-onay/[orderNo]` | İşlem / CSR | OrderDetail | ✅ (EKLENDİ) |
| 19 | Sipariş takip | `/siparis-takip` | `/siparis-takip` | Form / SSR | FormField, OrderDetail | ✅ |
| 20 | Giriş | modal + `/uyelik/giris` | `/uyelik/giris` (+ LoginModal) | Auth / CSR + `guest` | LoginModal, FormField | ✅ |
| 21 | Kayıt | `/uyelik/kayit` | `/uyelik/kayit` | Auth / CSR + `guest` | FormField, BaseCheckbox | ✅ |
| 22 | Şifre sıfırlama | `/uyelik/sifre` | `/uyelik/sifre` | Auth / CSR | FormField | ✅ |
| 23 | E-posta doğrulama | — | `/uyelik/dogrula` | Auth / CSR | — | ✅ (EKLENDİ) |
| 24 | Hesabım | (üyelik alanı) | `/hesabim` | Hesap / CSR + `auth` | AccountNav | ✅ |
| 25 | Profilim | — | `/hesabim/profil` | Hesap / CSR | FormField | ✅ |
| 26 | Siparişlerim | — | `/hesabim/siparisler` | Hesap / CSR | BaseBadge | ✅ |
| 27 | Sipariş detayları | — | `/hesabim/siparisler/[id]` | Hesap / CSR | OrderDetail | ✅ |
| 28 | Adreslerim | — | `/hesabim/adresler` | Hesap / CSR | AddressCard, AddressFormModal | ✅ |
| 29 | Okuma listem | — | `/hesabim/okuma-listem` | Hesap / CSR | AuthorLink, BasePrice | ✅ |
| 30 | Hakkımızda | `/hakkimizda` | `/hakkimizda` | Kurumsal / SSG | StaticPage | ✅ |
| 31 | About Us | `/about-us` | `/about-us` | Kurumsal / SSG | StaticPage | ✅ |
| 32 | İletişim | `/iletisim` | `/iletisim` | Form / SSR | FormField | ✅ |
| 33 | İnsan Kaynakları | `/insan-kaynaklari` | `/insan-kaynaklari` | Form / SSR | FormField (başvuru formu EKLENDİ) | ✅ |
| 34 | Katalog | PDF bağlantısı | `/katalog` | İçerik / SSR | PDF önizleme (iframe) | ✅ |
| 35 | Blog | `/blog` | `/blog` | Liste / SSR | BlogCard (row) | ✅ |
| 36 | Blog detay | `/blog/{slug}` | `/blog/[slug]` | Detay / SSR | BookCarousel, BlogCard | ✅ |
| 37 | Satış ve iade | `/satis-ve-iade-hakkinda` | `/satis-ve-iade-hakkinda` | Yasal / SSG | StaticPage | ✅ |
| 38 | Gizlilik politikası | (KVKK metinleri) | `/gizlilik-politikasi` | Yasal / SSG | StaticPage | ✅ |
| 39 | Kullanım koşulları | — | `/kullanim-kosullari` | Yasal / SSG | StaticPage | ✅ |
| 40 | Mesafeli satış sözleşmesi | `/mesafeli-satis-sozlesmesi` | aynı | Yasal / SSG | StaticPage | ✅ |
| 41 | Ön bilgilendirme formu | `/on-bilgilendirme-formu` | aynı | Yasal / SSG | StaticPage | ✅ |
| 42 | KVKK aydınlatma | `/kisisel-verilerin-korunmasi-...` | `/kisisel-verilerin-korunmasi` | Yasal / SSG | StaticPage | ✅ |
| 43 | Kargo bilgilendirme | — | `/kargo-bilgilendirme` | Yasal / SSG | StaticPage | ✅ |
| 44 | Sık sorulan sorular | — | `/sik-sorulan-sorular` | Bilgi / SSG | StaticPage | ✅ |
| 45 | İşlem rehberi | `/islem-rehberi` | `/islem-rehberi` | Bilgi / SSG | StaticPage | ✅ |
| 46 | Admin dashboard | — | `/admin` | Yönetim / CSR + `admin` | AdminSidebar | ✅ |
| 47 | Admin kitap yönetimi | — | `/admin/kitaplar` | Yönetim / CSR | Pagination | ✅ |
| 48 | Admin kitap ekle/düzenle | — | `/admin/kitaplar/[id]` (`yeni`) | Yönetim / CSR | FormField | ✅ |
| 49 | Admin kategori yönetimi | — | `/admin/kategoriler` | Yönetim / CSR | AppModal | ✅ |
| 50 | Admin yazar yönetimi | — | `/admin/yazarlar` | Yönetim / CSR | AppModal | ✅ |
| 51 | Admin sipariş yönetimi | — | `/admin/siparisler`, `/admin/siparisler/[id]` | Yönetim / CSR | OrderDetail | ✅ |
| 52 | Admin kullanıcılar | — | `/admin/kullanicilar`, `/admin/kullanicilar/[uid]` | Yönetim / CSR | AddressCard | ✅ |
| 53 | Admin içerik yönetimi | — | `/admin/icerik` | Yönetim / CSR | BookPicker, AppModal | ✅ |
| 54 | 404 / hata | — | `error.vue` | Hata | SearchBar | ✅ |
| 55 | Kitabevlerimiz | `/kitabevleri` | `/kitabevleri?sehir=` | Kurumsal / SSG | "Tüm Şehirler" seçimi, taşan görselli mağaza kartları (örnek bilgiler) | ✅ |
| 56 | Kitabevi detay | `/magazalar/{slug}` | `/kitabevleri/[slug]` | Detay / SSR | Vitrin görseli + ad, tematik "#1…" kitap seçkisi, iletişim/çalışma saatleri kartı | ✅ |

Ek sunucu rotaları: `/sitemap.xml` (dinamik), `/robots.txt` (statik), `/api/**` (Express vekili).
Referansta olup projede **olmayanlar**: "İş Çocuk" alt sitesi (`/is-cocuk`), "Kitap Yorumları" sayfası, "En çok incelenen 50 kitap", "Tadımlık" PDF önizleme — kapsam dışı bırakıldı (bkz. README "Bilinen eksikler").
