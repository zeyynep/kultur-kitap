<script setup lang="ts">
/**
 * İnsan Kaynakları. Referansta başvuru formu yoktur (başvurular e-posta ile alınır);
 * ödev gereksinimi nedeniyle başvuru formu eklenmiştir (EKLENDİ).
 */
usePageSeo({ title: 'İnsan Kaynakları', description: 'Kültür Kitap Yayınları kariyer ve iş başvurusu.' })
const toast = useToast()
const form = reactive({ fullName: '', email: '', phone: '', position: '', coverLetter: '', kvkk: false })
const { errors, validate, applyServerErrors, reset } = useFormValidation(form, {
  fullName: [rules.required('Ad soyad zorunludur.'), rules.minLength(3)],
  email: [rules.required('E-posta zorunludur.'), rules.email()],
  phone: [rules.required('Telefon zorunludur.'), rules.phone()],
  position: [rules.required('Başvurduğunuz pozisyonu seçin.')],
  coverLetter: [rules.required('Ön yazı zorunludur.'), rules.minLength(30, 'Ön yazınız en az 30 karakter olmalıdır.'), rules.maxLength(4000)],
  kvkk: [rules.accepted('Aydınlatma metnini onaylamanız gerekir.')]
})
const positions = ['Editör', 'Çevirmen', 'Grafik Tasarımcı', 'Kitabevi Satış Danışmanı', 'Dijital Pazarlama Uzmanı', 'Stajyer'].map((p) => ({ value: p, label: p }))
const sending = ref(false)
const sent = ref(false)
async function submit() {
  if (!validate()) return
  sending.value = true
  try {
    await apiFetch('/api/job-applications', { method: 'POST', body: { ...form }, auth: false })
    toast.success('Başvurunuz alındı. Teşekkür ederiz!')
    sent.value = true
    Object.assign(form, { fullName: '', email: '', phone: '', position: '', coverLetter: '', kvkk: false })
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
  <div class="container ik">
    <Breadcrumb :items="[{ label: 'Kurumsal', to: '/hakkimizda' }, { label: 'İnsan Kaynakları' }]" />
    <h1 class="page-title">İnsan Kaynakları</h1>
    <div class="ik__grid">
      <section class="prose">
        <p>Kültür Kitap Yayınları’nda kitaba ve okura değer veren, ekip çalışmasına yatkın çalışma arkadaşları arıyoruz.</p>
        <p>Genel iş ilanlarımız kariyer sitelerinde yayımlanır. Editörlük, çevirmenlik ve diğer pozisyonlar için aşağıdaki formu kullanarak başvurunuzu iletebilirsiniz. Başvurunuz uygun bir pozisyon açıldığında değerlendirilecektir.</p>
        <p class="muted">Kişisel verileriniz yalnızca başvurunuzun değerlendirilmesi amacıyla işlenir. (Örnek metin)</p>
      </section>
      <section class="card-box">
        <h2 class="ik__h">Başvuru Formu</h2>
        <p v-if="sent" class="notice notice--success"><BaseIcon name="check" :size="16" /> Başvurunuz gönderildi.</p>
        <form class="form-grid" novalidate @submit.prevent="submit">
          <FormField label="Ad Soyad" for="i-name" :error="errors.fullName" required><BaseInput id="i-name" v-model="form.fullName" autocomplete="name" :invalid="!!errors.fullName" /></FormField>
          <FormField label="E-posta" for="i-email" :error="errors.email" required><BaseInput id="i-email" v-model="form.email" type="email" autocomplete="email" :invalid="!!errors.email" /></FormField>
          <FormField label="Telefon" for="i-phone" :error="errors.phone" required><BaseInput id="i-phone" v-model="form.phone" type="tel" autocomplete="tel" :invalid="!!errors.phone" /></FormField>
          <FormField label="Pozisyon" for="i-pos" :error="errors.position" required><BaseSelect id="i-pos" v-model="form.position" :options="positions" placeholder="Pozisyon seçin" :invalid="!!errors.position" /></FormField>
          <FormField class="full" label="Ön Yazı" for="i-cl" :error="errors.coverLetter" hint="Deneyiminizi ve neden bizimle çalışmak istediğinizi kısaca anlatın." required><BaseTextarea id="i-cl" v-model="form.coverLetter" :rows="6" :maxlength="4000" :invalid="!!errors.coverLetter" /></FormField>
          <div class="full"><BaseCheckbox v-model="form.kvkk" :invalid="!!errors.kvkk"><NuxtLink to="/kisisel-verilerin-korunmasi" target="_blank">KVKK Aydınlatma Metni</NuxtLink>’ni okudum, onaylıyorum.</BaseCheckbox><p v-if="errors.kvkk" class="ik__err">{{ errors.kvkk }}</p></div>
          <div class="full ik__actions"><BaseButton type="submit" :loading="sending">Başvuruyu Gönder</BaseButton></div>
        </form>
      </section>
    </div>
  </div>
</template>

<style scoped>
.ik__grid { display: grid; grid-template-columns: 1fr 1.4fr; gap: 30px; align-items: start; }
.ik__h { font-family: var(--font-head); color: var(--navy-500); font-size: 22px; margin-bottom: 14px; }
.ik__err { color: var(--red-500); font-size: 12px; margin: 4px 0 0; }
.ik__actions { display: flex; justify-content: flex-end; }
@media (max-width: 900px) { .ik__grid { grid-template-columns: 1fr; } }
</style>
