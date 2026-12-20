/** Bu proje için özgün olarak yazılmış örnek blog yazıları. */
export interface BlogSource {
  title: string
  excerpt: string
  content: string[]
  daysAgo: number
  related: string[]
}

export const blogPosts: BlogSource[] = [
  {
    title: 'Klasikleri Neden Yeniden Okumalıyız?',
    excerpt: 'Gençken okuduğumuz bir klasiği yıllar sonra yeniden elimize aldığımızda değişen kitap değil, biziz.',
    daysAgo: 4,
    related: ['Suç ve Ceza', 'Martin Eden', 'Gurur ve Önyargı'],
    content: [
      'Bir klasiği ilk okuyuşumuz çoğu zaman bir zorunluluğun ya da merakın sonucudur. Okul listeleri, bir arkadaşın önerisi ya da raflarda gözümüze çarpan bir kapak bizi o kitaba götürür.',
      'Aradan yıllar geçip aynı kitabı yeniden açtığımızda ise başka bir okur oluruz. Hayat deneyimimiz, kayıplarımız ve kazanımlarımız metnin farklı katmanlarını görünür kılar. İlk okumada gözden kaçan bir yan karakter, ikinci okumada hikâyenin merkezine yerleşebilir.',
      'Klasikleri kalıcı kılan da budur: Her dönemde yeni sorulara yanıt verebilecek kadar geniş, her okura kendini yeniden keşfettirecek kadar derindirler.',
      'Bu kış için önerimiz basit: Kitaplığınızdan yıllar önce okuduğunuz bir klasiği seçin ve kenar notları alarak yeniden okuyun. Değişen şeylerin listesini çıkarmak, kendinize dair şaşırtıcı ipuçları verebilir.'
    ]
  },
  {
    title: 'Kış Akşamları İçin Kitap Önerileri',
    excerpt: 'Uzun kış akşamlarında battaniyenin altında okunacak, sıcak ve sürükleyici kitaplardan bir seçki.',
    daysAgo: 12,
    related: ['Beyaz Geceler', 'Vahşetin Çağrısı', 'Kürk Mantolu Madonna'],
    content: [
      'Günlerin kısaldığı, akşamların erken çöktüğü kış ayları okumak için en verimli dönemlerden biridir. Dışarıda soğuk bir rüzgâr eserken iyi bir kitabın sıcaklığı hiçbir şeyle kıyaslanamaz.',
      'Kuzey’in karla kaplı manzaralarında geçen macera romanları kış atmosferine eşlik ederken, büyük şehirlerde geçen yalnızlık hikâyeleri bu mevsimin içe dönük ruh haline uyum sağlar.',
      'Kısa romanlar ve novellalar da kış akşamları için idealdir: Bir ya da iki oturuşta bitirilebilir ve ardından üzerine uzun uzun düşünülebilir.',
      'Listemizdeki kitapların ortak noktası, okuru hem başka bir dünyaya taşıması hem de kendi iç dünyasına döndürmesi.'
    ]
  },
  {
    title: 'Çocuklarla Birlikte Okuma Alışkanlığı Kazanmak',
    excerpt: 'Okuma sevgisi küçük yaşta, birlikte geçirilen keyifli anlarla başlar. Ebeveynler için pratik öneriler.',
    daysAgo: 20,
    related: ['Minik Kirpi Uyumak İstemiyor', 'Ormanın Şarkısı', 'Pinokyo'],
    content: [
      'Okuma alışkanlığı bir ders gibi öğretilmekten çok, keyifli bir paylaşım olarak yaşandığında kalıcı hale gelir. Her akşam aynı saatte birlikte okunan kısa bir kitap, çocuk için günün en beklenen anına dönüşebilir.',
      'Okul öncesi dönemde hareketli ve sesli kitaplar, çocukların kitapla fiziksel bir bağ kurmasını sağlar. Kapakları açmak, düğmelere basmak ve resimlerdeki ayrıntıları aramak okumayı oyuna çevirir.',
      'Okul çağına geçildiğinde ise çocuğun kendi seçimlerine alan açmak önemlidir. Kitapçıya birlikte gitmek ve seçimi ona bırakmak, okuma sorumluluğunu sahiplenmesine yardımcı olur.',
      'En önemlisi örnek olmaktır: Evde okuyan yetişkinler gören çocuklar, kitabı hayatın doğal bir parçası olarak benimser.'
    ]
  },
  {
    title: 'Çevirinin Görünmez Emeği',
    excerpt: 'Bir dünya klasiğini kendi dilimizde okuyabilmemizi sağlayan çevirmenlerin çalışma süreçlerine yakından bakış.',
    daysAgo: 31,
    related: ['Faust', 'Devlet', 'Don Quijote – I'],
    content: [
      'Bir çeviri kitabı okurken çoğu zaman yazarla doğrudan konuştuğumuzu düşünürüz. Oysa arada, metnin sesini, ritmini ve anlamını başka bir dile taşıyan bir çevirmen vardır.',
      'İyi bir çeviri yalnızca sözcüklerin karşılığını bulmak değildir; dönemin dilini, yazarın üslubunu ve kültürel göndermeleri de okura ulaştırmayı gerektirir. Şiir ve tiyatro çevirisinde bu zorluk daha da artar.',
      'Klasik metinlerde çevirmenler çoğu zaman notlar, sunuş yazıları ve sözlükçelerle okura rehberlik eder. Bu ek emek, eserin bugünkü okur için anlaşılır olmasını sağlar.',
      'Bir dahaki okumanızda çevirmenin adına da dikkat etmeyi deneyin; sevdiğiniz çevirmenlerin diğer çevirileri, yeni okuma rotaları açabilir.'
    ]
  },
  {
    title: 'Satranç ve Edebiyat Üzerine',
    excerpt: 'Altmış dört karenin edebiyattaki yansımaları: Satrancın romanlarda ve öykülerde neyi simgelediğine dair notlar.',
    daysAgo: 43,
    related: ['Satranç', 'Satranç Temelleri', 'Satranç Taktikleri Atölyesi'],
    content: [
      'Satranç, yüzyıllardır yazarların ilgisini çeken bir oyun. Kuralları basit ama olasılıkları sonsuz olan bu oyun, edebiyatta çoğu zaman zihnin sınırlarını ve takıntıyı simgeler.',
      'Bazı anlatılarda satranç tahtası bir tür sığınaktır: Dış dünyanın kaosu karşısında düzenli ve öngörülebilir bir evren sunar. Bazılarındaysa karakteri içine çeken bir labirente dönüşür.',
      'Satranç oynayanlar için bu kitapları okumak ayrı bir keyif sunar; oynamayanlar ise oyunun dramatik gücünü keşfetmeye başlayabilir.',
      'Oyunu öğrenmek isteyenler için temel eğitim kitaplarıyla başlamak ve ardından taktik alıştırmalarına geçmek en sağlıklı yol olacaktır.'
    ]
  },
  {
    title: 'Bir Dizinin Hikâyesi: Klasikler Nasıl Seçilir?',
    excerpt: 'Bir klasikler dizisine hangi eserlerin gireceğine nasıl karar verilir? Editörlük sürecinin perde arkası.',
    daysAgo: 58,
    related: ['Denemeler', 'Kendime Düşünceler', 'Mukaddime'],
    content: [
      'Bir klasikler dizisi oluşturmak, uzun soluklu bir planlama gerektirir. Hangi eserlerin öncelikli olduğu, mevcut çevirilerin durumu ve okur ihtiyaçları birlikte değerlendirilir.',
      'Seçilen eser için önce uygun çevirmen belirlenir; ardından editör, redaktör ve düzeltmenlerden oluşan bir ekip metin üzerinde çalışır. Notlar, dizinler ve sunuş yazıları bu aşamada hazırlanır.',
      'Kapak tasarımı ve sayfa düzeni de dizinin kimliğinin önemli bir parçasıdır. Okurun rafta bir diziyi tanıyabilmesi, tutarlı bir tasarım dilinin sonucudur.',
      'Tüm bu süreç, bazen yıllar süren bir emeğin ardından okurun eline ulaşan kitapta görünmez hale gelir.'
    ]
  },
  {
    title: 'Okuma Listesi Tutmanın Faydaları',
    excerpt: 'Okumak istediğiniz kitapları kaydetmek, okuma hayatınızı nasıl düzenler? Okuma listesi önerileri.',
    daysAgo: 70,
    related: ['Kendine Ait Bir Oda', 'Dönüşüm', 'Babalar ve Oğullar'],
    content: [
      'Bir kitapçıda gezerken, bir sohbette ya da bir yazıda karşılaştığımız kitapları çoğu zaman kısa sürede unuturuz. Okuma listesi, bu küçük karşılaşmaları kalıcı hale getirmenin en kolay yoludur.',
      'Listenizi tema, dönem ya da yazar bazında düzenlemek okuma rotanızı planlamanızı kolaylaştırır. Örneğin bir ay Rus edebiyatına, ertesi ay bilim kitaplarına ayırabilirsiniz.',
      'Sitemizdeki “Okuma Listeme Ekle” özelliğiyle beğendiğiniz kitapları tek tıkla kaydedebilir, daha sonra listenizden doğrudan sepetinize ekleyebilirsiniz.',
      'Okurlarımızın listelerine en çok eklediği kitapları görmek için “Okuma Listesinin Favorileri” sayfasına da göz atabilirsiniz.'
    ]
  },
  {
    title: 'Rus Edebiyatına Giriş Rehberi',
    excerpt: 'Uzun romanlardan çekinenler için Rus edebiyatına kısa metinlerle başlamanın yolları.',
    daysAgo: 85,
    related: ['Palto', 'İlk Aşk', 'İnsan Neyle Yaşar?'],
    content: [
      'Rus edebiyatı denince akla çoğu zaman yüzlerce sayfalık romanlar gelir. Oysa bu edebiyatın büyük ustaları kısa öykü ve novellada da unutulmaz örnekler vermiştir.',
      'Yeni başlayanlar için kısa metinlerle yola çıkmak iyi bir yöntemdir. Bir memurun palto hikâyesi ya da bir gencin ilk aşkı, bu edebiyatın insan ruhuna yaklaşımını anlamak için yeterlidir.',
      'Kısa metinlerden sonra orta uzunluktaki romanlara, ardından büyük romanlara geçmek okuma deneyimini daha keyifli kılar.',
      'Karakter isimlerinin karmaşıklığından çekinenler için küçük bir not tutmak ya da kitapların başındaki kişi listelerinden yararlanmak işe yarar.'
    ]
  },
  {
    title: 'Bilim Kitaplarıyla Merakı Beslemek',
    excerpt: 'Bilimin temel metinlerinden popüler bilime, merak eden okurlar için bir yol haritası.',
    daysAgo: 101,
    related: ['Türlerin Kökeni', 'Marie Curie: Işığın Peşinde', 'Gökyüzünü Keşfediyorum'],
    content: [
      'Bilim kitapları yalnızca bilgi aktarmaz; dünyaya bakışımızı değiştirir. Bir bilim insanının gözlemlerini nasıl yorumladığını izlemek, düşünme biçimimizi de dönüştürür.',
      'Bilimin klasik metinleri ilk bakışta ağır görünebilir; ancak açıklamalı baskılar ve sunuş yazıları bu metinleri günümüz okuru için erişilebilir kılar.',
      'Biyografiler ise bilimin insani yönünü gösterir. Başarıların ardındaki sabrı, başarısızlıkları ve tutkuyu görmek genç okurlar için ilham verici olabilir.',
      'Çocuklar için hazırlanan popüler bilim kitapları da basit deneyler ve gözlemlerle merak duygusunu erken yaşta besler.'
    ]
  },
  {
    title: 'Kitaplarınızı Uzun Ömürlü Kılmanın Yolları',
    excerpt: 'Kitap bakımına dair pratik öneriler: Raf düzeninden nem kontrolüne, kitaplarınızı nasıl korursunuz?',
    daysAgo: 120,
    related: ['İstanbul Gravürleri Albümü', 'Nutuk', 'İlyada'],
    content: [
      'Kitaplar doğru koşullarda saklandığında kuşaklar boyu yaşayabilir. Bunun için doğrudan güneş ışığından ve nemden uzak raflar tercih edilmelidir.',
      'Kitapları rafta dik ve çok sıkışık olmayacak şekilde yerleştirmek, sırtların ve ciltlerin bozulmasını önler. Büyük boy albümler ise yatay olarak saklanmalıdır.',
      'Sayfa kıvırmak yerine ayraç kullanmak, kitapları açık halde ters çevirmemek ve okurken yiyecek içecekten uzak durmak küçük ama etkili alışkanlıklardır.',
      'Ciltli ve sert kapaklı baskılar, sık başvurulan ve uzun süre saklanmak istenen eserler için iyi bir tercihtir.'
    ]
  }
]
