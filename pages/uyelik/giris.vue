<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: ['guest'] })
usePageSeo({ title: 'Üye Girişi', noindex: true })
const route = useRoute()
const auth = useAuthStore()
const toast = useToast()
const form = reactive({ email: '', password: '', remember: true })
const showPw = ref(false)
const loading = ref(false)
const serverError = ref('')
const { errors, validate } = useFormValidation(form, {
  email: [rules.required('E-posta adresinizi girin.'), rules.email()],
  password: [rules.required('Şifrenizi girin.')]
})
const redirect = computed(() => (typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/hesabim'))
async function submit() {
  serverError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    await auth.login(form.email.trim(), form.password, form.remember)
    toast.success(`Hoş geldiniz, ${auth.displayName}!`)
    await navigateTo(redirect.value)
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
    <h1 class="auth-card__title">Üye Girişi</h1>
    <p v-if="route.query.redirect" class="notice notice--info">Devam etmek için lütfen giriş yapın.</p>
    <form class="auth-card__form" novalidate @submit.prevent="submit">
      <FormField label="E-posta" for="g-email" :error="errors.email" required>
        <BaseInput id="g-email" v-model="form.email" type="email" autocomplete="email" :invalid="!!errors.email" />
      </FormField>
      <FormField label="Şifre" for="g-pw" :error="errors.password" required>
        <div class="pw">
          <BaseInput id="g-pw" v-model="form.password" :type="showPw ? 'text' : 'password'" autocomplete="current-password" :invalid="!!errors.password" />
          <button type="button" :aria-label="showPw ? 'Şifreyi gizle' : 'Şifreyi göster'" @click="showPw = !showPw"><BaseIcon :name="showPw ? 'eye-off' : 'eye'" :size="18" /></button>
        </div>
      </FormField>
      <div class="auth-card__row">
        <BaseCheckbox v-model="form.remember" round>Beni Hatırla</BaseCheckbox>
        <NuxtLink to="/uyelik/sifre" class="auth-card__link"><BaseIcon name="lock" :size="11" /> Şifremi unuttum ?</NuxtLink>
      </div>
      <p v-if="serverError" class="auth-card__err" role="alert">{{ serverError }}</p>
      <BaseButton type="submit" block size="lg" icon="user" :loading="loading">GİRİŞ</BaseButton>
    </form>
    <p class="auth-card__alt">Üye değil misiniz? <NuxtLink :to="{ path: '/uyelik/kayit', query: route.query }">Hemen kayıt olun</NuxtLink></p>
  </div>
</template>

<style>
.auth-card { padding: 30px 36px; }
.auth-card__logo { display: flex; justify-content: center; }
.auth-card__title { text-align: center; font-weight: 400; font-size: 24px; margin: 10px 0 18px; }
.auth-card__form { display: flex; flex-direction: column; gap: 14px; }
.auth-card__row { display: flex; justify-content: space-between; align-items: center; }
.auth-card__link { font-size: 12px; display: inline-flex; gap: 4px; align-items: center; }
.auth-card__err { color: var(--red-500); font-size: 13px; text-align: center; margin: 0; }
.auth-card__alt { text-align: center; margin-top: 18px; font-size: 14px; }
.auth-card__alt a { color: var(--navy-700); font-weight: 700; }
.pw { position: relative; }
.pw button { position: absolute; right: 8px; top: 9px; border: 0; background: none; color: var(--navy-700); }
@media (max-width: 520px) { .auth-card { padding: 22px 16px; } }
</style>
