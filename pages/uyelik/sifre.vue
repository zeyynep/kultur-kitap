<script setup lang="ts">
/** Şifre sıfırlama: e-posta ile bağlantı isteme ve (?token= / Firebase ?oobCode=) yeni şifre belirleme */
definePageMeta({ layout: 'auth' })
usePageSeo({ title: 'Şifremi Unuttum', noindex: true })
const route = useRoute()
const auth = useAuthStore()
const toast = useToast()
const token = computed(() => (typeof route.query.token === 'string' ? route.query.token : typeof route.query.oobCode === 'string' ? route.query.oobCode : ''))
const req = reactive({ email: '' })
const reset = reactive({ password: '', password2: '' })
const { errors: reqErr, validate: validateReq } = useFormValidation(req, { email: [rules.required('E-posta zorunludur.'), rules.email()] })
const { errors: resetErr, validate: validateReset } = useFormValidation(reset, {
  password: [rules.required('Yeni şifre zorunludur.'), rules.password()],
  password2: [rules.required('Şifre tekrarı zorunludur.'), rules.sameAs('password')]
})
const loading = ref(false)
const sent = ref(false)
const demoLink = ref<string | null>(null)
const serverError = ref('')

async function requestLink() {
  serverError.value = ''
  if (!validateReq()) return
  loading.value = true
  try {
    demoLink.value = await auth.requestPasswordReset(req.email.trim())
    sent.value = true
  } catch (e) {
    serverError.value = toApiError(e).message
  } finally {
    loading.value = false
  }
}
async function setPassword() {
  serverError.value = ''
  if (!validateReset()) return
  loading.value = true
  try {
    await auth.confirmPasswordReset(token.value, reset.password)
    toast.success('Şifreniz güncellendi. Yeni şifrenizle giriş yapabilirsiniz.')
    await navigateTo('/uyelik/giris')
  } catch (e) {
    serverError.value = toApiError(e).message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="card-box auth-card">
    <div class="auth-card__logo"><BaseLogo color="#17357f" :width="130" /></div>
    <template v-if="token">
      <h1 class="auth-card__title">Yeni Şifre Belirle</h1>
      <form class="auth-card__form" novalidate @submit.prevent="setPassword">
        <FormField label="Yeni Şifre" for="s-pw" :error="resetErr.password" hint="En az 8 karakter, en az bir harf ve bir rakam." required><BaseInput id="s-pw" v-model="reset.password" type="password" autocomplete="new-password" :invalid="!!resetErr.password" /></FormField>
        <FormField label="Yeni Şifre (Tekrar)" for="s-pw2" :error="resetErr.password2" required><BaseInput id="s-pw2" v-model="reset.password2" type="password" autocomplete="new-password" :invalid="!!resetErr.password2" /></FormField>
        <p v-if="serverError" class="auth-card__err" role="alert">{{ serverError }}</p>
        <BaseButton type="submit" block :loading="loading">Şifremi Güncelle</BaseButton>
      </form>
    </template>
    <template v-else>
      <h1 class="auth-card__title">Şifremi Unuttum</h1>
      <div v-if="sent" class="sf__sent">
        <p class="notice notice--success"><BaseIcon name="mail" :size="18" /> E-posta adresiniz kayıtlıysa şifre sıfırlama bağlantısı gönderildi.</p>
        <p v-if="demoLink" class="notice notice--info">Demo modu: e-posta gönderilemediği için bağlantı burada gösteriliyor: <NuxtLink :to="demoLink">Şifremi sıfırla</NuxtLink></p>
        <BaseButton to="/uyelik/giris" variant="outline" block>Giriş sayfasına dön</BaseButton>
      </div>
      <form v-else class="auth-card__form" novalidate @submit.prevent="requestLink">
        <p class="muted">Üyelik e-posta adresinizi girin; şifrenizi sıfırlamanız için bir bağlantı gönderelim.</p>
        <FormField label="E-posta" for="s-email" :error="reqErr.email" required><BaseInput id="s-email" v-model="req.email" type="email" autocomplete="email" :invalid="!!reqErr.email" /></FormField>
        <p v-if="serverError" class="auth-card__err" role="alert">{{ serverError }}</p>
        <BaseButton type="submit" block :loading="loading" icon="lock">Sıfırlama Bağlantısı Gönder</BaseButton>
      </form>
    </template>
    <p class="auth-card__alt"><NuxtLink to="/uyelik/giris">Giriş yap</NuxtLink> · <NuxtLink to="/uyelik/kayit">Üye ol</NuxtLink></p>
  </div>
</template>

<style scoped>
.sf__sent { display: flex; flex-direction: column; gap: 12px; }
</style>
