<script setup lang="ts">
/** Referans footer: V çentikli lacivert zemin, 5 sütun, bülten formu, mobil uygulama ve sosyal ağlar */
const toast = useToast()
const email = ref('')
const consent = ref(false)
const sending = ref(false)
const error = ref('')

async function subscribe() {
  error.value = ''
  if (!EMAIL_PATTERN.test(email.value.trim())) {
    error.value = 'Geçerli bir e-posta adresi girin.'
    return
  }
  if (!consent.value) {
    error.value = 'Açık rıza metnini onaylamanız gerekir.'
    return
  }
  sending.value = true
  try {
    await apiFetch('/api/newsletter', { method: 'POST', body: { email: email.value.trim(), consent: true }, auth: false })
    toast.success('Bülten aboneliğiniz oluşturuldu. Teşekkür ederiz!')
    email.value = ''
    consent.value = false
  } catch (e) {
    error.value = toApiError(e).message
  } finally {
    sending.value = false
  }
}
const socials = [
  { icon: 'instagram', label: 'Instagram' },
  { icon: 'facebook', label: 'Facebook' },
  { icon: 'x', label: 'X (Twitter)' },
  { icon: 'linkedin', label: 'LinkedIn' },
  { icon: 'youtube', label: 'YouTube' },
  { icon: 'spotify', label: 'Spotify' }
] as const
const year = new Date().getFullYear()
</script>

<template>
  <footer class="ftr">
    <svg class="ftr__notch" viewBox="0 0 1000 98" preserveAspectRatio="none" aria-hidden="true"><path d="M0 98 L0 0 L500 98 L1000 0 L1000 98Z" /></svg>
    <div class="ftr__inner">
      <section class="ftr__col ftr__contact">
        <h2 class="ftr__h">BİZE ULAŞIN</h2>
        <p><strong>Kültür Kitap Yayınları (Örnek Kurum)</strong><br><strong>Adres :</strong> Örnek Mah. Kitap Sok. No: 1 Kat: 2<br>Kadıköy / İstanbul<br><strong>Tel :</strong> +90 212 000 00 00<br><strong>Faks :</strong> +90 212 000 00 01</p>
        <span class="ftr__small">İnternet Müşteri Hizmetleri</span>
        <a class="ftr__phone" href="tel:+908500000000">0850 000 00 00</a>
        <span class="ftr__small">Hafta İçi Saat 09:00 – 12:30 / 13:30 – 18:00</span>
        <div class="ftr__secure">
          <span class="ftr__pay">VISA</span><span class="ftr__pay">MasterCard</span><span class="ftr__pay">3D Secure</span>
        </div>
        <p class="ftr__ssl">Sitemiz <strong>128Bit SSL Sertifikası</strong> ile korunmaktadır.</p>
      </section>
      <nav class="ftr__col" aria-labelledby="ftr-kurumsal">
        <h2 id="ftr-kurumsal" class="ftr__h">KURUMSAL</h2>
        <ul>
          <li><NuxtLink to="/hakkimizda">Hakkımızda</NuxtLink></li>
          <li><NuxtLink to="/insan-kaynaklari">İnsan Kaynakları</NuxtLink></li>
          <li><NuxtLink to="/about-us">About Us</NuxtLink></li>
          <li><NuxtLink to="/iletisim">İletişim</NuxtLink></li>
          <li><NuxtLink to="/katalog">Katalog</NuxtLink></li>
          <li><NuxtLink to="/blog">Blog</NuxtLink></li>
        </ul>
      </nav>
      <section class="ftr__col ftr__center">
        <BaseLogo :width="150" />
        <h2 class="ftr__h ftr__h--c">MOBİL UYGULAMAMIZ</h2>
        <div class="ftr__stores">
          <span class="ftr__store" title="Örnek proje: mobil uygulama bulunmuyor"><small>GET IT ON</small>Google Play</span>
          <span class="ftr__store" title="Örnek proje: mobil uygulama bulunmuyor"><small>Available on the</small>App Store</span>
        </div>
        <h2 class="ftr__h ftr__h--c">SOSYAL AĞLARIMIZ</h2>
        <ul class="ftr__social">
          <li v-for="s in socials" :key="s.icon"><span class="ftr__soc" :title="`${s.label} (örnek proje)`" :aria-label="s.label"><BaseIcon :name="s.icon" :size="15" /></span></li>
        </ul>
        <h2 class="ftr__h ftr__h--c">BİZDEN HABERDAR OLUN</h2>
        <form class="ftr__news" novalidate @submit.prevent="subscribe">
          <label for="ftr-email" class="sr-only">E-posta adresiniz</label>
          <input id="ftr-email" v-model="email" type="email" placeholder="Bizden Haberdar Olun" autocomplete="email">
          <button type="submit" :disabled="sending">{{ sending ? 'GÖNDERİLİYOR…' : 'KAYIT OL' }}</button>
        </form>
        <BaseCheckbox v-model="consent" round class="ftr__consent"><NuxtLink to="/kisisel-verilerin-korunmasi">Açık Rıza Metni</NuxtLink>'ni okudum onayladım.</BaseCheckbox>
        <p v-if="error" class="ftr__err" role="alert">{{ error }}</p>
      </section>
      <nav class="ftr__col" aria-labelledby="ftr-satis">
        <h2 id="ftr-satis" class="ftr__h">SATIŞ ve GÜVENLİK</h2>
        <ul>
          <li><NuxtLink to="/kisisel-verilerin-korunmasi">KVKK Aydınlatma Metinleri</NuxtLink></li>
          <li><NuxtLink to="/mesafeli-satis-sozlesmesi">Mesafeli Satış Sözleşmesi</NuxtLink></li>
          <li><NuxtLink to="/on-bilgilendirme-formu">Ön Bilgilendirme Formu</NuxtLink></li>
          <li><NuxtLink to="/satis-ve-iade-hakkinda">Satış ve İade Hakkında</NuxtLink></li>
          <li><NuxtLink to="/gizlilik-politikasi">Gizlilik Politikası</NuxtLink></li>
          <li><NuxtLink to="/kullanim-kosullari">Kullanım Koşulları</NuxtLink></li>
          <li><NuxtLink to="/kargo-bilgilendirme">Kargo Bilgilendirme</NuxtLink></li>
        </ul>
      </nav>
      <nav class="ftr__col" aria-labelledby="ftr-uyelik">
        <h2 id="ftr-uyelik" class="ftr__h">ÜYELİK İŞLEMLERİ</h2>
        <ul>
          <li><NuxtLink to="/siparis-takip">Sipariş Takip</NuxtLink></li>
          <li><NuxtLink to="/islem-rehberi">İşlem Rehberi</NuxtLink></li>
          <li><NuxtLink to="/sik-sorulan-sorular">Sık Sorulan Sorular</NuxtLink></li>
        </ul>
      </nav>
    </div>
    <div class="ftr__bottom">
      <span>© {{ year }} Kültür Kitap Yayınları. Tüm hakları saklıdır.</span>
      <span class="ftr__edu">Bu site, iskultur.com.tr arayüzünü inceleyen eğitim amaçlı bir Web Programlama dönem projesidir; Türkiye İş Bankası Kültür Yayınları ile bir bağlantısı yoktur. Ödemeler simülasyondur.</span>
    </div>
  </footer>
</template>

<style scoped>
.ftr { position: relative; background: var(--navy-700); color: #fff; margin-top: 60px; padding-top: 40px; }
.ftr__notch { position: absolute; top: -60px; left: 0; width: 100%; height: 60px; fill: var(--navy-700); }
.ftr__inner { margin: 0 auto; padding: 40px max(16px, 2.5%) 20px; display: grid; grid-template-columns: 1.2fr 0.8fr 1.6fr 1fr 0.9fr; gap: 24px; }
.ftr__h { font-size: 18px; font-weight: 700; margin-bottom: 18px; letter-spacing: 0.3px; }
.ftr__h--c { text-align: center; margin: 18px 0 12px; font-size: 17px; }
.ftr__col ul { list-style: none; margin: 0; padding: 0; }
.ftr__col li { margin-bottom: 10px; font-size: 12.5px; }
.ftr__col a:hover { text-decoration: underline; }
.ftr__contact p { font-size: 14px; line-height: 1.45; }
.ftr__small { display: block; font-size: 11px; opacity: 0.9; }
.ftr__phone { display: block; font-family: var(--font-head); font-size: 22px; font-weight: 700; }
.ftr__secure { display: flex; gap: 8px; margin: 28px 0 14px; flex-wrap: wrap; }
.ftr__pay { border: 1px solid rgb(255 255 255 / 50%); border-radius: 3px; padding: 2px 6px; font-size: 10px; font-weight: 700; font-style: italic; }
.ftr__ssl { font-size: 14px; }
.ftr__ssl strong { color: var(--orange-400); }
.ftr__center { display: flex; flex-direction: column; align-items: center; }
.ftr__stores { display: flex; gap: 6px; }
.ftr__store { display: flex; flex-direction: column; background: #fff; color: #111; border-radius: 4px; padding: 3px 12px; font-size: 13px; font-weight: 700; line-height: 1.1; cursor: default; }
.ftr__store small { font-size: 8px; font-weight: 400; }
.ftr__social { display: flex; gap: 10px; }
.ftr__social li { margin: 0; }
.ftr__soc { width: 30px; height: 30px; border-radius: 50%; background: #fff; color: var(--red-500); display: grid; place-items: center; }
.ftr__news { display: flex; flex-direction: column; width: 300px; max-width: 100%; }
.ftr__news input { border: 0; border-radius: 4px 4px 0 0; padding: 7px; text-align: center; font-size: 13px; }
.ftr__news button { border: 0; background: var(--orange-500); color: #fff; font-weight: 700; padding: 6px; border-radius: 0 0 4px 4px; }
.ftr__news button:hover { background: var(--orange-600); }
.ftr__consent { margin-top: 10px; font-size: 13px; color: #fff; }
.ftr__consent a { text-decoration: underline; }
.ftr__consent :deep(.check__box) { border-color: #fff; background: transparent; }
.ftr__err { color: #ffd0c4; font-size: 12px; margin: 6px 0 0; }
.ftr__bottom { border-top: 1px solid rgb(255 255 255 / 25%); margin: 0 max(16px, 2%); padding: 12px 0.5% 18px; display: flex; flex-direction: column; gap: 4px; font-size: 12px; }
.ftr__edu { opacity: 0.75; font-size: 11px; }
@media (min-width: 1200px) {
  .ftr { background: var(--navy-band); margin-top: 98px; padding-top: 0; }
  .ftr__notch { top: -97px; height: 98px; fill: var(--navy-band); }
  .ftr__inner { padding: 21px 2.5% 20px; grid-template-columns: 341px 183px 300px 86px 228px 1fr; gap: 0; }
  .ftr__inner > :nth-child(1) { grid-column: 1; }
  .ftr__inner > :nth-child(2) { grid-column: 2; }
  .ftr__inner > :nth-child(3) { grid-column: 3; }
  .ftr__inner > :nth-child(4) { grid-column: 5; }
  .ftr__inner > :nth-child(5) { grid-column: 6; }
  .ftr__h { color: #b9c4e0; margin-bottom: 12px; letter-spacing: 0; line-height: 25px; }
  .ftr__h--c { margin: 18px 0 14px; }
  .ftr__center { margin-top: -9px; }
  .ftr__contact p { line-height: 1.32; }
  .ftr__ssl { max-width: 230px; }
  .ftr__contact .ftr__ssl strong { color: var(--orange-400); }
  .ftr__col li { margin-bottom: 10px; font-size: 12px; line-height: 17px; color: #c9d2e8; }
  .ftr__contact p { color: #c9d2e8; }
  .ftr__contact strong, .ftr__contact b { color: #dfe5f4; }
  .ftr__small { color: #c9d2e8; }
}
@media (max-width: 900px) {
  .ftr__inner { grid-template-columns: 1fr 1fr; }
  .ftr__center { grid-column: 1 / -1; order: -1; }
}
@media (max-width: 560px) {
  .ftr__inner { grid-template-columns: 1fr; }
}
</style>
