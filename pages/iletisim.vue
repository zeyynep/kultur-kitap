<script setup lang="ts">
/** İletişim — "Bize Ulaşın" bilgileri, harita yerine konum kartı ve "Bize Yazın" formu */
usePageSeo({ title: 'İletişim', description: 'Kültür Kitap Yayınları iletişim bilgileri ve iletişim formu.' })
const toast = useToast()
const form = reactive({ fullName: '', email: '', subject: '', message: '', kvkk: false })
const { errors, validate, applyServerErrors, reset } = useFormValidation(form, {
  fullName: [rules.required('Ad soyad zorunludur.'), rules.minLength(3)],
  email: [rules.required('E-posta zorunludur.'), rules.email()],
  subject: [rules.required('Lütfen bir konu seçin.')],
  message: [rules.required('Mesajınızı yazın.'), rules.minLength(10, 'Mesajınız en az 10 karakter olmalıdır.'), rules.maxLength(3000)],
  kvkk: [rules.accepted('Aydınlatma metnini onaylamanız gerekir.')]
})
const subjects = ['Sipariş ve kargo', 'İade ve değişim', 'Kitap önerisi', 'Kurumsal satış', 'Diğer'].map((s) => ({ value: s, label: s }))
const sending = ref(false)
const sent = ref(false)
async function submit() {
  if (!validate()) return
  sending.value = true
  try {
    await apiFetch('/api/contact', { method: 'POST', body: { ...form }, auth: false })
    toast.success('Mesajınız alındı. En kısa sürede size dönüş yapacağız.')
    sent.value = true
    Object.assign(form, { fullName: '', email: '', subject: '', message: '', kvkk: false })
    reset()
  } catch (e) {
    const err = toApiError(e)
    applyServerErrors(err.fields)
    toast.error(err.message)
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="container il">
    <Breadcrumb :items="[{ label: 'İletişim' }]" />
    <h1 class="page-title">İletişim</h1>
    <div class="il__map" role="img" aria-label="Konum haritası (örnek)">
      <svg viewBox="0 0 800 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="800" height="220" fill="#e8eef5" />
        <path d="M0 160 C200 120 300 200 520 150 S760 120 800 140 V220 H0Z" fill="#b7d3ea" />
        <g stroke="#fff" stroke-width="10" fill="none"><path d="M0 80 H800" /><path d="M240 0 V220" /><path d="M560 0 L470 220" /></g>
        <g stroke="#f7f7f7" stroke-width="4" fill="none"><path d="M0 40 H800" /><path d="M120 0 V220" /><path d="M380 0 V220" /><path d="M680 0 V220" /></g>
      </svg>
      <span class="il__pin"><BaseIcon name="map-pin" :size="36" /></span>
    </div>
    <div class="il__grid">
      <section class="card-box">
        <h2 class="il__h">Bize Ulaşın</h2>
        <p><strong>Müşteri Hizmetleri:</strong> 0850 000 00 00<br>Hafta içi 09:00 – 12:30 / 13:30 – 18:00</p>
        <p><strong>E-posta:</strong> bilgi@kulturkitap.example</p>
        <p><strong>Adres:</strong> Örnek Mah. Kitap Sok. No: 1 Kat: 2, Kadıköy / İstanbul</p>
        <p><strong>Tel:</strong> +90 212 000 00 00 · <strong>Faks:</strong> +90 212 000 00 01</p>
        <p class="muted">Tüm iletişim bilgileri eğitim projesi için hazırlanmış örnek bilgilerdir.</p>
      </section>
      <section class="card-box">
        <h2 class="il__h">Bize Yazın</h2>
        <p v-if="sent" class="notice notice--success"><BaseIcon name="check" :size="16" /> Mesajınız gönderildi.</p>
        <form class="form-grid" novalidate @submit.prevent="submit">
          <FormField label="Ad Soyad" for="c-name" :error="errors.fullName" required><BaseInput id="c-name" v-model="form.fullName" autocomplete="name" :invalid="!!errors.fullName" /></FormField>
          <FormField label="E-posta" for="c-email" :error="errors.email" required><BaseInput id="c-email" v-model="form.email" type="email" autocomplete="email" :invalid="!!errors.email" /></FormField>
          <FormField class="full" label="Konu" for="c-subject" :error="errors.subject" required><BaseSelect id="c-subject" v-model="form.subject" :options="subjects" placeholder="Konu seçin" :invalid="!!errors.subject" /></FormField>
          <FormField class="full" label="Mesajınız" for="c-msg" :error="errors.message" required><BaseTextarea id="c-msg" v-model="form.message" :rows="5" :maxlength="3000" :invalid="!!errors.message" /></FormField>
          <div class="full"><BaseCheckbox v-model="form.kvkk" :invalid="!!errors.kvkk"><NuxtLink to="/kisisel-verilerin-korunmasi" target="_blank">Aydınlatma Metni</NuxtLink>’ni okudum, onaylıyorum.</BaseCheckbox><p v-if="errors.kvkk" class="il__err">{{ errors.kvkk }}</p></div>
          <div class="full il__actions"><BaseButton type="submit" :loading="sending">GÖNDER</BaseButton></div>
        </form>
      </section>
    </div>
  </div>
</template>

<style scoped>
.il__map { position: relative; height: 220px; border-radius: 8px; overflow: hidden; margin-bottom: 24px; }
.il__map svg { width: 100%; height: 100%; }
.il__pin { position: absolute; left: 50%; top: 40%; transform: translate(-50%, -50%); color: var(--red-500); }
.il__grid { display: grid; grid-template-columns: 1fr 1.4fr; gap: 24px; }
.il__h { font-family: var(--font-head); color: var(--navy-500); font-size: 22px; margin-bottom: 14px; }
.il__err { color: var(--red-500); font-size: 12px; margin: 4px 0 0; }
.il__actions { display: flex; justify-content: flex-end; }
@media (max-width: 900px) { .il__grid { grid-template-columns: 1fr; } }
</style>
