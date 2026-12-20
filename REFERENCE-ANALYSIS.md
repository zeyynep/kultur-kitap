# REFERENCE-ANALYSIS.md — iskultur.com.tr Referans Analizi

İnceleme tarihi: 21 Aralık 2026 (İstanbul saati ile 00:20 civarı).
İnceleme yöntemi: Bulut tarayıcıda (1040px masaüstü ve 500px mobil görünüm) gerçek kullanıcı gibi gezinme, ekran görüntüleri ve erişilebilirlik ağacı (DOM) incelemesi; ek olarak bazı sayfaların metin çıktısı.

> **Etiketleme kuralı:** Bu belgede **[DOĞRULANDI]** ile işaretlenen her şey referans sitede doğrudan gözlendi. **[TAHMİN]** ölçüm aracı olmadan ekran görüntüsünden yaklaşık olarak çıkarılan değerlerdir (ör. piksel ölçüleri, renk kodları). **[EKLENDİ]** referansta olmayan, ödev gereksinimi nedeniyle projeye eklenen özelliklerdir.

## 1. Genel yerleşim

| Özellik | Gözlem |
|---|---|
| Sayfa genişliği | İçerik tam genişlikte, kenarlarda ~7px boşluk; üst kısımda koyu lacivert header arka planı içerik kartının arkasına taşar, içerik beyaz ve üst köşeleri yuvarlatılmış bir kart (radius ~12px) gibi header'ın üstüne biner. [DOĞRULANDI görsel / değerler TAHMİN] |
| Fontlar | Gövde metni Open Sans benzeri humanist sans-serif; bölüm başlıkları (Çok Satan Kitaplarımız, Yeni Çıkan Kitaplar, Modern Klasikler) dar/condensed kalın font — Roboto Condensed ile birebir uyumlu. [TAHMİN: font adları görsel eşleştirme] |
| Ana renkler | Header lacivert gradyan (~#1a3a8c → #15307a), başlık laciverti (~#1d3c7c), turuncu vurgu (~#e8622c — "Sepete Ekle" hover, "Şimdi Keşfet", "SEPETİ ONAYLA", "GİRİŞ"), yazar adı turuncu (~#e4572e), gri buton (~#e6e6e6), footer lacivert (~#17357f). [renkler TAHMİN] |
| Header yüksekliği | ~90px masaüstü (logo + sağda ikonlar). Sticky değil — sayfa kaydırıldığında header akışla yukarı gider. [DOĞRULANDI: kaydırma sonrası ekran görüntülerinde header yok] |
| Yukarı çık butonu | Sağ altta sabit turuncu daire içinde beyaz yukarı ok. [DOĞRULANDI] |

## 2. Header

- Solda logo (beyaz, iki satır: kurum adı + "Kültür Yayınları"), ~76px genişlik. [DOĞRULANDI]
- Sağda sırasıyla: "ÇOCUK" alt marka logosu, büyüteç (arama sayfasına link `/arama/search`), kullanıcı ikonu + "Üyelik" (tıklanınca **Üye Girişi modalı** açılır), beyaz çerçeveli yuvarlatılmış **sepet kutusu** (sepet ikonu + ürün adedi), dikey çizgi ve **hamburger** (kategori çekmecesi). [DOĞRULANDI]
- Hamburger: soldan açılan ~300px beyaz çekmece; üstte lacivert "KATEGORİLER" başlığı (altında aşağı bakan üçgen çentik), sağında lacivert kutu içinde "✕"; arkada sayfa yarı saydam karartılır; 30 kategori alfabetik liste. [DOĞRULANDI]
- Arama türü seçimi: Header'da doğrudan bir arama kutusu yok, sadece arama ikonu var. Arama sayfası robots.txt ile kapalı olduğu için içeriği metin olarak alınamadı. **Arama türü seçenekleri doğrulanamadı.** Projede arama sayfası içinde "Tümü / Kitap Adı / Yazar / ISBN / Çevirmen / Dizi / Kategori" seçimi [EKLENDİ] olarak uygulandı.
- Sayfaya göre header varyasyonu: Sepet ve teslimat sayfalarında "ÇOCUK" logosu ve sepet kutusu gizlenir. [DOĞRULANDI]

## 3. Ana sayfa (yukarıdan aşağı sıra) [DOĞRULANDI]

1. **Hero slider**: Tam genişlik, ~400px yüksek, lacivert dokulu görsel; sağa hizalı büyük "Sıradaki" + "kitabı seçmenize yardımcı olalım" + açıklama; sol/sağda ince "❬ ❭" okları; altta 8 nokta.
2. **Mobil uygulama bandı**: Mavi bant, QR + mağaza rozetleri.
3. **4 promosyon kartı**: "Okuma listenizin favori Kitapları", "Keşfedilmeyi bekleyen Kitaplar", "En çok incelenen 50 Kitap", "50 TL ve altı indirimli Kitaplarımız". Yuvarlatılmış köşeli (~10px), gölgeli; hover'da kart büyür (scale ~1.08). 
4. **"Çok Satan Kitaplarımız"** başlığı (solda lacivert condensed başlık, sağda gri küçük "Tümünü gör ❯" butonu, altında ince gri çizgi) + yatay kaydırmalı kitap slider'ı (15 kitap).
5. **Kitap Yorumları bandı** (görsel banner).
6. **"Yeni Çıkan Kitaplar"** + slider.
7. **"Kitapçılarımız Öneriyor"**: Açık gri zemin üzerinde solda raf fotoğrafı, sağda başlık + paragraf + turuncu "Şimdi Keşfet ❭" butonu.
8. **"Tekrar Baskılar"** + slider ("Tümünü gör" yok).
9. **"Sıradaki kitabı seçmenize yardımcı olalım"** ortalı başlık + öne çıkan kitap slider'ı: solda büyük kitap adı, turuncu yazar, kısa açıklama, turuncu "DETAY" butonu; sağda kapak; kare mavi oklar; altta 5 nokta.
10. **BLOG** başlığı + 3 yazı: yuvarlak (daire) görsel, ortalı lacivert condensed başlık, özet, turuncu "Devamı" butonu.
11. İki yatay kampanya banner'ı (Ciltli kitaplar / Sert kapaklı kitaplar).
12. **Footer**.

## 4. Kitap kartı [DOĞRULANDI]

- Beyaz kart, hafif gölge, ~135px genişlik (slider'da 7 kart görünür, ~155px aralık).
- Kapak alanı sabit yükseklik (~200px); kapak **alta hizalı**, oran korunur (kare çocuk kitapları da alta oturur).
- Kitap adı: koyu gri, kalın, ortalı, 2 satır ile sınırlı (taşan kısım kesilir).
- Yazar: küçük (~10px) turuncu, ortalı.
- Fiyat: lacivert, tam kısım büyük kalın (~20px), kuruş kısmı küçük (".80"), ardından küçük "TL".
- "Sepete Ekle": tam genişlik gri buton; hover'da turuncu.
- Kartta liste fiyatı / indirim oranı **gösterilmiyor**. İndirim yalnızca detayda (Etiket Fiyatı üstü çizili) ve sepette (%30) görünür.
- Rozetler: Kapak sağ altında kırmızı şerit "SERT KAPAK" / "CİLTLİ"; tükenmiş ürünlerde "TÜKENDİ" etiketi ve Sepete Ekle butonu yok.
- Kartta okuma listesi butonu yok (sadece detay sayfasında).

## 5. Kategori / listeleme sayfası [DOĞRULANDI] (`/kitap/modern-klasikler`)

- Sol sütun (~210px): lacivert "Kategoriler" sekmesi (alt çentikli), altında kategori listesi; alt kategorisi olanların yanında "→" kutu butonu (alt kategorileri açar).
- Breadcrumb: ev ikonu "Anasayfa" › Kategori (gri arka plan küçük kutular).
- Başlık: lacivert condensed büyük (ör. "Modern Klasikler").
- Sağ üstte gölgeli araç çubuğu: "KATEGORİNİN ÇOK SATANLARI ❯" | Haftalık (Son 7 Gün) | Aylık (Son 30 Gün) | Yıllık (Son 365 Gün) | turuncu filtre ikonu ("Sırala" tooltip). Linkler `?view=haftalik|aylik|yillik`.
- Sırala menüsü (açılır liste): A-Z İsime Göre Sırala, Z-A İsime Göre Sırala, ↓ Fiyata Göre Sırala, ↑ Fiyata Göre Sırala, Yeniden Eskiye Sırala, Eskiden Yeniye Sırala, ☐ Tükenenleri Göster. URL: `?key=title|fiyat|date&order=ASC|DESC`.
- "Kategorinin Öne Çıkan Kitapları": lacivert ince çerçeveli, yuvarlak köşeli kutu içinde slider.
- Ana grid: 5 sütun kitap kartı.
- Sayfalama: `?sayfa=N`; "1 2 3 4 5 6 … 10 »".

## 6. Kitap detay [DOĞRULANDI] (`/martin-eden.aspx`)

Üç sütun:
- **Sol**: Dizi etiketi ("Modern Klasikler Dizisi - 38") üstte küçük harf aralıklı; büyük kapak (gölgeli, tıklanınca büyür); altında "Tadımlık | f X in" paylaşım.
- **Orta**: Beyaz kart; noktalı çizgiler arasında ortalı lacivert kitap adı; "Yazar : (turuncu link)", "Kategori : (kalın linkler)", "ISBN : (kopyala ikonu)"; "Açıklama" başlığı (lacivert, alt çizgi); uzun açıklama; altta teknik tablo: Çevirmen, Yılı, ISBN, Genişlik, Yükseklik, Sayfa Sayısı.
- **Sağ**: Gri zeminli kesikli çerçeveli fiyat kutusu: "Etiket Fiyatı : ~~228.00 TL~~", "İnternet Sitesi Fiyatı" + büyük lacivert fiyat; beyaz adet kutusu + turuncu "Sepete Ekle"; ekledikten sonra buton lacivert "✓ Sepeti Görüntüle" olur ve header sepet sayısı güncellenir; kalp ikonu "Okuma Listeme Ekle - [sayı] Kişi"; "Hafta içi saat 10:00'a kadar verilen siparişleriniz aynı gün kargoya verilmektedir."
- Altında: "[Kategori] Kategorisinde En Çok Satan Kitaplar" slider, "[Yazar] Kitapları →" slider, "Kitapçılarımızın Yorumları", "Son Gezdiklerim".

## 7. Üyelik [DOĞRULANDI]

- "Üyelik" → modal: logo, "Üye Girişi", alt çizgili inputlar ("Email Adresiniz.", "Parolanız" + göz ikonu), "Beni Hatırla" yuvarlak checkbox, turuncu "GİRİŞ"; "Üye değilseniz lütfen kayıt olun" (çerçeveli link `/uyelik/kayit`), "veya", "🔒 Şifremi unuttum ?" (`/uyelik/sifre`). Sağ üstte daire içinde "X".
- Kayıt sayfası JS ile render edildiğinden form alanları metin olarak doğrulanamadı → kayıt formu alanları [EKLENDİ/TAHMİN].

## 8. Sepet [DOĞRULANDI] (`/sepet`)

- Üstte kırmızı: "Fiyat ve Stok kontrolü için [0:59] saniye kaldı" sayacı.
- Lacivert başlıklı tablo: (görsel) | Kitap Adı | Etiket Fiyat | İndirim | Size Özel Fiyat | Adet | Toplam; adet lacivert kutu "— [1] ✚"; satır sonunda kırmızı çöp kutusu.
- Sağda kesikli çerçeveli özet: Başlık : N, Adet : N, Sepet Toplam : X ₺; mavi bilgi kutusu "X liralık daha alışveriş yaparsanız kargo ücretsiz." (eşik 750 ₺ olarak hesaplandı: 159,60 + 590,40); "İndirim Kodu Gir" + lacivert "UYGULA"; turuncu büyük "» SEPETİ ONAYLA"; yeşil bilgi kutusu kargo saati.
- Altta "Sepetinize Ekleyebileceğiniz Kitaplarımız" slider.
- Mobilde tablo kart görünümüne dönüşür (İndirim : %30, Fiyatı : …).

## 9. Teslimat / ödeme [DOĞRULANDI] (`/teslimat-bilgileri`)

- Tek sayfa: sağ üstte turuncu kesikli "☐ Fatura Adresim Farklı"; "Teslimat Adresi" (gri kutu "Adres Ekle"); "Kargo Bilgileri" (2 kargo firması kartı, 120,00 TL, radyo); "Ödeme Bilgileri" (Kredi Kartı / Havale kartları); "Varsa Notunuz" textarea.
- Sağda "Ödeme ve Kargo Bilgileriniz": Merhaba; e-posta bilgisi; Sepetiniz Toplam, Ulaşım Bedeli, Ödeme Şekli, Toplam; gri devre dışı "SİPARİŞİ TAMAMLA" (seçimler yapılınca aktif).
- Mobilde "İşlem güvenliğiniz için 00:09:50 süreniz kaldı" bilgi bandı.
- Sipariş tamamlama ve sonraki adımlar (kart formu, onay sayfası) **test edilmedi** (gerçek sipariş verilmemesi için). Projede onay sayfası [EKLENDİ].

## 10. Diğer sayfalar

- **Çok Satanlar** (`/cok-satanlar`): Günlük / Haftalık / Aylık / Yıllık sekmeleri; sıralı ~50 kitap; sayfalama yok. [DOĞRULANDI metin]
- **Kitapçılarımız Öneriyor**: Aylık seçki; iki grup (yetişkin + çocuk) × 3 numaralı kart; kapak, numara, başlık, kısa açıklama, öneren kitabevi, "ŞİMDİ SATIN AL". [DOĞRULANDI metin]
- **Yazar** (`/yazarlar/{slug}`): breadcrumb, 150×150 fotoğraf, ad, biyografi, "[Yazar] Kitapları" listesi; sıralama/sayfalama yok. [DOĞRULANDI metin] Çevirmenler de aynı `/yazarlar/` altında. [DOĞRULANDI: "Levent Cinemre" linki]
- **Blog**: dikey liste, 500×300 görsel, başlık, özet, tarih ("6 Ekim 2026"), "DEVAMI". [DOĞRULANDI metin]
- **İletişim**: harita, "Bize Ulaşın" bilgileri, "Bize Yazın" formu, "GÖNDER". [DOĞRULANDI metin; alanlar doğrulanamadı]
- **İnsan Kaynakları**: Referansta form yok; başvurular e-posta ile. Projede ödev gereği başvuru formu [EKLENDİ].
- **Footer** [DOĞRULANDI]: Üstte V şeklinde çentikli lacivert alan; sütunlar: BİZE ULAŞIN (adres, tel, faks, müşteri hizmetleri), KURUMSAL (Hakkımızda, İnsan Kaynakları, About Us, İletişim, Katalog, Blog), ortada logo + MOBİL UYGULAMAMIZ + SOSYAL AĞLARIMIZ (6 beyaz daire ikon) + BİZDEN HABERDAR OLUN (e-posta + turuncu KAYIT OL + açık rıza onayı), SATIŞ ve GÜVENLİK (KVKK, Mesafeli Satış Sözleşmesi, Ön Bilgilendirme Formu, Satış ve İade Hakkında, Bilgi Toplumu Hizmetleri), ÜYELİK İŞLEMLERİ (Sipariş Takip, İşlem Rehberi); en altta telif satırı.
- **Mobil** [DOĞRULANDI]: Altta sabit lacivert alt menü: Anasayfa, Arama, (ortada yuvarlak logo) Sepetim, Üyelik, Menü.

## 11. URL yapısı karşılaştırması

| Referans | Proje | Not |
|---|---|---|
| `/{slug}.aspx` | `/kitap/{slug}` | Ödev gereği `/kitap/[slug]` |
| `/kitap/{kategori}` | `/kategori/{slug}` | Ödev gereği; `/kitap/{kategori}` adresleri de kategoriye yönlendirilir |
| `/yazarlar/{slug}` | `/yazar/{slug}` (+ `/yazarlar` liste) | |
| `?key=fiyat&order=ASC` | `?sort=price-asc` | Ödev örneği |
| `?sayfa=2` | `?page=2` | |
| `?view=haftalik` | `?view=haftalik` | Aynı |

## 12. Fikri mülkiyet kararları

- Gerçek logo, kitap kapakları, fotoğraflar ve tanıtım metinleri **kullanılmadı**. Kapaklar proje içinde programatik olarak üretilen özgün SVG'lerdir; logo özgün bir "KK" monogramıdır.
- Kurum adı yerine kurgusal **"Kültür Kitap Yayınları"** adı kullanıldı ve her sayfada "eğitim projesi" uyarısı gösterilir; böylece site gerçek kurumun sitesiyle karıştırılamaz. Sayfa düzeni, bileşen yerleşimi, renk ve tipografi referansa sadık tutuldu.
- İletişim bilgileri örnek (kurgusal) değerlerdir.
- Kitap açıklamaları ve yazar biyografileri özgün olarak yazıldı (kısa); referanstan metin kopyalanmadı.
