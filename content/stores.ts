/**
 * Kitabevlerimiz — eğitim projesi için oluşturulmuş ÖRNEK mağaza bilgileri.
 * Mağaza adları, adresler, telefon ve e-posta adresleri gerçek değildir; tanıtım metinleri bu proje için yazılmıştır.
 * Öneri listeleri katalogdaki kitapların slug'larıdır (gösterim sırasında /api/books/batch ile çekilir).
 */

export interface StoreHours { day: string; hours: string }

export interface Store {
  slug: string
  city: string
  name: string
  address: string
  phone: string
  email: string
  /** Vitrin çiziminin renk tonu */
  tone: 'navy' | 'teal' | 'wine' | 'forest' | 'amber' | 'plum'
  /** Bu mağazanın kitap seçkisinin başlığı ve açıklaması */
  theme: { title: string; paragraphs: string[] }
  picks: string[]
  hours: StoreHours[]
}

const WEEKDAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi']

function hours(weekday: string, sunday: string): StoreHours[] {
  return [...WEEKDAYS.map((day) => ({ day, hours: weekday })), { day: 'Pazar', hours: sunday }]
}

export const STORES: Store[] = [
  {
    slug: 'istanbul-kadikoy', city: 'İstanbul', name: 'İstanbul / Kadıköy Kitabevi', tone: 'navy',
    address: 'Örnek Mah. Kitap Sok. No: 1, Kadıköy / İstanbul', phone: '0216 000 00 01', email: 'kadikoy@kulturkitap.test',
    theme: { title: '‘Vapur Yolculuğu’ Başlıklı Kitap Önerilerimiz', paragraphs: ['İki yaka arasındaki kısa yolculuklar, bir kitabın ilk bölümünü bitirmek için en güzel zamandır.', 'Bu seçkide martıların eşliğinde okunacak, hem kısa hem de insanı uzaklara götüren kitapları bir araya getirdik.'] },
    picks: ['satranc', 'beyaz-geceler', 'kurk-mantolu-madonna', 'olaganustu-bir-gece', 'marti', 'deniz-feneri', 'kendine-ait-bir-oda', 'ilk-ask'],
    hours: hours('10:00 – 21:00', '11:00 – 20:00')
  },
  {
    slug: 'istanbul-beyoglu', city: 'İstanbul', name: 'İstanbul / Beyoğlu Kitabevi', tone: 'wine',
    address: 'Örnek Cad. No: 24, Beyoğlu / İstanbul', phone: '0212 000 00 02', email: 'beyoglu@kulturkitap.test',
    theme: { title: '‘Şehrin Hafızası’ Başlıklı Kitap Önerilerimiz', paragraphs: ['Sokaklar, kahvehaneler ve eski konaklar; şehirler kendi hikâyelerini taşlarına yazar.', 'Bu seçki, bir şehrin geçmişini ve insanlarını anlatan roman ve incelemeleri bir araya getiriyor.'] },
    picks: ['araba-sevdasi', 'osmanlida-kahve-ve-kahvehaneler', 'istanbul-gravurleri-albumu', 'felatun-bey-ile-rakim-efendi', 'intibah', 'dunun-dunyasi', 'hasan-mellah'],
    hours: hours('10:00 – 22:00', '11:00 – 21:00')
  },
  {
    slug: 'istanbul-uskudar', city: 'İstanbul', name: 'İstanbul / Üsküdar Kitabevi', tone: 'teal',
    address: 'Deneme Sok. No: 8, Üsküdar / İstanbul', phone: '0216 000 00 03', email: 'uskudar@kulturkitap.test',
    theme: { title: '‘Ailece Okuma’ Başlıklı Kitap Önerilerimiz', paragraphs: ['Akşam yemeğinden sonra birlikte okunan bir masal, bir ailenin en güzel ortak anılarından biri olabilir.', 'Küçük ve büyük okurların aynı sayfada buluşabileceği kitapları seçtik.'] },
    picks: ['pinokyo', 'heidi', 'gizli-bahce', 'oz-buyucusu', 'alice-harikalar-diyarinda', 'andersen-masallari', 'ezop-masallari'],
    hours: hours('10:00 – 20:00', 'Kitabevimiz pazar günleri kapalıdır.')
  },
  {
    slug: 'ankara-kizilay', city: 'Ankara', name: 'Ankara / Kızılay Kitabevi', tone: 'forest',
    address: 'Deneme Bulvarı No: 8, Çankaya / Ankara', phone: '0312 000 00 04', email: 'kizilay@kulturkitap.test',
    theme: { title: '‘Düşünce Tarihi’ Başlıklı Kitap Önerilerimiz', paragraphs: ['Felsefenin büyük soruları yüzyıllardır aynı; her kuşak onları yeniden soruyor.', 'Antik çağdan modern zamanlara uzanan bu seçki, düşünce tarihine sağlam bir giriş sunuyor.'] },
    picks: ['devlet', 'sokratesin-savunmasi', 'kendime-dusunceler', 'yontem-uzerine-konusma', 'ahlakin-soykutugu-ustune', 'boyle-buyurdu-zerdust', 'denemeler'],
    hours: hours('09:30 – 20:00', 'Kitabevimiz pazar günleri kapalıdır.')
  },
  {
    slug: 'ankara-bahcelievler', city: 'Ankara', name: 'Ankara / Bahçelievler Kitabevi', tone: 'amber',
    address: 'Örnek Cad. No: 41, Çankaya / Ankara', phone: '0312 000 00 05', email: 'bahcelievler@kulturkitap.test',
    theme: { title: '‘Bilimin Peşinde’ Başlıklı Kitap Önerilerimiz', paragraphs: ['Merak her keşfin başlangıcıdır.', 'Bilim insanlarının hayatlarından evrenin sırlarına uzanan kitaplarla merakınızı besleyin.'] },
    picks: ['turlerin-kokeni', 'marie-curie-isigin-pesinde', 'gokyuzunu-kesfediyorum', 'geometri', 'algoritmalar-caginda-toplum', 'zaman-makinesi'],
    hours: hours('10:00 – 20:00', '12:00 – 18:00')
  },
  {
    slug: 'izmir-alsancak', city: 'İzmir', name: 'İzmir / Alsancak Kitabevi', tone: 'teal',
    address: 'Örnek Sok. No: 5, Konak / İzmir', phone: '0232 000 00 06', email: 'alsancak@kulturkitap.test',
    theme: { title: '‘Deniz ve Macera’ Başlıklı Kitap Önerilerimiz', paragraphs: ['Kordon’da esen rüzgâr insana hep bir yolculuğu hatırlatır.', 'Denizlerde, adalarda ve uzak diyarlarda geçen macera kitaplarını sizin için seçtik.'] },
    picks: ['denizler-altinda-yirmi-bin-fersah', 'seksen-gunde-devri-alem', 'martin-eden', 'vahsetin-cagrisi', 'beyaz-dis', 'kirk-ada', 'tom-sawyerin-maceralari'],
    hours: hours('10:00 – 21:00', '11:00 – 20:00')
  },
  {
    slug: 'izmir-karsiyaka', city: 'İzmir', name: 'İzmir / Karşıyaka Kitabevi', tone: 'plum',
    address: 'Deneme Cad. No: 12, Karşıyaka / İzmir', phone: '0232 000 00 07', email: 'karsiyaka@kulturkitap.test',
    theme: { title: '‘Şiirin Sesi’ Başlıklı Kitap Önerilerimiz', paragraphs: ['Bazı dizeler bir ömür boyunca insanın yanında taşınır.', 'Klasik ve çağdaş şiirden, sesli okunmaya değer kitaplar.'] },
    picks: ['divandan-secmeler', 'gitanjali', 'ay-bahcesi', 'faust', 'ilyada', 'odysseia'],
    hours: hours('10:00 – 20:00', 'Kitabevimiz pazar günleri kapalıdır.')
  },
  {
    slug: 'bursa-osmangazi', city: 'Bursa', name: 'Bursa Kitabevi', tone: 'navy',
    address: 'Örnek Mah. Deneme Cad. No: 7, Osmangazi / Bursa', phone: '0224 000 00 08', email: 'bursa@kulturkitap.test',
    theme: { title: '‘Klasiklerle Tanışma’ Başlıklı Kitap Önerilerimiz', paragraphs: ['Klasiklere nereden başlayacağını soranlar için kısa ve etkileyici eserler.', 'Bu seçkideki kitaplar bir oturuşta okunabilir; ama etkisi uzun süre devam eder.'] },
    picks: ['insan-neyle-yasar', 'ivan-ilyicin-olumu', 'palto', 'donusum', 'babaya-mektup', 'bir-idam-mahkumunun-son-gunu', 'yuzbasinin-kizi'],
    hours: hours('10:00 – 19:00', 'Kitabevimiz pazar günleri kapalıdır.')
  },
  {
    slug: 'antalya-muratpasa', city: 'Antalya', name: 'Antalya Kitabevi', tone: 'amber',
    address: 'Örnek Bulvarı No: 17, Muratpaşa / Antalya', phone: '0242 000 00 09', email: 'antalya@kulturkitap.test',
    theme: { title: '‘Antik Dünya’ Başlıklı Kitap Önerilerimiz', paragraphs: ['Kadim kentlerin arasında yaşayanlar için antik çağın hikâyeleri hiç uzak değildir.', 'Destanlardan gündelik hayata, antik dünyaya açılan bir pencere.'] },
    picks: ['antik-yunanda-gundelik-hayat', 'ilyada', 'odysseia', 'devlet', 'ipek-yolu-kisa-bir-tarih', 'mukaddime'],
    hours: hours('10:00 – 22:00', '11:00 – 21:00')
  },
  {
    slug: 'eskisehir-odunpazari', city: 'Eskişehir', name: 'Eskişehir Kitabevi', tone: 'wine',
    address: 'Deneme Sok. No: 3, Odunpazarı / Eskişehir', phone: '0222 000 00 10', email: 'eskisehir@kulturkitap.test',
    theme: { title: '‘Öğrenci Rafı’ Başlıklı Kitap Önerilerimiz', paragraphs: ['Üniversite yıllarında okunan kitaplar, insanın düşünce dünyasını kalıcı olarak şekillendirir.', 'Sınav dönemlerinin arasında bile okunabilecek ilham verici eserler.'] },
    picks: ['savas-sanati', 'hukumdar', 'uluslarin-zenginligi', 'yazmak-uzerine-soylesiler', 'satranc-temelleri', 'kendime-dusunceler'],
    hours: hours('10:00 – 21:00', '12:00 – 19:00')
  },
  {
    slug: 'trabzon-ortahisar', city: 'Trabzon', name: 'Trabzon Kitabevi', tone: 'forest',
    address: 'Örnek Cad. No: 22, Ortahisar / Trabzon', phone: '0462 000 00 11', email: 'trabzon@kulturkitap.test',
    theme: { title: '‘Yağmurlu Günler’ Başlıklı Kitap Önerilerimiz', paragraphs: ['Camda yağmur sesi varken uzun bir romana dalmak gibisi yok.', 'Sayfaları çevirdikçe sizi içine çeken kalın romanlar bu seçkide.'] },
    picks: ['suc-ve-ceza', 'budala', 'oliver-twist', 'iki-sehrin-hikayesi', 'gurur-ve-onyargi', 'don-quijote-i'],
    hours: hours('10:00 – 20:00', 'Kitabevimiz pazar günleri kapalıdır.')
  },
  {
    slug: 'gaziantep-sahinbey', city: 'Gaziantep', name: 'Gaziantep Kitabevi', tone: 'plum',
    address: 'Deneme Mah. Örnek Sok. No: 9, Şahinbey / Gaziantep', phone: '0342 000 00 12', email: 'gaziantep@kulturkitap.test',
    theme: { title: '‘Sofra ve Kültür’ Başlıklı Kitap Önerilerimiz', paragraphs: ['Bir şehrin mutfağı, tarihinin en lezzetli anlatıcısıdır.', 'Yemek kültüründen gündelik yaşama uzanan keyifli okumalar.'] },
    picks: ['anadolu-mutfagindan-tarifler', 'osmanlida-kahve-ve-kahvehaneler', 'balkonda-bahcecilik', 'cizgilerle-nasreddin-hoca', 'yalniz-efe', 'kuyucakli-yusuf'],
    hours: hours('10:00 – 21:00', '12:00 – 20:00')
  }
]

export function findStore(slug: string): Store | undefined {
  return STORES.find((s) => s.slug === slug)
}
