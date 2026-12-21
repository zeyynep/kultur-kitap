/**
 * Kurumsal ve yasal sayfaların içeriği. Metinler bu eğitim projesi için özgün olarak yazılmıştır;
 * kurum bilgileri kurgusaldır ve hukuki metin niteliği taşımaz.
 */
import type { BreadcrumbItem } from '~/types/ui'

export interface StaticPageContent {
  slug: string
  title: string
  description: string
  lead?: string
  parent?: BreadcrumbItem
  updated: string
  sections: { heading?: string; paragraphs?: string[]; list?: string[] }[]
}

const kurumsal: BreadcrumbItem = { label: 'Kurumsal', to: '/hakkimizda' }
const satis: BreadcrumbItem = { label: 'Satış ve Güvenlik', to: '/satis-ve-iade-hakkinda' }
const UPDATED = '1 Aralık 2026'

export const staticPages: Record<string, StaticPageContent> = {
  hakkimizda: {
    slug: 'hakkimizda',
    title: 'Hakkımızda',
    description: 'Kültür Kitap Yayınları hakkında: yayın anlayışımız, dizilerimiz ve okurlarımıza bakışımız.',
    lead: 'Kültür Kitap Yayınları, dünya ve Türk edebiyatının klasiklerini, düşünce ve bilim yapıtlarını, çocuk ve gençlik kitaplarını geniş okur kitlelerine ulaştırmayı amaçlayan kurgusal bir yayınevidir.',
    parent: kurumsal,
    updated: UPDATED,
    sections: [
      { heading: 'Yayın Anlayışımız', paragraphs: ['Kitabın, toplumun kültürel birikimini kuşaktan kuşağa aktaran en önemli araç olduğuna inanıyoruz. Bu nedenle yayın programımızı kalıcı yapıtlar üzerine kuruyor; her kitabı titiz bir çeviri, editörlük ve tasarım sürecinden geçiriyoruz.', 'Klasikler dizimizde antik çağdan 20. yüzyıla uzanan temel yapıtları, Modern Klasikler dizimizde ise yakın dönemin kalıcı romanlarını ve öykülerini okurlarla buluşturuyoruz.'] },
      { heading: 'Dizilerimiz', list: ['Hasan Âli Yücel Klasikler Dizisi', 'Modern Klasikler Dizisi', 'Türk Edebiyatı Klasikleri Dizisi', 'Çocuk Klasikleri Dizisi', 'Kılavuz Dizisi', 'Bilim Dizisi', 'Özel Dizi'] },
      { heading: 'Okurlarımızla', paragraphs: ['Kitabevlerimiz, internet sitemiz ve etkinliklerimizle okurlarımıza ulaşıyor; Kitapçılarımız Öneriyor gibi seçkilerle okuma yolculuğuna rehberlik etmeyi amaçlıyoruz.'] }
    ]
  },
  'about-us': {
    slug: 'about-us',
    title: 'About Us',
    description: 'About Kültür Kitap Yayınları — a fictional publisher created for an educational web programming project.',
    lead: 'Kültür Kitap Yayınları is a fictional publishing house created for a university web programming project. It publishes world classics, Turkish literature, children’s books and non-fiction.',
    parent: kurumsal,
    updated: UPDATED,
    sections: [
      { heading: 'Our Mission', paragraphs: ['We believe books are the most durable carriers of culture. Our programme focuses on lasting works, each prepared through careful translation, editing and design.'] },
      { heading: 'Our Series', paragraphs: ['Our catalogue includes the Classics series, the Modern Classics series, Turkish Literature Classics, Children’s Classics, the Guide series, the Science series and special editions.'] },
      { heading: 'Contact', paragraphs: ['This website is a demonstration project. Contact details shown on the site are fictional samples.'] }
    ]
  },
  'satis-ve-iade-hakkinda': {
    slug: 'satis-ve-iade-hakkinda',
    title: 'Satış ve İade Hakkında',
    description: 'Sipariş, kargo, iade ve değişim koşulları hakkında bilgilendirme.',
    parent: satis,
    updated: UPDATED,
    sections: [
      { heading: 'Siparişler', paragraphs: ['Sitemiz üzerinden üye olarak veya üye olmadan sipariş verebilirsiniz. Hafta içi saat 10:00’a kadar verilen siparişler aynı gün kargoya verilir.', 'Sipariş sırasında fiyat ve stok bilgileri sunucu tarafında yeniden kontrol edilir; stokta olmayan ürünler için sipariş oluşturulmaz.'] },
      { heading: 'Kargo', paragraphs: ['750 TL ve üzeri alışverişlerde kargo ücretsizdir. Bu tutarın altındaki siparişlerde seçilen kargo firmasının ücreti uygulanır.'] },
      { heading: 'İade ve Değişim', paragraphs: ['Teslim aldığınız ürünü 14 gün içinde, kullanılmamış ve yeniden satılabilir durumda olması koşuluyla iade edebilirsiniz.', 'Hasarlı veya hatalı ürünlerde kargo ücreti tarafımızca karşılanır.'] },
      { heading: 'Ödeme', paragraphs: ['Bu proje bir eğitim çalışmasıdır: ödeme adımı simüle edilir, gerçek ödeme alınmaz ve kart bilgisi istenmez veya saklanmaz.'] }
    ]
  },
  'gizlilik-politikasi': {
    slug: 'gizlilik-politikasi',
    title: 'Gizlilik Politikası',
    description: 'Kişisel verilerinizin nasıl işlendiğine ve korunduğuna dair bilgilendirme.',
    parent: satis,
    updated: UPDATED,
    sections: [
      { heading: 'Toplanan Bilgiler', list: ['Üyelik bilgileri: ad soyad, e-posta adresi, telefon (isteğe bağlı)', 'Sipariş bilgileri: teslimat ve fatura adresleri, sipariş içeriği', 'Okuma listesi ve sepet içeriği', 'Teknik bilgiler: tarayıcıda saklanan oturum ve tercih bilgileri'] },
      { heading: 'Kullanım Amacı', paragraphs: ['Bilgileriniz yalnızca siparişlerinizi işlemek, hesabınızı yönetmek ve size daha iyi bir alışveriş deneyimi sunmak için kullanılır.'] },
      { heading: 'Güvenlik', paragraphs: ['Her kullanıcı yalnızca kendi kişisel verilerine erişebilir. Yetkilendirme hem arayüzde hem de sunucu tarafında kontrol edilir. Ödeme bilgisi toplanmaz.'] },
      { heading: 'Çerezler ve Yerel Depolama', paragraphs: ['Misafir sepetiniz, arama geçmişiniz ve son gezdiğiniz kitaplar tarayıcınızın yerel deposunda tutulur. Bu verileri tarayıcı ayarlarınızdan silebilirsiniz.'] }
    ]
  },
  'kullanim-kosullari': {
    slug: 'kullanim-kosullari',
    title: 'Kullanım Koşulları',
    description: 'Site kullanımına ilişkin koşullar.',
    parent: satis,
    updated: UPDATED,
    sections: [
      { paragraphs: ['Bu siteyi kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız.'] },
      { heading: 'Hesap Güvenliği', paragraphs: ['Hesabınızın ve şifrenizin güvenliğinden siz sorumlusunuz. Şüpheli bir durum fark ederseniz şifrenizi değiştirmenizi öneririz.'] },
      { heading: 'İçerik', paragraphs: ['Sitedeki kitap kapakları ve görseller bu proje için programatik olarak üretilmiş özgün çalışmalardır. Kitap tanıtım metinleri özgün olarak yazılmıştır.'] },
      { heading: 'Sorumluluk', paragraphs: ['Site eğitim amaçlıdır; fiyatlar, stoklar ve kurum bilgileri örnek verilerdir.'] }
    ]
  },
  'mesafeli-satis-sozlesmesi': {
    slug: 'mesafeli-satis-sozlesmesi',
    title: 'Mesafeli Satış Sözleşmesi',
    description: 'Mesafeli satış sözleşmesi (örnek metin).',
    parent: satis,
    updated: UPDATED,
    sections: [
      { heading: 'Madde 1 – Taraflar', paragraphs: ['Satıcı: Kültür Kitap Yayınları (örnek kurum). Alıcı: Sitede sipariş veren üye veya misafir kullanıcı.'] },
      { heading: 'Madde 2 – Konu', paragraphs: ['İşbu sözleşmenin konusu, alıcının sitede elektronik ortamda siparişini verdiği ürünlerin satışı ve teslimine ilişkin tarafların hak ve yükümlülüklerinin belirlenmesidir.'] },
      { heading: 'Madde 3 – Teslimat', paragraphs: ['Ürünler, sipariş sırasında belirtilen teslimat adresine seçilen kargo firması aracılığıyla gönderilir.'] },
      { heading: 'Madde 4 – Cayma Hakkı', paragraphs: ['Alıcı, ürünü teslim aldığı tarihten itibaren 14 gün içinde herhangi bir gerekçe göstermeksizin cayma hakkını kullanabilir.'] },
      { heading: 'Madde 5 – Ödeme', paragraphs: ['Bu eğitim projesinde ödeme simüle edilir; gerçek bir tahsilat yapılmaz.'] }
    ]
  },
  'on-bilgilendirme-formu': {
    slug: 'on-bilgilendirme-formu',
    title: 'Ön Bilgilendirme Formu',
    description: 'Sipariş öncesi ön bilgilendirme formu (örnek metin).',
    parent: satis,
    updated: UPDATED,
    sections: [
      { paragraphs: ['Siparişinizi tamamlamadan önce ürünlerin temel nitelikleri, vergiler dahil toplam fiyatı, ödeme ve teslimat bilgileri sipariş özet ekranında tarafınıza sunulur.'] },
      { heading: 'Teslimat Süresi', paragraphs: ['Hafta içi saat 10:00’a kadar verilen siparişler aynı gün kargoya verilir. Teslimat süresi kargo firmasına göre 1–3 iş günüdür.'] },
      { heading: 'Şikâyet ve İtirazlar', paragraphs: ['Şikâyetlerinizi iletişim sayfamızdaki form aracılığıyla iletebilirsiniz.'] }
    ]
  },
  'kargo-bilgilendirme': {
    slug: 'kargo-bilgilendirme',
    title: 'Kargo Bilgilendirme',
    description: 'Kargo firmaları, ücretler ve teslimat süreleri.',
    parent: satis,
    updated: UPDATED,
    sections: [
      { heading: 'Kargo Firmaları', list: ['Yurtiçi Kargo — 120,00 TL', 'Aras Kargo — 120,00 TL'] },
      { heading: 'Ücretsiz Kargo', paragraphs: ['750 TL ve üzeri siparişlerde kargo ücretsizdir. Sepet sayfasında ücretsiz kargoya kalan tutar gösterilir.'] },
      { heading: 'Teslimat Süresi', paragraphs: ['Kargo firmalarında yaşanabilecek yoğunluklarda siparişinizi bekletmemek için farklı bir kargo firması ile gönderim yapılabilir.'] }
    ]
  },
  'sik-sorulan-sorular': {
    slug: 'sik-sorulan-sorular',
    title: 'Sık Sorulan Sorular',
    description: 'Üyelik, sipariş, kargo ve okuma listesi hakkında sık sorulan sorular.',
    updated: UPDATED,
    sections: [
      { heading: 'Üye olmadan sipariş verebilir miyim?', paragraphs: ['Evet. Ödeme adımında “Üye olmadan devam et” seçeneğiyle misafir olarak sipariş verebilirsiniz. Siparişinizi Sipariş Takip sayfasından sipariş numarası ve e-posta adresinizle sorgulayabilirsiniz.'] },
      { heading: 'Okuma listesi nedir?', paragraphs: ['Okumak istediğiniz kitapları kaydedebileceğiniz kişisel listedir. Kitap detay sayfasındaki “Okuma Listeme Ekle” düğmesiyle kitap ekleyebilir, listenizden doğrudan sepete aktarabilirsiniz. Bu özellik için üye girişi gerekir.'] },
      { heading: 'Sepetim neden değişti?', paragraphs: ['Sepetinizdeki fiyat ve stoklar belirli aralıklarla sunucuda kontrol edilir. Bir kitap tükenirse veya stok azalırsa sepetiniz otomatik olarak güncellenir ve bilgilendirilirsiniz.'] },
      { heading: 'Giriş yaptığımda misafir sepetime ne olur?', paragraphs: ['Misafir olarak eklediğiniz kitaplar, giriş yaptığınızda üye sepetinizle birleştirilir; aynı kitap iki sepette varsa adetler toplanır.'] },
      { heading: 'İndirim kodu kullanabilir miyim?', paragraphs: ['Sepet sayfasındaki “İndirim Kodu Gir” alanına kodunuzu yazıp UYGULA düğmesine basabilirsiniz. Örnek kodlar: KITAP10, OKUMA50.'] }
    ]
  },
  'kisisel-verilerin-korunmasi': {
    slug: 'kisisel-verilerin-korunmasi',
    title: 'KVKK Aydınlatma Metni',
    description: 'Kişisel verilerin korunması hakkında aydınlatma metni (örnek).',
    parent: satis,
    updated: UPDATED,
    sections: [
      { paragraphs: ['6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında, veri sorumlusu sıfatıyla kişisel verilerinizi aşağıda açıklanan amaçlarla işlediğimizi bildiririz. (Örnek metin)'] },
      { heading: 'İşlenen Veriler', list: ['Kimlik ve iletişim bilgileri', 'Sipariş ve teslimat bilgileri', 'Bülten aboneliği için e-posta adresi (açık rıza ile)'] },
      { heading: 'Haklarınız', paragraphs: ['Kişisel verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme haklarına sahipsiniz. Taleplerinizi iletişim sayfamızdan iletebilirsiniz.'] }
    ]
  },
  'islem-rehberi': {
    slug: 'islem-rehberi',
    title: 'İşlem Rehberi',
    description: 'Adım adım alışveriş rehberi: sepete ekleme, ödeme ve sipariş takibi.',
    updated: UPDATED,
    sections: [
      { heading: '1. Kitabı Bulun', paragraphs: ['Arama simgesine tıklayarak kitap adı, yazar, ISBN, çevirmen, dizi veya kategoriye göre arama yapabilir; menüden kategorilere göz atabilirsiniz.'] },
      { heading: '2. Sepete Ekleyin', paragraphs: ['Kitap kartındaki veya detay sayfasındaki “Sepete Ekle” düğmesini kullanın. Header’daki sepet kutusunda ürün sayısı güncellenir.'] },
      { heading: '3. Sepeti Onaylayın', paragraphs: ['Sepet sayfasında adetleri düzenleyebilir, indirim kodu uygulayabilir ve “SEPETİ ONAYLA” düğmesiyle ödeme adımına geçebilirsiniz.'] },
      { heading: '4. Teslimat ve Ödeme', paragraphs: ['Üye girişi yapın veya misafir olarak devam edin; teslimat/fatura adresinizi, kargo firmasını ve ödeme yöntemini seçip siparişi tamamlayın. Ödeme simülasyondur.'] },
      { heading: '5. Siparişi Takip Edin', paragraphs: ['Üyeler “Hesabım > Siparişlerim” sayfasından, misafirler “Sipariş Takip” sayfasından siparişlerinin durumunu görebilir.'] }
    ]
  }
}
