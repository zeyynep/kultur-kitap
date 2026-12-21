<script setup lang="ts">
/** Referanstaki "Üye Girişi" modalı: alt çizgili alanlar, göz ikonu, "Beni Hatırla", turuncu GİRİŞ */
const ui = useUiStore()
const auth = useAuthStore()
const toast = useToast()
const form = reactive({ email: '', password: '', remember: true })
const showPw = ref(false)
const loading = ref(false)
const serverError = ref('')
const { errors, validate, reset } = useFormValidation(form, {
  email: [rules.required('E-posta adresinizi girin.'), rules.email()],
  password: [rules.required('Şifrenizi girin.')]
})

watch(() => ui.loginModalOpen, (v) => {
  if (v) {
    serverError.value = ''
    reset()
  }
})

async function submit() {
  serverError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    await auth.login(form.email.trim(), form.password, form.remember)
    toast.success(`Hoş geldiniz, ${auth.displayName}!`)
    form.password = ''
    ui.closeLogin()
  } catch (e) {
    serverError.value = toApiError(e).message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AppModal :open="ui.loginModalOpen" title="Üye Girişi" @close="ui.closeLogin()">
    <div class="lm__logo"><BaseLogo color="#17357f" :width="120" /></div>
    <p v-if="ui.loginModalReason" class="notice notice--info lm__reason">{{ ui.loginModalReason }}</p>
    <p v-if="auth.configError" class="notice notice--warning lm__reason">{{ auth.configError }}</p>
    <form class="lm" novalidate @submit.prevent="submit">
      <FormField :error="errors.email" for="lm-email">
        <label for="lm-email" class="sr-only">E-posta</label>
        <BaseInput id="lm-email" v-model="form.email" type="email" variant="line" placeholder="Email Adresiniz." autocomplete="email" :invalid="!!errors.email" />
      </FormField>
      <FormField :error="errors.password" for="lm-pw">
        <div class="lm__pw">
          <label for="lm-pw" class="sr-only">Şifre</label>
          <BaseInput id="lm-pw" v-model="form.password" :type="showPw ? 'text' : 'password'" variant="line" placeholder="Parolanız" autocomplete="current-password" :invalid="!!errors.password" />
          <button type="button" class="lm__eye" :aria-label="showPw ? 'Şifreyi gizle' : 'Şifreyi göster'" :aria-pressed="showPw" @click="showPw = !showPw">
            <BaseIcon :name="showPw ? 'eye-off' : 'eye'" :size="20" />
          </button>
        </div>
      </FormField>
      <p v-if="serverError" class="lm__error" role="alert">{{ serverError }}</p>
      <div class="lm__row">
        <BaseCheckbox v-model="form.remember" round>Beni Hatırla</BaseCheckbox>
        <BaseButton type="submit" icon="user" :loading="loading" class="lm__submit">GİRİŞ</BaseButton>
      </div>
    </form>
    <div class="lm__links">
      <NuxtLink to="/uyelik/kayit" class="lm__register" @click="ui.closeLogin()">Üye değilseniz lütfen kayıt olun</NuxtLink>
      <span>veya</span>
      <NuxtLink to="/uyelik/sifre" class="lm__forgot" @click="ui.closeLogin()"><BaseIcon name="lock" :size="11" /> Şifremi unuttum ?</NuxtLink>
    </div>
    <p v-if="auth.mode === 'demo' && !auth.configError" class="lm__demo">Demo modu: Firebase yapılandırılmadığı için yerel üyelik sistemi kullanılıyor.</p>
  </AppModal>
</template>

<style scoped>
.lm__logo { display: flex; justify-content: center; margin-bottom: 10px; }
.lm__reason { margin: 0 0 12px; font-size: 12.5px; }
.lm { display: flex; flex-direction: column; gap: 14px; }
.lm__pw { position: relative; }
.lm__eye { position: absolute; right: 2px; top: 8px; border: 0; background: none; color: var(--navy-700); }
.lm__error { color: var(--red-500); font-size: 13px; margin: 0; text-align: center; }
.lm__row { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 18px; }
.lm__submit { min-width: 170px; font-size: 16px; font-weight: 400; padding: 12px 18px; }
.lm__links { display: flex; flex-direction: column; align-items: center; gap: 2px; margin-top: 34px; font-size: 14px; }
.lm__register { border: 1px solid var(--navy-700); color: var(--navy-700); border-radius: 4px; padding: 4px 10px; font-size: 15px; }
.lm__register:hover { background: var(--navy-100); }
.lm__forgot { font-size: 11.5px; color: #444; display: inline-flex; align-items: center; gap: 4px; }
.lm__demo { margin: 14px 0 0; font-size: 11px; color: var(--muted); text-align: center; }
</style>
