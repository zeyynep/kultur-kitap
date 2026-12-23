# Kültür Kitap Yayınları – Proje Raporu

**Ders:** Web Programlama
**Öğrenci:** Zeynep Uzun
**Öğrenci Numarası:** 230101089

## 1. Amaç ve kapsam

Bu projenin amacı, Türkiye İş Bankası Kültür Yayınları
(iskultur.com.tr) web sitesindeki e-ticaret deneyimini analiz
ederek Nuxt 3 ve Express teknolojileriyle eğitim amaçlı bir
kitap satış uygulaması geliştirmektir.

Projede ana sayfa, kategori, kitap detayı, arama, okuma
listesi, sepet, üyelik, sipariş ve kurumsal sayfalar
oluşturulmuştur. Ödev gereksinimleri doğrultusunda ayrıca
bir yönetim paneli geliştirilmiştir. Kurgusal marka ve
özgün görseller kullanılmıştır.

## 2. Referans analizi yöntemi

Referans site masaüstü ve mobil ekran boyutlarında
incelenmiştir. Sayfa yapıları, navigasyon, kitap kartları,
renkler, URL biçimleri ve kullanıcı etkileşimleri analiz
edilmiştir.

Gözlemler REFERENCE-ANALYSIS.md dosyasında doğrulanan,
tahmin edilen ve projeye eklenen özellikler şeklinde
belgelenmiştir. Sayfa, bileşen ve etkileşim envanterleri
hazırlanmıştır.

## 3. Proje mimarisi

- Ön yüz: Nuxt 3, Vue 3 ve TypeScript.
- Bileşen mimarisi: Atomic Design.
- Durum yönetimi: 8 Pinia store.
- Yeniden kullanılabilir mantık: 14 composable.
- Sayfa erişim kontrolü: 4 middleware.
- Sunucu: Express 5 ve TypeScript.
- Katalog verileri: Yerel JSON API.
- Kimlik doğrulama: Firebase Authentication.
- Kullanıcı verileri: Cloud Firestore ve Firebase Admin SDK.

Render stratejileri olarak katalog sayfalarında SSR,
statik bilgilendirme sayfalarında SSG, hesap ve yönetim
sayfalarında CSR kullanılmıştır.

### Mimari diyagram

```
Kullanıcı / Tarayıcı
         |
         v
Nuxt 3 + Vue 3 -----> Firebase Authentication
         |
         v
     Express API
       /     \
      v       v
Yerel JSON   Cloud Firestore
(Katalog)    (Kullanıcı verileri)
```

## 4. Öne çıkan özellikler

- Türkçe karakter duyarsız arama ve anlık öneriler.
- Kategori filtreleme, sıralama ve sayfalama.
- Misafir ve üye sepeti yönetimi.
- Sunucu tarafında fiyat ve stok doğrulaması.
- İndirim kodu ve ödeme simülasyonu.
- E-posta doğrulama ve şifre sıfırlama.
- Sipariş takibi ve okuma listesi.
- Kitap, kategori, kullanıcı, sipariş ve içerik yönetimi.
- Responsive tasarım ve SEO yapılandırması.

## 5. Test ve kalite

Projede Vitest birim ve API testleri, uçtan uca kullanıcı
akışı testleri ve farklı ekran genişliklerine yönelik
kontroller bulunmaktadır.

Gerçek Firebase projesi oluşturularak üyelik, e-posta
doğrulama, şifre sıfırlama ve giriş işlemleri test edilmiştir.
Kullanıcı, sepet, okuma listesi, adres ve sipariş
koleksiyonlarının Firestore üzerinde oluştuğu gözlemlenmiştir.

Yönetim paneline giriş ve giriş yapmamış kullanıcıların
yönetim API'sine erişememesi kontrol edilmiştir.

Proje Git ile sürümlendirilmiş ve 52 commit içeren kaynak
kod deposu GitHub'a yüklenmiştir.

## 6. Karşılaşılan sorunlar ve çözümler

- Hydration uyuşmazlıkları istemci tarafında kontrollü
  gösterim ile giderilmiştir.
- Türkçe karakter dönüşümünden kaynaklanan indirim kodu
  sorunları düzeltilmiştir.
- Firebase yapılandırması bulunmadığında çalışabilen
  alternatif demo modu geliştirilmiştir.
- Yerel sunuculardaki port çakışmaları giderilmiş ve
  Firebase bağlantısı yeniden kontrol edilmiştir.
- Gizli ortam değişkenlerinin GitHub'a yüklenmemesi
  için .gitignore ve Git geçmişi kontrol edilmiştir.

## 7. Yapay zekâ kullanımı

Yapay zekâdan gereksinim analizi, geliştirme planı,
kod oluşturma, hata çözümü, test ve dokümantasyon
aşamalarında destek alınmıştır.

Firebase kurulumu, kullanıcı işlemleri, sipariş
kayıtları ve GitHub yükleme işlemleri uygulamalı
olarak kontrol edilmiştir. Süreç boyunca kullanılan
yapay zekâ desteği AI-LOG.md dosyasında belgelenmiştir.

## 8. Sınırlılıklar ve geliştirme önerileri

Ödeme işlemleri simülasyondur ve gerçek kart bilgileri
alınmamaktadır. Katalog verileri yerel JSON dosyalarında
tutulmaktadır. Bazı sayfalarda görsel düzen ve içerik
farklılıkları bulunmaktadır.

Gelecekte gerçek ödeme altyapısı entegrasyonu, görsel
regresyon testleri ve içeriklerin geliştirilmesi
planlanabilir.