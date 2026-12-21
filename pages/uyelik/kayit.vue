<script setup lang="ts">
/** Üye kayıt formu (Firebase Authentication veya demo modu) */
definePageMeta({ layout: 'auth', middleware: ['guest'] })
usePageSeo({ title: 'Üye Ol', noindex: true })
const route = useRoute()
const auth = useAuthStore()
const toast = useToast()
const form = reactive({ displayName: '', email: '', phone: '', password: '', password2: '', kvkk: false, newsletter: false })
const loading = ref(false)
const serverError = ref('')
const verifyLink = ref<string | null>(null)
const done = ref(false)
const { errors, validate, applyServerErrors, touch } = useFormValidation(form, {
  displayName: [rules.required('Ad soyad zorunludur.'), rules.minLength(3, 'Ad soyad en az 3 karakter olmalıdır.')],
  email: [rules.required('E-posta zorunludur.'), rules.email()],
  phone: [rules.optionalPhone()],
  password: [rules.required('Şifre zorunludur.'), rules.password()],
  password2: [rules.required('Şifre tekrarı zorunludur.'), rules.sameAs('password')],
  kvkk: [rules.accepted('Üyelik için aydınlatma metnini onaylamanız gerekir.')]
})
const strength = computed(() => {
  const p = form.password
  let s = 0
  if (p.length >= 8) s++
  if (/[A-ZÇĞİÖŞÜ]/.test(p) && /[a-zçğıöşü]/.test(p)) s++
  if (/\d/.test(p)) s++
  if (/[^A-Za-z0-9ÇĞİÖŞÜçğıöşü]/.test(p)) s++
  return s
})
async function submit() {
  serverError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    verifyLink.value = await auth.register({ displayName: form.displayName.trim(), email: form.email.trim(), phone: form.phone.trim(), password: form.password, kvkk: form.kvkk })
    if (form.newsletter) await apiFetch('/api/newsletter', { method: 'POST', body: { email: form.email.trim(), consent: true }, auth: false }).catch(() => undefined)
    toast.success('Üyeliğiniz oluşturuldu. Hoş geldiniz!')
    done.value = true
  } catch (e) {
    const err = toApiError(e)
    serverError.value = err.message
    applyServerErrors(err.fields)
  } finally {
    loading.value = false
  }
}
const redirect = computed(() => (typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/hesabim'))
</script>

<template>
  <div class="card-box auth-card">
    <div class="auth-card__logo"><BaseLogo color="#17357f" :width="130" /></div>
    <h1 class="auth-card__title">Üye Ol</h1>
    <div v-if="done" class="kr__done">
      <p class="notice notice--success"><BaseIcon name="check" :size="18" /> Üyeliğiniz oluşturuldu.</p>
      <p>E-posta adresinizi doğrulamanız için <strong>{{ form.email }}</strong> adresine bir doğrulama bağlantısı gönderildi.</p>
      <p v-if="verifyLink" class="notice notice--info">Demo modu: e-posta gönderilemediği için doğrulama bağlantısı burada gösteriliyor: <NuxtLink :to="verifyLink">E-postamı doğrula</NuxtLink></p>
      <BaseButton :to="redirect" block>Devam Et</BaseButton>
    </div>
    <form v-else class="auth-card__form" novalidate @submit.prevent="submit">
      <FormField label="Ad Soyad" for="k-name" :error="errors.displayName" required><BaseInput id="k-name" v-model="form.displayName" autocomplete="name" :invalid="!!errors.displayName" @blur="touch('displayName')" /></FormField>
      <FormField label="E-posta" for="k-email" :error="errors.email" required><BaseInput id="k-email" v-model="form.email" type="email" autocomplete="email" :invalid="!!errors.email" @blur="touch('email')" /></FormField>
      <FormField label="Cep Telefonu" for="k-phone" :error="errors.phone" hint="İsteğe bağlı"><BaseInput id="k-phone" v-model="form.phone" type="tel" autocomplete="tel" placeholder="0555 123 45 67" :invalid="!!errors.phone" /></FormField>
      <FormField label="Şifre" for="k-pw" :error="errors.password" hint="En az 8 karakter, en az bir harf ve bir rakam." required>
        <BaseInput id="k-pw" v-model="form.password" type="password" autocomplete="new-password" :invalid="!!errors.password" />
        <span class="kr__meter" :data-s="strength" aria-hidden="true"><i /><i /><i /><i /></span>
      </FormField>
      <FormField label="Şifre (Tekrar)" for="k-pw2" :error="errors.password2" required><BaseInput id="k-pw2" v-model="form.password2" type="password" autocomplete="new-password" :invalid="!!errors.password2" /></FormField>
      <BaseCheckbox v-model="form.kvkk" :invalid="!!errors.kvkk"><NuxtLink to="/kisisel-verilerin-korunmasi" target="_blank">KVKK Aydınlatma Metni</NuxtLink>’ni ve <NuxtLink to="/kullanim-kosullari" target="_blank">Kullanım Koşulları</NuxtLink>’nı okudum, kabul ediyorum.</BaseCheckbox>
      <p v-if="errors.kvkk" class="auth-card__err">{{ errors.kvkk }}</p>
      <BaseCheckbox v-model="form.newsletter">Kampanya ve yeni çıkan kitaplardan e-posta ile haberdar olmak istiyorum.</BaseCheckbox>
      <p v-if="serverError" class="auth-card__err" role="alert">{{ serverError }}</p>
      <BaseButton type="submit" block size="lg" :loading="loading">ÜYE OL</BaseButton>
    </form>
    <p v-if="!done" class="auth-card__alt">Zaten üye misiniz? <NuxtLink :to="{ path: '/uyelik/giris', query: route.query }">Giriş yapın</NuxtLink></p>
  </div>
</template>

<style scoped>
.kr__meter { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; margin-top: 6px; }
.kr__meter i { height: 4px; background: #e5e5e5; border-radius: 2px; }
.kr__meter[data-s='1'] i:nth-child(-n + 1), .kr__meter[data-s='2'] i:nth-child(-n + 2) { background: #e8a33d; }
.kr__meter[data-s='3'] i:nth-child(-n + 3), .kr__meter[data-s='4'] i { background: #2f7d43; }
.kr__done { display: flex; flex-direction: column; gap: 12px; }
.auth-card__form :deep(.check__label a) { color: var(--navy-700); text-decoration: underline; }
</style>
