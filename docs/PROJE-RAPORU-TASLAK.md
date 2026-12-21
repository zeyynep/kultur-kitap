# Proje Raporu Taslağı (en fazla 2 sayfa)

> Öğrenci tarafından kendi gözlem ve değerlendirmeleriyle tamamlanmalıdır. Köşeli parantezli alanları doldurun.

**Ders:** Web Programlama · **Öğrenci:** [Ad Soyad, numara] · **Tarih:** [ ]

## 1. Amaç ve kapsam
Türkiye İş Bankası Kültür Yayınları'nın (iskultur.com.tr) kullanıcıya açık web deneyimi; ana sayfa, kategori, kitap detayı, arama, okuma listesi, sepet, üyelik, sipariş ve kurumsal sayfalarıyla Nuxt 3 ve Express kullanılarak yeniden oluşturuldu. Ödev gereği ayrı bir yönetim paneli eklendi. Telif nedeniyle kurgusal marka ve özgün görseller kullanıldı.

## 2. Referans analizi yöntemi
Site tarayıcıda masaüstü ve mobil genişlikte gezildi; bölüm sırası, kart yapısı, renkler, URL biçimleri ve etkileşimler `REFERENCE-ANALYSIS.md`'de "doğrulandı / tahmin / eklendi" ayrımıyla belgelendi.

## 3. Mimari
- **Ön yüz:** Nuxt 3, Atomic Design (18 atom, 21 molecule, 25 organism, 5 layout), 8 Pinia store, 14 composable, 4 route middleware.
- **API:** Express 5 + TypeScript; katalog JSON dosyalarında, kullanıcı verileri Firestore'da (Firebase Admin). Yetki ve fiyat/stok doğrulaması sunucuda.
- **Render:** SSR (katalog, SEO), SSG (yasal sayfalar), CSR (sepet, hesap, admin).
- [Mimari diyagramı ekleyin]

## 4. Öne çıkan özellikler
Türkçe karakter duyarsız anlık arama · URL'de korunan sıralama/filtre · Dönemlik ve kategoriye göre çok satanlar · Misafir/üye sepeti ve girişte birleştirme · 60 saniyelik fiyat/stok kontrolü · Üyeli/misafir ödeme simülasyonu · Sipariş takip · Yönetim paneli · Sitemap ve yapılandırılmış veri.

## 5. Test ve kalite
28 Vitest birim/API testi; 44 sayfanın 7 genişlikte (1920–360 px) HTTP, konsol hatası ve yatay taşma kontrolü; 26 adımlık uçtan uca akış testi; tip kontrolü, ESLint ve production build hatasız.

## 6. Karşılaşılan sorunlar ve çözümler
- Hydration uyuşmazlıkları (oturum/sepet durumu) → `useHydrated` ile istemcide gösterim.
- Türkçe büyük harf dönüşümünün indirim kodlarını bozması → testle yakalanıp düzeltildi.
- Firebase anahtarı olmadan geliştirme → aynı arayüzü uygulayan demo depo.
- [Kendi gözlemlerinizi ekleyin]

## 7. Yapay zekâ kullanımı
Ayrıntılar `AI-LOG.md`'de. [Kendi değerlendirmeniz: yapay zekânın katkısı, kontrol ettiğiniz noktalar, öğrendikleriniz]

## 8. Sınırlılıklar ve geliştirme önerileri
Firebase modunun gerçek projeyle testi, gerçek ödeme altyapısı (iyzico/Stripe test modu), katalog verisinin Firestore'a taşınması, görsel regresyon testleri.
