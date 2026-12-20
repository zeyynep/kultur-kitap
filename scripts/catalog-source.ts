/**
 * Örnek katalog kaynak verisi.
 * Kitap adları ve yazarlar gerçek, kamu malı klasik eserlerden ya da kurgusal örneklerden oluşur.
 * Tanıtım metinleri bu proje için özgün olarak yazılmıştır; referans siteden metin kopyalanmamıştır.
 */

export interface AuthorSource {
  slug: string
  name: string
  birth: number | null
  death: number | null
  bio: string
}

export const authors: AuthorSource[] = [
  { slug: 'fyodor-mihaylovic-dostoyevski', name: 'Fyodor Mihayloviç Dostoyevski', birth: 1821, death: 1881, bio: 'Rus edebiyatının en etkili romancılarından biri. Yapıtlarında vicdan, inanç ve özgürlük sorularını karakterlerinin iç dünyası üzerinden derinlemesine tartışır.' },
  { slug: 'lev-nikolayevic-tolstoy', name: 'Lev Nikolayeviç Tolstoy', birth: 1828, death: 1910, bio: 'Geniş toplumsal panoramaları ve ahlaki sorgulamalarıyla tanınan Rus yazar. Uzun romanlarının yanı sıra kısa öyküleri ve halk anlatılarıyla da okurların ilgisini çeker.' },
  { slug: 'franz-kafka', name: 'Franz Kafka', birth: 1883, death: 1924, bio: 'Prag doğumlu, Almanca yazan modern edebiyatın kurucu isimlerinden. Bürokrasi, yabancılaşma ve suçluluk temalarını kendine özgü, düş benzeri bir anlatımla işler.' },
  { slug: 'stefan-zweig', name: 'Stefan Zweig', birth: 1881, death: 1942, bio: 'Avusturyalı öykü, biyografi ve deneme yazarı. Yoğun duygusal gerilimli novellaları ve Avrupa kültürüne dair tanıklığıyla geniş bir okur kitlesine ulaşmıştır.' },
  { slug: 'jack-london', name: 'Jack London', birth: 1876, death: 1916, bio: 'Maceralı hayatını romanlarına taşıyan Amerikalı yazar. Doğa, hayatta kalma mücadelesi ve toplumsal eşitsizlik yapıtlarının ana eksenleridir.' },
  { slug: 'victor-hugo', name: 'Victor Hugo', birth: 1802, death: 1885, bio: 'Fransız romantizminin öncü şairi, romancısı ve oyun yazarı. Adalet ve insan onuru üzerine yazdıklarıyla toplumsal tartışmalara da yön vermiştir.' },
  { slug: 'anton-pavlovic-cehov', name: 'Anton Pavloviç Çehov', birth: 1860, death: 1904, bio: 'Kısa öykünün ve modern tiyatronun ustası sayılan Rus yazar ve hekim. Gündelik hayatın küçük anlarından büyük insanlık halleri çıkarır.' },
  { slug: 'nikolay-vasilyevic-gogol', name: 'Nikolay Vasilyeviç Gogol', birth: 1809, death: 1852, bio: 'Gerçekçilikle grotesk mizahı buluşturan Rus yazar. Memur dünyasını ve taşra hayatını hicveden yapıtları Rus edebiyatının dönüm noktalarındandır.' },
  { slug: 'ivan-sergeyevic-turgenyev', name: 'İvan Sergeyeviç Turgenyev', birth: 1818, death: 1883, bio: 'Kuşak çatışmalarını ve Rus kırsalını zarif bir üslupla anlatan romancı. Avrupa ile Rus edebiyatı arasında köprü kuran yazarlardandır.' },
  { slug: 'aleksandr-sergeyevic-puskin', name: 'Aleksandr Sergeyeviç Puşkin', birth: 1799, death: 1837, bio: 'Modern Rus edebiyat dilinin kurucusu kabul edilen şair ve yazar. Şiir, öykü ve tarihî romanda kalıcı örnekler bırakmıştır.' },
  { slug: 'oscar-wilde', name: 'Oscar Wilde', birth: 1854, death: 1900, bio: 'İrlandalı oyun yazarı, romancı ve şair. Keskin nükteleri ve estetizm üzerine düşünceleriyle Viktorya dönemi toplumunu eleştirir.' },
  { slug: 'jules-verne', name: 'Jules Verne', birth: 1828, death: 1905, bio: 'Bilimkurgu ve macera edebiyatının öncülerinden Fransız yazar. Yolculuk ve keşif temalı romanları kuşaklar boyunca okunmuştur.' },
  { slug: 'charles-dickens', name: 'Charles Dickens', birth: 1812, death: 1870, bio: 'Viktorya dönemi İngiltere’sinin toplumsal sorunlarını unutulmaz karakterlerle anlatan romancı. Yoksulluk ve çocukluk anlatılarıyla tanınır.' },
  { slug: 'jane-austen', name: 'Jane Austen', birth: 1775, death: 1817, bio: 'İngiliz taşra hayatını ince ironiyle anlatan romancı. Evlilik, sınıf ve bağımsızlık üzerine romanları bugün de güncelliğini korur.' },
  { slug: 'mark-twain', name: 'Mark Twain', birth: 1835, death: 1910, bio: 'Mizahi üslubu ve Mississippi kıyılarındaki çocukluk anlatılarıyla tanınan Amerikalı yazar ve gazeteci.' },
  { slug: 'virginia-woolf', name: 'Virginia Woolf', birth: 1882, death: 1941, bio: 'Bilinç akışı tekniğinin önemli temsilcilerinden İngiliz yazar. Romanları ve denemeleriyle modernist edebiyatı ve kadın yazarlığına dair tartışmaları derinden etkilemiştir.' },
  { slug: 'homeros', name: 'Homeros', birth: null, death: null, bio: 'Antik Yunan destan geleneğinin en büyük adı olarak anılan ozan. Ona atfedilen iki destan Batı edebiyatının temel metinleri arasındadır.' },
  { slug: 'platon', name: 'Platon', birth: null, death: null, bio: 'Antik Yunan felsefesinin kurucu düşünürlerinden. Sokrates’i başkahraman yaptığı diyaloglarıyla adalet, bilgi ve erdem sorularını tartışır.' },
  { slug: 'marcus-aurelius', name: 'Marcus Aurelius', birth: 121, death: 180, bio: 'Roma imparatoru ve Stoacı filozof. Kendi kendine yazdığı notlar, öz denetim ve görev bilinci üzerine kalıcı bir düşünce kaydı oluşturur.' },
  { slug: 'michel-de-montaigne', name: 'Michel de Montaigne', birth: 1533, death: 1592, bio: 'Deneme türünün babası sayılan Fransız düşünür. Kendini gözlemleyerek insan doğasına dair özgür ve kişisel bir sorgulama yürütür.' },
  { slug: 'omer-seyfettin', name: 'Ömer Seyfettin', birth: 1884, death: 1920, bio: 'Türk öykücülüğünün öncü adlarından. Sade bir dille yazdığı hikâyeleri okul çağından itibaren kuşaklar boyunca okunmuştur.' },
  { slug: 'sabahattin-ali', name: 'Sabahattin Ali', birth: 1907, death: 1948, bio: 'Cumhuriyet dönemi Türk edebiyatının güçlü roman ve öykü yazarlarından. Bireyin iç dünyasını ve toplumsal adaletsizliği yalın bir dille anlatır.' },
  { slug: 'namik-kemal', name: 'Namık Kemal', birth: 1840, death: 1888, bio: 'Tanzimat edebiyatının önde gelen şair, oyun yazarı ve gazetecisi. Vatan ve hürriyet kavramlarını edebiyatın merkezine taşımıştır.' },
  { slug: 'mustafa-kemal-ataturk', name: 'Mustafa Kemal Atatürk', birth: 1881, death: 1938, bio: 'Türkiye Cumhuriyeti’nin kurucusu. Kaleme aldığı ve derlenen metinleri, Cumhuriyet’in kuruluş dönemine ilişkin birincil kaynaklardır.' },
  { slug: 'niccolo-machiavelli', name: 'Niccolò Machiavelli', birth: 1469, death: 1527, bio: 'Floransalı devlet adamı ve siyaset düşünürü. Siyasal gücün doğasına dair gerçekçi çözümlemeleri modern siyaset biliminin başlangıcı sayılır.' },
  { slug: 'miguel-de-cervantes', name: 'Miguel de Cervantes', birth: 1547, death: 1616, bio: 'İspanyol romancı, şair ve oyun yazarı. Şövalye romanlarını tiye aldığı yapıtı modern romanın ilk örneklerinden kabul edilir.' },
  { slug: 'johann-wolfgang-von-goethe', name: 'Johann Wolfgang von Goethe', birth: 1749, death: 1832, bio: 'Alman edebiyatının çok yönlü dehası; şair, oyun yazarı, romancı ve doğa bilimci. Romantizm ve klasisizm arasında köprü kurmuştur.' },
  { slug: 'edgar-allan-poe', name: 'Edgar Allan Poe', birth: 1809, death: 1849, bio: 'Gotik öykünün ve polisiye anlatının öncüsü Amerikalı yazar ve şair. Gerilim ve atmosfer kurmadaki ustalığıyla tanınır.' },
  { slug: 'hans-christian-andersen', name: 'Hans Christian Andersen', birth: 1805, death: 1875, bio: 'Danimarkalı masal yazarı. Hüzün ile umudu birleştiren masalları dünyanın pek çok diline çevrilmiştir.' },
  { slug: 'lewis-carroll', name: 'Lewis Carroll', birth: 1832, death: 1898, bio: 'Matematikçi kimliğini oyunbaz bir edebiyatla birleştiren İngiliz yazar. Mantık oyunları ve sözcük şakalarıyla dolu kitapları çocuklar kadar yetişkinleri de büyüler.' },
  { slug: 'charles-darwin', name: 'Charles Darwin', birth: 1809, death: 1882, bio: 'Doğal seçilim yoluyla evrim kuramını geliştiren İngiliz doğa bilimci. Gözlemlerine dayanan yapıtları biyoloji biliminin temelini oluşturur.' },
  { slug: 'h-g-wells', name: 'H. G. Wells', birth: 1866, death: 1946, bio: 'Bilimkurgu türünün kurucularından İngiliz yazar. Zaman yolculuğu ve görünmezlik gibi fikirleri toplumsal eleştiriyle birleştirir.' },
  { slug: 'ahmet-mithat-efendi', name: 'Ahmet Mithat Efendi', birth: 1844, death: 1912, bio: 'Tanzimat döneminin üretken romancısı ve gazetecisi. Okuru eğitmeyi amaçlayan anlatılarıyla Türk romanının gelişiminde önemli rol oynamıştır.' },
  { slug: 'recaizade-mahmut-ekrem', name: 'Recaizade Mahmut Ekrem', birth: 1847, death: 1914, bio: 'Tanzimat edebiyatının şair ve romancısı. Batılılaşma tartışmalarını mizahi bir dille işlediği romanıyla tanınır.' },
  { slug: 'carlo-collodi', name: 'Carlo Collodi', birth: 1826, death: 1890, bio: 'İtalyan gazeteci ve çocuk edebiyatı yazarı. Tahta bir kuklanın serüvenlerini anlattığı kitabıyla dünya klasikleri arasına girmiştir.' },
  { slug: 'johanna-spyri', name: 'Johanna Spyri', birth: 1827, death: 1901, bio: 'İsviçreli çocuk kitapları yazarı. Alp dağlarındaki yaşamı sıcak bir dille anlatan romanıyla tanınır.' },
  { slug: 'frances-hodgson-burnett', name: 'Frances Hodgson Burnett', birth: 1849, death: 1924, bio: 'İngiliz-Amerikalı romancı ve oyun yazarı. Çocukların iç dünyasını ve iyileşmeyi konu alan romanlarıyla bilinir.' },
  { slug: 'l-frank-baum', name: 'L. Frank Baum', birth: 1856, death: 1919, bio: 'Amerikalı çocuk kitapları yazarı. Yarattığı büyülü ülke, Amerikan çocuk edebiyatının en sevilen dünyalarından biridir.' },
  { slug: 'grimm-kardesler', name: 'Grimm Kardeşler', birth: null, death: null, bio: 'Halk masallarını derleyip yazıya geçiren Alman dilbilimci kardeşler Jacob ve Wilhelm Grimm. Derlemeleri masal geleneğinin temel kaynaklarındandır.' },
  { slug: 'ezop', name: 'Ezop', birth: null, death: null, bio: 'Antik Yunan’da yaşadığı kabul edilen fabl anlatıcısı. Hayvanlar üzerinden ders veren kısa öyküleri yüzyıllardır anlatılmaktadır.' },
  { slug: 'jose-raul-capablanca', name: 'José Raúl Capablanca', birth: 1888, death: 1942, bio: 'Kübalı dünya satranç şampiyonu. Sade ve berrak oyun anlayışını aktardığı eğitim kitaplarıyla satranççıların temel başvuru kaynaklarından birini yazmıştır.' },
  { slug: 'sun-tzu', name: 'Sun Tzu', birth: null, death: null, bio: 'Antik Çin’in strateji düşünürü. Ona atfedilen kısa metin, strateji ve liderlik alanında bugün de yeniden yorumlanmaktadır.' },
  { slug: 'adam-smith', name: 'Adam Smith', birth: 1723, death: 1790, bio: 'İskoç ahlak felsefecisi ve iktisatçı. İş bölümü ve piyasa üzerine çözümlemeleriyle klasik iktisadın kurucusu sayılır.' },
  { slug: 'ibn-haldun', name: 'İbn Haldun', birth: 1332, death: 1406, bio: 'Kuzey Afrikalı tarihçi ve düşünür. Toplumların yükseliş ve çöküşünü açıklamaya çalışan yaklaşımıyla tarih felsefesinin öncülerindendir.' },
  { slug: 'rene-descartes', name: 'René Descartes', birth: 1596, death: 1650, bio: 'Fransız filozof ve matematikçi. Yöntemli şüphe anlayışıyla modern felsefenin başlangıç noktalarından birini oluşturur.' },
  { slug: 'friedrich-nietzsche', name: 'Friedrich Nietzsche', birth: 1844, death: 1900, bio: 'Alman filozof ve filolog. Ahlak, değerler ve kültür üzerine radikal sorgulamalarıyla 20. yüzyıl düşüncesini derinden etkilemiştir.' },
  { slug: 'yunus-emre', name: 'Yunus Emre', birth: null, death: null, bio: 'Anadolu’da Türkçe tasavvuf şiirinin en büyük temsilcisi. Sade ve içten dizeleri yüzyıllardır dilden dile dolaşır.' },
  { slug: 'rabindranath-tagore', name: 'Rabindranath Tagore', birth: 1861, death: 1941, bio: 'Hint şair, yazar ve besteci. Nobel Edebiyat Ödülü’nü alan ilk Avrupalı olmayan yazardır.' },
  { slug: 'defne-yalin', name: 'Defne Yalın', birth: 1984, death: null, bio: 'Okul öncesi dönem için resimli ve etkinlikli kitaplar hazırlayan yazar. Kitaplarında oyun yoluyla öğrenmeyi öne çıkarır. (Kurgusal örnek yazar)' },
  { slug: 'ozan-ates', name: 'Ozan Ateş', birth: 1979, death: null, bio: 'Çizer ve çocuk kitapları yazarı. Hareketli ve sesli kitap tasarımları ile çizgi anlatıları üzerine çalışır. (Kurgusal örnek yazar)' },
  { slug: 'leyla-sozen', name: 'Leyla Sözen', birth: 1968, death: null, bio: 'Kültür tarihçisi. Gündelik yaşam tarihi ve Osmanlı kent kültürü üzerine popüler tarih kitapları yazar. (Kurgusal örnek yazar)' },
  { slug: 'selim-aksoy', name: 'Selim Aksoy', birth: 1972, death: null, bio: 'Sanat tarihçisi ve editör. Sanat ve kültür tarihini geniş okur kitlesine anlatan kılavuz kitaplar hazırlar. (Kurgusal örnek yazar)' },
  { slug: 'hulya-tan', name: 'Hülya Tan', birth: 1975, death: null, bio: 'Yemek yazarı ve bahçe tutkunu. Mevsimsel mutfak ve kentte bahçecilik üzerine kitapları vardır. (Kurgusal örnek yazar)' },
  { slug: 'emre-taskin', name: 'Emre Taşkın', birth: 1981, death: null, bio: 'Satranç antrenörü. Kulüp oyuncuları için hazırladığı taktik çalışma kitaplarıyla tanınır. (Kurgusal örnek yazar)' },
  { slug: 'ece-sarigul', name: 'Ece Sarıgül', birth: 1986, death: null, bio: 'Roman ve öykü yazarı. Kıyı kasabalarında geçen, aile ve bellek temalı anlatılar kaleme alır. (Kurgusal örnek yazar)' },
  { slug: 'lena-marsh', name: 'Lena Marsh', birth: 1977, death: null, bio: 'Çağdaş roman yazarı. Göç, kent ve aidiyet üzerine yazdığı romanları pek çok dile çevrilmiştir. (Kurgusal örnek yazar)' },
  { slug: 'tomas-lind', name: 'Tomas Lind', birth: 1983, death: null, bio: 'Genç yetişkinler için macera romanları yazan yazar. (Kurgusal örnek yazar)' },
  { slug: 'kaan-erdem', name: 'Kaan Erdem', birth: 1970, death: null, bio: 'Yönetim danışmanı ve yazar. Ekip yönetimi ve dijital dönüşüm üzerine kitaplar yazar. (Kurgusal örnek yazar)' },
  { slug: 'selin-akin', name: 'Selin Akın', birth: 1980, death: null, bio: 'Bilim gazetecisi ve biyografi yazarı. Bilim insanlarının hayatlarını genç okurlar için anlatır. (Kurgusal örnek yazar)' },
  { slug: 'deniz-aksoy', name: 'Deniz Aksoy', birth: 1976, death: null, bio: 'Edebiyat editörü ve söyleşi yazarı. Yazarlarla yaptığı uzun söyleşileri kitaplaştırır. (Kurgusal örnek yazar)' }
]

export const translators = [
  { slug: 'ayse-demirel', name: 'Ayşe Demirel', bio: 'Rusçadan çeviriler yapan çevirmen. (Kurgusal örnek çevirmen)' },
  { slug: 'mehmet-kaya', name: 'Mehmet Kaya', bio: 'Almancadan edebiyat ve felsefe çevirileri yapar. (Kurgusal örnek çevirmen)' },
  { slug: 'zeynep-aral', name: 'Zeynep Aral', bio: 'İngilizceden roman ve deneme çevirmeni. (Kurgusal örnek çevirmen)' },
  { slug: 'can-erturk', name: 'Can Ertürk', bio: 'Fransızcadan klasik metinler çevirir. (Kurgusal örnek çevirmen)' },
  { slug: 'elif-tunali', name: 'Elif Tunalı', bio: 'Çocuk edebiyatı çevirmeni. (Kurgusal örnek çevirmen)' },
  { slug: 'burak-sezgin', name: 'Burak Sezgin', bio: 'Antik Yunanca ve Latinceden çeviriler yapar. (Kurgusal örnek çevirmen)' },
  { slug: 'selin-akbas', name: 'Selin Akbaş', bio: 'İspanyolca ve İtalyancadan çeviri yapar. (Kurgusal örnek çevirmen)' },
  { slug: 'kerem-uysal', name: 'Kerem Uysal', bio: 'Bilim ve iktisat metinleri çevirmeni. (Kurgusal örnek çevirmen)' },
  { slug: 'deniz-okan', name: 'Deniz Okan', bio: 'Osmanlı Türkçesinden günümüz Türkçesine aktarım çalışmaları yapar. (Kurgusal örnek çevirmen)' },
  { slug: 'nil-erdem', name: 'Nil Erdem', bio: 'İngilizceden çağdaş roman çevirmeni. (Kurgusal örnek çevirmen)' }
]

export const series = [
  { slug: 'hasan-ali-yucel-klasikler-dizisi', name: 'Hasan Âli Yücel Klasikler Dizisi', color: '#f3ecd8', description: 'Dünya düşünce ve edebiyat klasiklerini titiz çevirilerle bir araya getiren köklü dizi.' },
  { slug: 'modern-klasikler-dizisi', name: 'Modern Klasikler Dizisi', color: '#2b4b7e', description: '19. ve 20. yüzyılın kalıcı roman, öykü ve denemelerinden oluşan dizi.' },
  { slug: 'turk-edebiyati-klasikleri-dizisi', name: 'Türk Edebiyatı Klasikleri Dizisi', color: '#7a2e2e', description: 'Tanzimat’tan Cumhuriyet’e Türk edebiyatının temel yapıtları, günümüz okuruna uygun hazırlanmış baskılarla.' },
  { slug: 'is-cocuk-klasikleri-dizisi', name: 'Çocuk Klasikleri Dizisi', color: '#f2a93b', description: 'Dünya çocuk edebiyatının sevilen klasikleri, renkli ve okunaklı baskılarla.' },
  { slug: 'kilavuz-dizisi', name: 'Kılavuz Dizisi', color: '#2f7d6d', description: 'Tarih, sanat ve kültür konularında kısa ve anlaşılır giriş kitapları.' },
  { slug: 'bilim-dizisi', name: 'Bilim Dizisi', color: '#1f6f9f', description: 'Bilimin temel metinleri ve popüler bilim kitapları.' },
  { slug: 'ozel-dizi', name: 'Özel Dizi', color: '#4b3b6b', description: 'Özel tasarımlı, sınırlı sayıda basılan albüm ve armağan kitaplar.' }
]

export interface CategorySource {
  slug: string
  name: string
  description: string
  children?: { slug: string; name: string }[]
}

/** Referans sitedeki 30 ana kategori (alfabetik) ve seçili alt kategoriler */
export const categories: CategorySource[] = [
  { slug: '100-temel-eser', name: '100 Temel Eser', description: 'Okul çağından itibaren okunması önerilen temel yapıtlar.' },
  { slug: '21-yuzyil-kitapligi', name: '21.Yüzyıl Kitaplığı', description: 'Yeni yüzyılın sorularına yanıt arayan güncel düşünce kitapları.' },
  { slug: 'ani', name: 'Anı', description: 'Tanıklıklar, hatıratlar ve otobiyografik metinler.' },
  { slug: 'ataturk', name: 'Atatürk', description: 'Atatürk’ün yapıtları ve Cumhuriyet’in kuruluş dönemine ilişkin kitaplar.' },
  { slug: 'bilim-dizisi', name: 'Bilim Dizisi', description: 'Bilim tarihinin dönüm noktası metinleri ve popüler bilim kitapları.' },
  { slug: 'biyografi', name: 'Biyografi', description: 'Düşünce, sanat ve bilim insanlarının yaşam öyküleri.' },
  { slug: 'cagdas-dunya-edebiyati', name: 'Çağdaş Dünya Edebiyatı', description: 'Dünya edebiyatının güncel ve ödüllü seslerinden seçkiler.' },
  { slug: 'cocuk-okul-cagi', name: 'Çocuk – Okul Çağı', description: 'Okul çağındaki okurlar için edebiyat, bilim ve çizgi roman kitapları.', children: [{ slug: 'edebiyat-cocuk-okul-cagi', name: 'Edebiyat' }, { slug: 'populer-bilim-cocuk-okul-cagi', name: 'Popüler Bilim' }, { slug: 'cizgi-roman', name: 'Çizgi Roman' }] },
  { slug: 'cocuk-okul-oncesi', name: 'Çocuk – Okul Öncesi', description: 'Okul öncesi dönem için hareketli, sesli ve etkinlikli kitaplar.', children: [{ slug: 'hareketli-kitaplar', name: 'Hareketli Kitaplar' }, { slug: 'sesli-kitaplar', name: 'Sesli Kitaplar' }, { slug: 'etkinlik-kitaplari', name: 'Etkinlik Kitapları' }, { slug: 'uc-boyutlu-kitaplar', name: 'Üç Boyutlu Kitaplar' }] },
  { slug: 'cocuk-resimli-kitaplar', name: 'Çocuk – Resimli Kitaplar', description: 'Görselleriyle hikâye anlatan resimli çocuk kitapları.' },
  { slug: 'felsefe', name: 'Felsefe', description: 'Antik çağdan modern döneme felsefenin temel metinleri.' },
  { slug: 'genc-yetiskinler', name: 'Genç Yetişkinler', description: 'Genç okurlar için macera, bilimkurgu ve dönüşüm hikâyeleri.' },
  { slug: 'hasan-ali-yucel-klasikleri', name: 'Hasan Âli Yücel Klasikleri', description: 'Dünya klasiklerinin titiz çevirilerle yayımlandığı köklü dizi.', children: [{ slug: 'roman-hasan-ali-yucel-klasikleri', name: 'Roman' }, { slug: 'oyku-hasan-ali-yucel-klasikleri', name: 'Öykü' }, { slug: 'siir-hasan-ali-yucel-klasikleri', name: 'Şiir' }, { slug: 'tiyatro-hasan-ali-yucel-klasikleri', name: 'Tiyatro' }, { slug: 'felsefe-hasan-ali-yucel-klasikleri', name: 'Felsefe' }, { slug: 'deneme-hasan-ali-yucel-klasikleri', name: 'Deneme' }, { slug: 'tarih-hasan-ali-yucel-klasikleri', name: 'Tarih' }, { slug: 'bilim-hasan-ali-yucel-klasikleri', name: 'Bilim' }] },
  { slug: 'inceleme-arastirma', name: 'İnceleme Araştırma', description: 'İktisat, psikoloji, siyaset ve popüler bilim alanlarında inceleme kitapları.', children: [{ slug: 'iktisat', name: 'İktisat' }, { slug: 'siyaset-ve-sosyoloji', name: 'Siyaset ve Sosyoloji' }, { slug: 'populer-bilim', name: 'Popüler Bilim' }] },
  { slug: 'is-cocuk-klasikleri', name: 'İş Çocuk Klasikleri', description: 'Çocuk edebiyatının dünya klasikleri.' },
  { slug: 'is-dunyasi', name: 'İş Dünyası', description: 'Yönetim, liderlik ve ekonomi üzerine kitaplar.' },
  { slug: 'kitap-setleri', name: 'Kitap Setleri', description: 'Birlikte okunmak üzere hazırlanmış kutulu setler.', children: [{ slug: 'cocuk-setleri', name: 'Çocuk Setleri' }] },
  { slug: 'kilavuz-dizisi', name: 'Kılavuz Dizisi', description: 'Konulara kısa ve anlaşılır girişler.' },
  { slug: 'modern-klasikler', name: 'Modern Klasikler', description: 'Modern dünya edebiyatının kalıcı yapıtları.', children: [{ slug: 'roman-modern-klasikler', name: 'Roman' }, { slug: 'oyku-modern-klasikler', name: 'Öykü' }, { slug: 'deneme-modern-klasikler', name: 'Deneme' }, { slug: 'mektup-modern-klasikler', name: 'Mektup' }] },
  { slug: 'modern-turk-edebiyati-klasikleri', name: 'Modern Türk Edebiyatı Klasikleri', description: 'Cumhuriyet dönemi Türk edebiyatının temel romanları ve öyküleri.', children: [{ slug: 'roman-modern-turk-edebiyati-klasikleri', name: 'Roman' }, { slug: 'oyku-modern-turk-edebiyati-klasikleri', name: 'Öykü' }] },
  { slug: 'nehir-soylesi', name: 'Nehir Söyleşi', description: 'Yazarlar ve düşünürlerle yapılmış uzun söyleşiler.' },
  { slug: 'odullu-kitaplar', name: 'Ödüllü Kitaplar', description: 'Uluslararası ödüllere değer görülmüş yazarların kitapları.', children: [{ slug: 'nobel-odullu-yazarlar', name: 'Nobel Ödüllü Yazarlar' }] },
  { slug: 'ozel-dizi', name: 'Özel Dizi', description: 'Özel tasarımlı albüm ve armağan kitaplar.' },
  { slug: 'sanat-sanat-tarihi', name: 'Sanat – Sanat Tarihi', description: 'Sanat tarihi, ressamlar ve sanat akımları.' },
  { slug: 'satranc-kitaplari', name: 'Satranç Kitapları', description: 'Her seviyeden oyuncu için satranç eğitimi kitapları.' },
  { slug: 'siir', name: 'Şiir', description: 'Klasik ve modern şiir seçkileri.' },
  { slug: 'tarih', name: 'Tarih', description: 'Antik dünyadan günümüze tarih kitapları.', children: [{ slug: 'antik-dunya', name: 'Antik Dünya' }, { slug: 'dunya-tarihi', name: 'Dünya Tarihi' }, { slug: 'turkiye-tarihi', name: 'Türkiye Tarihi' }] },
  { slug: 'turk-edebiyati', name: 'Türk Edebiyatı', description: 'Çağdaş Türk edebiyatından roman, öykü ve şiir.', children: [{ slug: 'roman-turk-edebiyati', name: 'Roman' }] },
  { slug: 'turk-edebiyati-klasikleri', name: 'Türk Edebiyatı Klasikleri', description: 'Tanzimat’tan bu yana Türk edebiyatının klasik yapıtları.', children: [{ slug: 'roman-turk-edebiyati-klasikleri', name: 'Roman' }, { slug: 'hikaye-turk-edebiyati-klasikleri', name: 'Hikâye' }, { slug: 'tiyatro-turk-edebiyati-klasikleri', name: 'Tiyatro' }] },
  { slug: 'yasam-kulturu', name: 'Yaşam Kültürü', description: 'Mutfak, bahçe ve hobi kitapları.', children: [{ slug: 'hobi', name: 'Hobi' }, { slug: 'yemek', name: 'Yemek' }] }
]

export interface BookSource {
  title: string
  author: string
  cats: string[]
  series?: string
  translator?: string
  pages: number
  shape?: 'portrait' | 'square' | 'landscape'
  coverType?: 'Karton Kapak' | 'Sert Kapak' | 'Ciltli'
  summary: string
}

const HAY = 'hasan-ali-yucel-klasikler-dizisi'
const MK = 'modern-klasikler-dizisi'
const TEK = 'turk-edebiyati-klasikleri-dizisi'
const COCUK = 'is-cocuk-klasikleri-dizisi'
const KLV = 'kilavuz-dizisi'
const BLM = 'bilim-dizisi'
const OZL = 'ozel-dizi'

export const books: BookSource[] = [
  // Hasan Âli Yücel Klasikleri
  { title: 'Suç ve Ceza', author: 'fyodor-mihaylovic-dostoyevski', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri', '100-temel-eser'], series: HAY, translator: 'ayse-demirel', pages: 687, summary: 'Yoksul bir üniversite öğrencisinin işlediği cinayetin ardından yaşadığı vicdan muhasebesini adım adım izleyen, suç ile kefaret arasındaki ince çizgiyi sorgulayan büyük roman.' },
  { title: 'Beyaz Geceler', author: 'fyodor-mihaylovic-dostoyevski', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 88, summary: 'Petersburg’un hiç kararmayan yaz gecelerinde yalnız bir hayalperestin kısa süren karşılaşmasını anlatan duygulu bir uzun öykü.' },
  { title: 'Yeraltından Notlar', author: 'fyodor-mihaylovic-dostoyevski', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 144, summary: 'Toplumdan kopmuş, öfkeli ve alaycı bir anlatıcının iç sesi aracılığıyla akıl, özgür irade ve insan doğası üzerine çarpıcı bir monolog.' },
  { title: 'Kumarbaz', author: 'fyodor-mihaylovic-dostoyevski', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 184, summary: 'Bir Alman kaplıca kasabasında rulet masasına bağımlı hale gelen genç bir öğretmenin tutkuları ve zaafları üzerine hızlı akan bir roman.' },
  { title: 'Budala', author: 'fyodor-mihaylovic-dostoyevski', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 760, coverType: 'Sert Kapak', summary: 'Saf ve iyi kalpli bir prensin, çıkar ilişkileriyle örülü Petersburg sosyetesine girmesiyle başlayan trajik olaylar zinciri.' },
  { title: 'İnsan Neyle Yaşar?', author: 'lev-nikolayevic-tolstoy', cats: ['hasan-ali-yucel-klasikleri', 'oyku-hasan-ali-yucel-klasikleri', '100-temel-eser'], series: HAY, translator: 'ayse-demirel', pages: 96, summary: 'Yoksul bir kunduracının kapısına gelen gizemli bir yabancı üzerinden sevgi, merhamet ve paylaşmanın anlamını anlatan halk öyküleri.' },
  { title: 'İvan İlyiç’in Ölümü', author: 'lev-nikolayevic-tolstoy', cats: ['hasan-ali-yucel-klasikleri', 'oyku-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 104, summary: 'Başarılı bir yargıcın ağır hastalığıyla birlikte geride bıraktığı hayatı ve sahici bir yaşamın ne olduğunu sorguladığı kısa roman.' },
  { title: 'Hacı Murat', author: 'lev-nikolayevic-tolstoy', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 176, summary: 'Kafkasya’da iki güç arasında kalan efsanevi bir savaşçının onur ve hayatta kalma mücadelesini anlatan son dönem roman.' },
  { title: 'Palto', author: 'nikolay-vasilyevic-gogol', cats: ['hasan-ali-yucel-klasikleri', 'oyku-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 64, summary: 'Sıradan bir memurun yeni bir palto edinme düşü etrafında kurulan, hem güldüren hem hüzünlendiren klasik öykü.' },
  { title: 'Ölü Canlar', author: 'nikolay-vasilyevic-gogol', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 432, summary: 'Ölmüş serfleri kâğıt üzerinde satın almaya çalışan kurnaz bir dolandırıcının taşra yolculuğunu hicivli bir dille anlatan roman.' },
  { title: 'Babalar ve Oğullar', author: 'ivan-sergeyevic-turgenyev', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 232, summary: 'Her şeyi reddeden genç bir doktorla eski kuşak arasındaki fikir çatışmasını işleyen, kuşak romanlarının ilk örneklerinden.' },
  { title: 'İlk Aşk', author: 'ivan-sergeyevic-turgenyev', cats: ['hasan-ali-yucel-klasikleri', 'oyku-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 96, summary: 'On altı yaşındaki bir gencin yaz tatilinde yaşadığı ilk aşkın beklenmedik sonunu geriye dönüp anlatan zarif bir novella.' },
  { title: 'Yüzbaşının Kızı', author: 'aleksandr-sergeyevic-puskin', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 160, summary: 'Bir köylü ayaklanmasının ortasında kalan genç bir subayın sadakat ve aşk sınavını anlatan tarihî roman.' },
  { title: 'Bir İdam Mahkûmunun Son Günü', author: 'victor-hugo', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'can-erturk', pages: 104, summary: 'İdamını bekleyen isimsiz bir mahkûmun son saatlerini onun ağzından aktararak ölüm cezasına karşı güçlü bir ses yükselten kısa roman.' },
  { title: 'Martı', author: 'anton-pavlovic-cehov', cats: ['hasan-ali-yucel-klasikleri', 'tiyatro-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 80, summary: 'Bir göl kıyısındaki yazlıkta sanat, aşk ve hayal kırıklıkları arasında savrulan karakterlerin dört perdelik oyunu.' },
  { title: 'Vişne Bahçesi', author: 'anton-pavlovic-cehov', cats: ['hasan-ali-yucel-klasikleri', 'tiyatro-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'ayse-demirel', pages: 88, summary: 'Borç yüzünden aile çiftliğini kaybetmek üzere olan soylu bir ailenin değişen dünyaya ayak uyduramayışını anlatan son oyun.' },
  { title: 'Dorian Gray’in Portresi', author: 'oscar-wilde', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'zeynep-aral', pages: 256, summary: 'Genç ve yakışıklı bir adamın yaşlanan portresiyle yer değiştirmesi üzerinden güzellik, ahlak ve haz arayışını sorgulayan roman.' },
  { title: 'İlyada', author: 'homeros', cats: ['hasan-ali-yucel-klasikleri', 'siir-hasan-ali-yucel-klasikleri', 'siir'], series: HAY, translator: 'burak-sezgin', pages: 560, coverType: 'Ciltli', summary: 'Troya kuşatmasının son haftalarını Akhilleus’un öfkesi etrafında anlatan, Batı edebiyatının kurucu destanı.' },
  { title: 'Odysseia', author: 'homeros', cats: ['hasan-ali-yucel-klasikleri', 'siir-hasan-ali-yucel-klasikleri', 'siir'], series: HAY, translator: 'burak-sezgin', pages: 480, summary: 'Troya Savaşı’ndan sonra evine dönmeye çalışan Odysseus’un on yıl süren serüvenlerini anlatan destan.' },
  { title: 'Devlet', author: 'platon', cats: ['hasan-ali-yucel-klasikleri', 'felsefe-hasan-ali-yucel-klasikleri', 'felsefe'], series: HAY, translator: 'burak-sezgin', pages: 392, summary: 'Adaletin ne olduğu sorusundan yola çıkarak ideal bir toplum düzenini tartışan, felsefe tarihinin en etkili diyaloglarından.' },
  { title: 'Sokrates’in Savunması', author: 'platon', cats: ['hasan-ali-yucel-klasikleri', 'felsefe-hasan-ali-yucel-klasikleri', 'felsefe'], series: HAY, translator: 'burak-sezgin', pages: 64, summary: 'Gençleri yoldan çıkarmakla suçlanan Sokrates’in Atina mahkemesinde yaptığı savunmayı aktaran kısa ama yoğun metin.' },
  { title: 'Kendime Düşünceler', author: 'marcus-aurelius', cats: ['hasan-ali-yucel-klasikleri', 'felsefe-hasan-ali-yucel-klasikleri', 'felsefe'], series: HAY, translator: 'burak-sezgin', pages: 144, summary: 'Bir imparatorun sefer çadırlarında kendine yazdığı, öz disiplin ve dinginlik üzerine Stoacı notlar.' },
  { title: 'Denemeler', author: 'michel-de-montaigne', cats: ['hasan-ali-yucel-klasikleri', 'deneme-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'can-erturk', pages: 248, summary: 'Dostluktan ölüme, eğitimden alışkanlıklara kadar pek çok konuyu kişisel deneyim üzerinden tartışan seçme denemeler.' },
  { title: 'Hükümdar', author: 'niccolo-machiavelli', cats: ['hasan-ali-yucel-klasikleri', 'felsefe-hasan-ali-yucel-klasikleri', 'siyaset-ve-sosyoloji', 'inceleme-arastirma'], series: HAY, translator: 'selin-akbas', pages: 128, summary: 'İktidarın nasıl elde edilip korunacağını soğukkanlı bir gerçekçilikle tartışan siyaset düşüncesi klasiği.' },
  { title: 'Don Quijote – I', author: 'miguel-de-cervantes', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'selin-akbas', pages: 680, coverType: 'Sert Kapak', summary: 'Şövalye romanlarını okuya okuya kendini şövalye sanan La Manchalı soylunun sadık yaveriyle çıktığı gülünç ve dokunaklı yolculuk.' },
  { title: 'Genç Werther’in Acıları', author: 'johann-wolfgang-von-goethe', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'mehmet-kaya', pages: 152, summary: 'Mektuplar aracılığıyla anlatılan, karşılıksız bir aşkın genç bir adamın iç dünyasını nasıl sarstığını gösteren roman.' },
  { title: 'Faust', author: 'johann-wolfgang-von-goethe', cats: ['hasan-ali-yucel-klasikleri', 'tiyatro-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'mehmet-kaya', pages: 400, summary: 'Bilginin sınırlarına ulaşmak isteyen bir bilginin şeytanla yaptığı anlaşmayı konu alan, şiirle yazılmış büyük tragedya.' },
  { title: 'Yöntem Üzerine Konuşma', author: 'rene-descartes', cats: ['hasan-ali-yucel-klasikleri', 'felsefe-hasan-ali-yucel-klasikleri', 'felsefe'], series: HAY, translator: 'can-erturk', pages: 96, summary: 'Aklı doğru yönetmenin ve bilimde gerçeği aramanın kurallarını kişisel bir düşünce yolculuğu biçiminde sunan kısa yapıt.' },
  { title: 'Savaş Sanatı', author: 'sun-tzu', cats: ['hasan-ali-yucel-klasikleri', 'felsefe-hasan-ali-yucel-klasikleri', 'is-dunyasi'], series: HAY, translator: 'kerem-uysal', pages: 88, summary: 'Hazırlık, sabır ve durumu doğru okumanın önemini vurgulayan, kısa bölümlerden oluşan strateji klasiği.' },
  { title: 'Mukaddime', author: 'ibn-haldun', cats: ['hasan-ali-yucel-klasikleri', 'tarih-hasan-ali-yucel-klasikleri', 'tarih'], series: HAY, translator: 'deniz-okan', pages: 520, coverType: 'Ciltli', summary: 'Toplumların kuruluşunu, gelişmesini ve dağılmasını açıklamaya çalışan, tarih yazımına yöntem kazandıran büyük eser.' },
  { title: 'Gurur ve Önyargı', author: 'jane-austen', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'zeynep-aral', pages: 424, summary: 'Zeki ve bağımsız Elizabeth ile mesafeli Bay Darcy’nin ilk izlenimlerin ötesine geçmeyi öğrendikleri ironik aşk romanı.' },
  { title: 'Oliver Twist', author: 'charles-dickens', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'zeynep-aral', pages: 528, summary: 'Yetimhanede büyüyen küçük Oliver’ın Londra’nın karanlık sokaklarında iyilik ile kötülük arasında geçen hikâyesi.' },
  { title: 'İki Şehrin Hikâyesi', author: 'charles-dickens', cats: ['hasan-ali-yucel-klasikleri', 'roman-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'zeynep-aral', pages: 456, summary: 'Fransız Devrimi döneminde Londra ile Paris arasında gidip gelen karakterlerin fedakârlık ve yeniden doğuş öyküsü.' },
  // Modern Klasikler
  { title: 'Dönüşüm', author: 'franz-kafka', cats: ['modern-klasikler', 'oyku-modern-klasikler', '100-temel-eser'], series: MK, translator: 'mehmet-kaya', pages: 80, summary: 'Bir sabah dev bir böceğe dönüşmüş olarak uyanan gezici satıcının, ailesi içinde giderek yalnızlaşmasını anlatan ünlü novella.' },
  { title: 'Dava', author: 'franz-kafka', cats: ['modern-klasikler', 'roman-modern-klasikler'], series: MK, translator: 'mehmet-kaya', pages: 256, summary: 'Neyle suçlandığını hiç öğrenemeyen bir banka memurunun anlaşılmaz bir yargı mekanizmasıyla boğuşmasını anlatan roman.' },
  { title: 'Babaya Mektup', author: 'franz-kafka', cats: ['modern-klasikler', 'mektup-modern-klasikler'], series: MK, translator: 'mehmet-kaya', pages: 72, summary: 'Yazarın babasıyla ilişkisini çocukluktan yetişkinliğe uzanan bir hesaplaşmayla anlattığı, hiç gönderilmemiş uzun mektup.' },
  { title: 'Satranç', author: 'stefan-zweig', cats: ['modern-klasikler', 'oyku-modern-klasikler', 'satranc-kitaplari'], series: MK, translator: 'mehmet-kaya', pages: 80, summary: 'Bir yolcu gemisinde dünya şampiyonuyla karşılaşan gizemli bir adamın, satrançla kurduğu takıntılı bağın ardındaki geçmişi anlatan novella.' },
  { title: 'Bilinmeyen Bir Kadının Mektubu', author: 'stefan-zweig', cats: ['modern-klasikler', 'oyku-modern-klasikler'], series: MK, translator: 'mehmet-kaya', pages: 72, summary: 'Ünlü bir yazara ulaşan imzasız bir mektupta, onu yıllarca uzaktan sevmiş bir kadının sessiz tutkusu açığa çıkar.' },
  { title: 'Olağanüstü Bir Gece', author: 'stefan-zweig', cats: ['modern-klasikler', 'oyku-modern-klasikler'], series: MK, translator: 'mehmet-kaya', pages: 88, summary: 'Duygusal olarak körelmiş varlıklı bir adamın tek bir gecede yaşadığı beklenmedik uyanışı anlatan novella.' },
  { title: 'Amok Koşucusu', author: 'stefan-zweig', cats: ['modern-klasikler', 'oyku-modern-klasikler'], series: MK, translator: 'mehmet-kaya', pages: 96, summary: 'Bir gemi güvertesinde gece yarısı anlatılan, bir doktorun kontrolden çıkan tutkusunun öyküsü.' },
  { title: 'Martin Eden', author: 'jack-london', cats: ['modern-klasikler', 'roman-modern-klasikler'], series: MK, translator: 'zeynep-aral', pages: 528, summary: 'Eğitimsiz genç bir denizcinin aşkı uğruna kendini yetiştirip yazar olma çabasını ve başarının getirdiği yalnızlığı anlatan roman.' },
  { title: 'Beyaz Diş', author: 'jack-london', cats: ['modern-klasikler', 'roman-modern-klasikler', 'genc-yetiskinler'], series: MK, translator: 'zeynep-aral', pages: 248, summary: 'Kuzey’in sert doğasında doğan yarı kurt yarı köpek bir hayvanın vahşilikten güvene uzanan yolculuğu.' },
  { title: 'Vahşetin Çağrısı', author: 'jack-london', cats: ['modern-klasikler', 'roman-modern-klasikler'], series: MK, translator: 'zeynep-aral', pages: 120, summary: 'Rahat bir evden kaçırılıp Alaska’da kızak köpeği yapılan Buck’ın içindeki vahşi doğayla yeniden buluşması.' },
  { title: 'Demir Ökçe', author: 'jack-london', cats: ['modern-klasikler', 'roman-modern-klasikler'], series: MK, translator: 'zeynep-aral', pages: 344, summary: 'Gelecekte geçen ve güç odaklarının toplum üzerindeki baskısını konu alan, distopya türünün erken örneklerinden siyasi roman.' },
  { title: 'Kendine Ait Bir Oda', author: 'virginia-woolf', cats: ['modern-klasikler', 'deneme-modern-klasikler'], series: MK, translator: 'nil-erdem', pages: 136, summary: 'Kadınların yazabilmesi için gereken maddi ve zihinsel koşulları sorgulayan, konferans metinlerinden doğmuş etkili deneme.' },
  { title: 'Orlando', author: 'virginia-woolf', cats: ['modern-klasikler', 'roman-modern-klasikler'], series: MK, translator: 'nil-erdem', pages: 256, summary: 'Yüzyıllar boyunca yaşayan ve bir sabah kadın olarak uyanan bir soylunun oyunbaz ve şiirsel biyografisi.' },
  { title: 'Deniz Feneri', author: 'virginia-woolf', cats: ['modern-klasikler', 'roman-modern-klasikler'], series: MK, translator: 'nil-erdem', pages: 240, summary: 'Bir ailenin yazlık evde geçirdiği günleri ve ertelenen bir deniz feneri gezisini bilinç akışıyla anlatan roman.' },
  { title: 'Tom Sawyer’ın Maceraları', author: 'mark-twain', cats: ['modern-klasikler', 'roman-modern-klasikler', 'cocuk-okul-cagi', 'edebiyat-cocuk-okul-cagi'], series: MK, translator: 'zeynep-aral', pages: 304, summary: 'Mississippi kıyısındaki küçük bir kasabada yaramaz ama iyi yürekli Tom’un arkadaşlarıyla yaşadığı serüvenler.' },
  { title: 'Huckleberry Finn’in Maceraları', author: 'mark-twain', cats: ['modern-klasikler', 'roman-modern-klasikler'], series: MK, translator: 'zeynep-aral', pages: 384, summary: 'Bir sal üzerinde nehir boyunca yolculuğa çıkan Huck’ın özgürlük ve dostluk üzerine büyüme hikâyesi.' },
  { title: 'Görünmez Adam', author: 'h-g-wells', cats: ['modern-klasikler', 'roman-modern-klasikler', 'genc-yetiskinler'], series: MK, translator: 'zeynep-aral', pages: 216, summary: 'Kendini görünmez kılmayı başaran bir bilim insanının bu gücü kontrol edemeyişini anlatan bilimkurgu klasiği.' },
  { title: 'Zaman Makinesi', author: 'h-g-wells', cats: ['modern-klasikler', 'roman-modern-klasikler'], series: MK, translator: 'zeynep-aral', pages: 112, summary: 'Uzak geleceğe yolculuk eden bir mucidin insanlığın beklenmedik dönüşümüne tanık olduğu bilimkurgu öncüsü.' },
  { title: 'Seçme Öyküler', author: 'edgar-allan-poe', cats: ['modern-klasikler', 'oyku-modern-klasikler'], series: MK, translator: 'nil-erdem', pages: 200, summary: 'Korku, gizem ve akıl yürütmeyi bir araya getiren öykülerden oluşan, gotik edebiyatın ustalık örnekleri.' },
  { title: 'Dünün Dünyası', author: 'stefan-zweig', cats: ['modern-klasikler', 'ani'], series: MK, translator: 'mehmet-kaya', pages: 512, coverType: 'Sert Kapak', summary: 'Bir yazarın gözünden iki dünya savaşı arasında kaybolan Avrupa kültürüne bakan anı kitabı.' },
  // Türk Edebiyatı Klasikleri
  { title: 'Seçme Hikâyeler', author: 'omer-seyfettin', cats: ['turk-edebiyati-klasikleri', 'hikaye-turk-edebiyati-klasikleri', '100-temel-eser'], series: TEK, pages: 112, summary: 'Çocukluk anılarından tarihî kahramanlıklara uzanan, sade Türkçenin ilk güçlü örneklerinden seçme hikâyeler.' },
  { title: 'Yalnız Efe', author: 'omer-seyfettin', cats: ['turk-edebiyati-klasikleri', 'hikaye-turk-edebiyati-klasikleri'], series: TEK, pages: 96, summary: 'Ege dağlarında adalet arayışındaki bir efenin hikâyesi etrafında toplanan uzun öyküler.' },
  { title: 'Kuyucaklı Yusuf', author: 'sabahattin-ali', cats: ['modern-turk-edebiyati-klasikleri', 'roman-modern-turk-edebiyati-klasikleri', '100-temel-eser'], pages: 240, summary: 'Ege kasabasında yetişen öksüz bir gencin, çevresindeki adaletsizliklere karşı aşkını korumaya çalışmasını anlatan roman.' },
  { title: 'Kürk Mantolu Madonna', author: 'sabahattin-ali', cats: ['modern-turk-edebiyati-klasikleri', 'roman-modern-turk-edebiyati-klasikleri'], pages: 160, summary: 'Berlin’de bir sergide gördüğü bir portrenin peşine düşen içine kapanık bir gencin, hayatını değiştiren karşılaşmasının romanı.' },
  { title: 'İçimizdeki Şeytan', author: 'sabahattin-ali', cats: ['modern-turk-edebiyati-klasikleri', 'roman-modern-turk-edebiyati-klasikleri'], pages: 272, summary: 'Kendi zaaflarını “içindeki şeytana” yükleyen bir gencin İstanbul’daki aşk ve sorumluluk sınavı.' },
  { title: 'İntibah', author: 'namik-kemal', cats: ['turk-edebiyati-klasikleri', 'roman-turk-edebiyati-klasikleri'], series: TEK, translator: 'deniz-okan', pages: 208, summary: 'Varlıklı ve deneyimsiz bir gencin tutkuları yüzünden yaşadığı düşüşü anlatan, Tanzimat romanının önemli örneklerinden.' },
  { title: 'Vatan Yahut Silistre', author: 'namik-kemal', cats: ['turk-edebiyati-klasikleri', 'tiyatro-turk-edebiyati-klasikleri'], series: TEK, translator: 'deniz-okan', pages: 112, summary: 'Silistre savunmasını konu alan ve vatan sevgisini sahneye taşıyan, döneminde büyük yankı uyandırmış oyun.' },
  { title: 'Felâtun Bey ile Râkım Efendi', author: 'ahmet-mithat-efendi', cats: ['turk-edebiyati-klasikleri', 'roman-turk-edebiyati-klasikleri'], series: TEK, translator: 'deniz-okan', pages: 232, summary: 'Yüzeysel Batı hayranı Felâtun Bey ile çalışkan Râkım Efendi’nin karşıtlığı üzerinden Batılılaşmayı tartışan roman.' },
  { title: 'Araba Sevdası', author: 'recaizade-mahmut-ekrem', cats: ['turk-edebiyati-klasikleri', 'roman-turk-edebiyati-klasikleri'], series: TEK, translator: 'deniz-okan', pages: 296, summary: 'Gösteriş meraklısı Bihruz Bey’in Çamlıca’da gördüğü bir kadına duyduğu hayali aşkı mizahi bir dille anlatan roman.' },
  { title: 'Hasan Mellah', author: 'ahmet-mithat-efendi', cats: ['turk-edebiyati-klasikleri', 'roman-turk-edebiyati-klasikleri'], series: TEK, translator: 'deniz-okan', pages: 400, summary: 'Akdeniz’de geçen, korsanlar, tutsaklıklar ve uzun bir arayışla örülü erken dönem macera romanı.' },
  // Atatürk
  { title: 'Nutuk', author: 'mustafa-kemal-ataturk', cats: ['ataturk', 'turkiye-tarihi', 'tarih', '100-temel-eser'], pages: 600, coverType: 'Ciltli', summary: 'Kurtuluş Savaşı’ndan Cumhuriyet’in ilk yıllarına uzanan sürecin kurucu tanıklığı; günümüz Türkçesine uygun, açıklamalı baskı.' },
  { title: 'Geometri', author: 'mustafa-kemal-ataturk', cats: ['ataturk', 'bilim-dizisi'], series: BLM, pages: 72, summary: 'Geometri terimlerinin Türkçeleştirilmesi amacıyla hazırlanmış, sade anlatımlı ders kitabının yeni baskısı.' },
  { title: 'Gençler için Seçme Nutuk', author: 'mustafa-kemal-ataturk', cats: ['ataturk', 'genc-yetiskinler'], pages: 240, summary: 'Nutuk’tan seçilmiş bölümlerin genç okurlar için açıklamalar ve zaman çizelgeleriyle sunulduğu baskı.' },
  // Çocuk klasikleri
  { title: 'Pinokyo', author: 'carlo-collodi', cats: ['is-cocuk-klasikleri', 'cocuk-okul-cagi', 'edebiyat-cocuk-okul-cagi'], series: COCUK, translator: 'selin-akbas', pages: 192, summary: 'Usta Geppetto’nun yonttuğu yaramaz tahta kuklanın gerçek bir çocuk olma yolunda başına gelen serüvenler.' },
  { title: 'Heidi', author: 'johanna-spyri', cats: ['is-cocuk-klasikleri', 'cocuk-okul-cagi', 'edebiyat-cocuk-okul-cagi'], series: COCUK, translator: 'elif-tunali', pages: 272, summary: 'Alp dağlarında dedesinin yanına gönderilen neşeli Heidi’nin doğayla ve dostlukla büyüyüşü.' },
  { title: 'Gizli Bahçe', author: 'frances-hodgson-burnett', cats: ['is-cocuk-klasikleri', 'cocuk-okul-cagi', 'edebiyat-cocuk-okul-cagi'], series: COCUK, translator: 'elif-tunali', pages: 296, summary: 'Yıllardır kilitli kalmış bir bahçeyi keşfeden yalnız bir kızın, bahçeyle birlikte kendini de yeniden canlandırması.' },
  { title: 'Oz Büyücüsü', author: 'l-frank-baum', cats: ['is-cocuk-klasikleri', 'cocuk-okul-cagi', 'edebiyat-cocuk-okul-cagi'], series: COCUK, translator: 'elif-tunali', pages: 176, summary: 'Bir kasırgayla büyülü bir ülkeye savrulan Dorothy’nin yeni dostlarıyla birlikte evine dönüş yolculuğu.' },
  { title: 'Alice Harikalar Diyarında', author: 'lewis-carroll', cats: ['is-cocuk-klasikleri', 'cocuk-okul-cagi', 'edebiyat-cocuk-okul-cagi'], series: COCUK, translator: 'elif-tunali', pages: 168, summary: 'Bir tavşan deliğinden düşen Alice’in mantığın tersine işlediği tuhaf bir dünyada yaşadıkları.' },
  { title: 'Andersen Masalları', author: 'hans-christian-andersen', cats: ['is-cocuk-klasikleri', 'cocuk-okul-cagi', 'edebiyat-cocuk-okul-cagi'], series: COCUK, translator: 'elif-tunali', pages: 208, summary: 'Çirkin ördek yavrusundan kibritçi kıza, kuşaklardır sevilen masallardan bir seçki.' },
  { title: 'Grimm Masalları', author: 'grimm-kardesler', cats: ['is-cocuk-klasikleri', 'cocuk-okul-cagi', 'edebiyat-cocuk-okul-cagi'], series: COCUK, translator: 'elif-tunali', pages: 240, summary: 'Ormanlar, cadılar ve cesur kahramanlarla dolu halk masallarının çocuklar için hazırlanmış seçkisi.' },
  { title: 'Ezop Masalları', author: 'ezop', cats: ['cocuk-resimli-kitaplar', 'cocuk-okul-cagi'], translator: 'burak-sezgin', pages: 128, shape: 'square', summary: 'Kaplumbağa ile tavşandan karga ile tilkiye, kısa ve öğretici fabllar renkli resimlerle.' },
  { title: 'Seksen Günde Devri Âlem', author: 'jules-verne', cats: ['genc-yetiskinler', 'modern-klasikler', 'roman-modern-klasikler'], series: MK, translator: 'can-erturk', pages: 280, summary: 'Bir iddia uğruna dünyanın çevresini seksen günde dolaşmaya çalışan Phileas Fogg’un nefes kesen yolculuğu.' },
  { title: 'Denizler Altında Yirmi Bin Fersah', author: 'jules-verne', cats: ['genc-yetiskinler', 'modern-klasikler', 'roman-modern-klasikler'], series: MK, translator: 'can-erturk', pages: 480, summary: 'Kaptan Nemo’nun gizemli denizaltısı Nautilus’la okyanusların derinliklerinde geçen bilimsel macera.' },
  { title: 'Ay’a Yolculuk – Kısaltılmış Metin', author: 'jules-verne', cats: ['cocuk-okul-cagi', 'edebiyat-cocuk-okul-cagi'], series: COCUK, translator: 'can-erturk', pages: 96, summary: 'Dev bir topla Ay’a gitmeyi tasarlayan meraklı bir kulübün serüveni, genç okurlar için kısaltılmış metinle.' },
  // Okul öncesi ve resimli (kurgusal)
  { title: 'Minik Kirpi Uyumak İstemiyor', author: 'defne-yalin', cats: ['cocuk-okul-oncesi', 'hareketli-kitaplar'], pages: 24, shape: 'square', coverType: 'Sert Kapak', summary: 'Uyku saatinde bin bir bahane bulan minik kirpinin, açılır kapakların ardında saklanan sürprizlerle dolu gece macerası.' },
  { title: 'Renkleri Öğreniyorum', author: 'defne-yalin', cats: ['cocuk-okul-oncesi', 'etkinlik-kitaplari'], pages: 32, shape: 'square', summary: 'Boyama, eşleştirme ve çıkartma etkinlikleriyle renkleri eğlenerek tanıtan etkinlik kitabı.' },
  { title: 'Çiftlikte Bir Gün', author: 'ozan-ates', cats: ['cocuk-okul-oncesi', 'sesli-kitaplar'], pages: 20, shape: 'square', coverType: 'Sert Kapak', summary: 'Düğmelere basınca çiftlik hayvanlarının seslerini duyuran, karton sayfalı sesli kitap.' },
  { title: 'Uzay Yolculuğu – Üç Boyutlu Hikâyeler', author: 'ozan-ates', cats: ['cocuk-okul-oncesi', 'uc-boyutlu-kitaplar'], pages: 16, shape: 'landscape', coverType: 'Sert Kapak', summary: 'Sayfalar açıldıkça yükselen roketler ve gezegenlerle uzayı keşfe çıkaran üç boyutlu kitap.' },
  { title: 'Dinozorlar Nerede?', author: 'ozan-ates', cats: ['cocuk-resimli-kitaplar'], pages: 32, shape: 'square', summary: 'Kalabalık sahnelerde saklanan dinozorları bulmaya çağıran, gözlem becerisini geliştiren resimli kitap.' },
  { title: 'Ormanın Şarkısı', author: 'defne-yalin', cats: ['cocuk-resimli-kitaplar'], pages: 32, shape: 'landscape', summary: 'Ormandaki her hayvanın kendi sesini bulduğu, doğaya saygıyı anlatan şiirsel resimli kitap.' },
  { title: 'Masal Kutusu – 5 Kitap Bir Arada', author: 'grimm-kardesler', cats: ['kitap-setleri', 'cocuk-setleri'], translator: 'elif-tunali', pages: 160, shape: 'square', coverType: 'Sert Kapak', summary: 'Beş sevilen masalın büyük puntolu, resimli baskılarını bir araya getiren kutulu set.' },
  { title: 'Çizgilerle Nasreddin Hoca', author: 'ozan-ates', cats: ['cocuk-okul-cagi', 'cizgi-roman'], pages: 64, summary: 'Nasreddin Hoca fıkralarının esprili çizgilerle yeniden yorumlandığı çizgi roman.' },
  { title: 'Gökyüzünü Keşfediyorum', author: 'selin-akin', cats: ['cocuk-okul-cagi', 'populer-bilim-cocuk-okul-cagi'], pages: 80, shape: 'square', summary: 'Yıldızlar, gezegenler ve takımyıldızları basit deneyler ve gözlem önerileriyle anlatan popüler bilim kitabı.' },
  // Bilim, felsefe, inceleme
  { title: 'Türlerin Kökeni', author: 'charles-darwin', cats: ['bilim-dizisi', 'hasan-ali-yucel-klasikleri', 'bilim-hasan-ali-yucel-klasikleri'], series: BLM, translator: 'kerem-uysal', pages: 560, coverType: 'Ciltli', summary: 'Doğal seçilim kuramını kapsamlı gözlemlerle ortaya koyan, biyolojinin seyrini değiştiren temel eser.' },
  { title: 'Ulusların Zenginliği', author: 'adam-smith', cats: ['inceleme-arastirma', 'iktisat', 'is-dunyasi'], translator: 'kerem-uysal', pages: 704, coverType: 'Sert Kapak', summary: 'İş bölümü, piyasalar ve devletin ekonomideki rolü üzerine klasik iktisadın kurucu metni.' },
  { title: 'Satranç Temelleri', author: 'jose-raul-capablanca', cats: ['satranc-kitaplari'], translator: 'selin-akbas', pages: 176, summary: 'Oyun sonlarından açılış ilkelerine kadar satrancın temellerini adım adım öğreten klasik eğitim kitabı.' },
  { title: 'Satranç Taktikleri Atölyesi', author: 'emre-taskin', cats: ['satranc-kitaplari'], pages: 224, summary: 'Çatal, şiş ve açarak şah gibi taktik motifleri yüzlerce alıştırmayla çalıştıran pratik bir kitap.' },
  { title: 'Ahlakın Soykütüğü Üstüne', author: 'friedrich-nietzsche', cats: ['felsefe'], translator: 'mehmet-kaya', pages: 176, summary: 'İyi ve kötü kavramlarının tarihsel kökenlerini sorgulayan, üç incelemeden oluşan felsefe klasiği.' },
  { title: 'Böyle Buyurdu Zerdüşt', author: 'friedrich-nietzsche', cats: ['felsefe', 'hasan-ali-yucel-klasikleri', 'felsefe-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'mehmet-kaya', pages: 368, summary: 'Dağdan inen bir bilgenin konuşmaları biçiminde yazılmış, şiirsel dili ve imgeleriyle öne çıkan felsefi yapıt.' },
  // Tarih, sanat, yaşam
  { title: 'Antik Yunan’da Gündelik Hayat', author: 'leyla-sozen', cats: ['tarih', 'antik-dunya', 'kilavuz-dizisi'], series: KLV, pages: 280, summary: 'Agoradan tiyatroya, mutfaktan okula antik Yunan kentlerinde sıradan insanların nasıl yaşadığını anlatan kılavuz.' },
  { title: 'Osmanlı’da Kahve ve Kahvehaneler', author: 'leyla-sozen', cats: ['tarih', 'turkiye-tarihi'], pages: 240, summary: 'Kahvenin İstanbul’a gelişinden kahvehanelerin sosyal hayattaki yerine uzanan keyifli bir kültür tarihi.' },
  { title: 'İpek Yolu: Kısa Bir Tarih', author: 'selim-aksoy', cats: ['tarih', 'dunya-tarihi', 'kilavuz-dizisi'], series: KLV, pages: 160, summary: 'Doğu ile Batı arasında mal, fikir ve inanç taşıyan kervan yollarının binlerce yıllık hikâyesi.' },
  { title: 'Rönesans Ressamları', author: 'selim-aksoy', cats: ['sanat-sanat-tarihi', 'kilavuz-dizisi'], series: KLV, pages: 192, shape: 'square', summary: 'İtalya’dan Kuzey Avrupa’ya Rönesans resminin öncü ustalarını ve yeniliklerini tanıtan resimli kılavuz.' },
  { title: 'İstanbul Gravürleri Albümü', author: 'selim-aksoy', cats: ['ozel-dizi', 'sanat-sanat-tarihi'], series: OZL, pages: 160, shape: 'landscape', coverType: 'Ciltli', summary: 'Gezginlerin çizimleriyle 18. ve 19. yüzyıl İstanbul’unu gösteren gravürlerden derlenmiş özel albüm.' },
  { title: 'Anadolu Mutfağından Tarifler', author: 'hulya-tan', cats: ['yasam-kulturu', 'yemek'], pages: 256, summary: 'Bölgelere göre derlenmiş geleneksel tarifleri mevsim önerileri ve pratik notlarla sunan mutfak kitabı.' },
  { title: 'Balkonda Bahçecilik', author: 'hulya-tan', cats: ['yasam-kulturu', 'hobi'], pages: 208, summary: 'Küçük alanlarda sebze, aromatik bitki ve çiçek yetiştirmek isteyenler için adım adım rehber.' },
  // Biyografi, anı, söyleşi, iş dünyası, çağdaş edebiyat, şiir
  { title: 'Marie Curie: Işığın Peşinde', author: 'selin-akin', cats: ['biyografi', 'bilim-dizisi'], series: BLM, pages: 224, summary: 'Radyoaktiviteyi keşfeden bilim insanının zorluklarla dolu hayatını ve bilime adanmışlığını anlatan biyografi.' },
  { title: 'Yazmak Üzerine Söyleşiler', author: 'deniz-aksoy', cats: ['nehir-soylesi'], pages: 320, summary: 'Farklı kuşaklardan yazarlarla yapılmış uzun söyleşilerde yazma alışkanlıkları, okumalar ve ilham kaynakları.' },
  { title: 'Yeni Ekonomide Liderlik', author: 'kaan-erdem', cats: ['is-dunyasi', '21-yuzyil-kitapligi'], pages: 248, summary: 'Uzaktan çalışma, veri odaklı karar alma ve dönüşen iş modelleri karşısında liderliğin yeniden tanımlanması.' },
  { title: 'Algoritmalar Çağında Toplum', author: 'kaan-erdem', cats: ['21-yuzyil-kitapligi', 'inceleme-arastirma', 'siyaset-ve-sosyoloji'], pages: 272, summary: 'Dijital platformların gündelik hayatı, çalışmayı ve kamusal tartışmayı nasıl dönüştürdüğünü inceleyen kitap.' },
  { title: 'Kırk Ada', author: 'ece-sarigul', cats: ['turk-edebiyati', 'roman-turk-edebiyati'], pages: 288, summary: 'Bir Ege kasabasında, kırk yıl sonra eve dönen bir kadının aile sırlarıyla yüzleşmesini anlatan çağdaş roman.' },
  { title: 'Rüzgârın Unuttuğu Şehir', author: 'lena-marsh', cats: ['cagdas-dunya-edebiyati'], translator: 'nil-erdem', pages: 336, summary: 'Kıyı kentinde göçmen bir ailenin üç kuşağını birbirine bağlayan çağdaş bir aidiyet romanı.' },
  { title: 'Kayıp Harita', author: 'tomas-lind', cats: ['genc-yetiskinler'], translator: 'nil-erdem', pages: 304, summary: 'Büyükbabasından kalan eski bir haritanın izini süren üç arkadaşın kuzey ormanlarındaki macerası.' },
  { title: 'Divan’dan Seçmeler', author: 'yunus-emre', cats: ['siir', 'hasan-ali-yucel-klasikleri', 'siir-hasan-ali-yucel-klasikleri'], series: HAY, translator: 'deniz-okan', pages: 312, summary: 'Sevgi, insan ve varoluş üzerine sade ve derin şiirlerden günümüz Türkçesine aktarılmış bir seçki.' },
  { title: 'Gitanjali', author: 'rabindranath-tagore', cats: ['siir', 'odullu-kitaplar', 'nobel-odullu-yazarlar'], translator: 'zeynep-aral', pages: 96, summary: 'Doğa, sevgi ve tanrısal olan üzerine kısa düzyazı şiirlerden oluşan, Nobel ödüllü şairin en bilinen kitabı.' },
  { title: 'Ay Bahçesi', author: 'rabindranath-tagore', cats: ['siir', 'odullu-kitaplar', 'nobel-odullu-yazarlar'], translator: 'zeynep-aral', pages: 112, summary: 'Çocukluk, anne sevgisi ve hayal gücü üzerine yazılmış şiirlerden oluşan zarif bir seçki.' }
]
